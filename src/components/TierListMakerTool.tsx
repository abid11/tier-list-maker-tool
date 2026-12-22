import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  Link2,
  Plus,
  RotateCcw,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { exportTierListAsPng } from '../lib/canvasExport';
import { buildShareUrl, copyToClipboard, formatTierListAsText, parseSharedUrl } from '../lib/tierShare';
import {
  TIER_COLOR_PALETTE,
  TIER_TEMPLATES,
  type TemplateId,
  type TierItem,
  type TierListState,
  createBlankTierList,
  createId,
  getContrastingTextColor,
} from '../lib/tierTypes';

interface TierListMakerToolProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const POOL_TARGET_ID = '__pool__';

export function TierListMakerTool({ inputRef }: TierListMakerToolProps) {
  const [state, setState] = useState<TierListState>(() => {
    const shared = parseSharedUrl();
    if (shared) return shared;
    return TIER_TEMPLATES[0].build();
  });
  const [activeTemplate, setActiveTemplate] = useState<TemplateId | 'blank' | 'shared'>(() =>
    parseSharedUrl() ? 'shared' : 'movies'
  );
  const [newItemText, setNewItemText] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<'text' | 'link' | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(''), 3200);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  useEffect(() => {
    if (!copiedKey) return;
    const timer = window.setTimeout(() => setCopiedKey(null), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedKey]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedItemId) {
        setSelectedItemId(null);
        setStatusMessage('Selection cancelled.');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemId]);

  const findItemById = (itemId: string): TierItem | null => {
    const inPool = state.pool.find((item) => item.id === itemId);
    if (inPool) return inPool;
    for (const tier of state.tiers) {
      const found = tier.items.find((item) => item.id === itemId);
      if (found) return found;
    }
    return null;
  };

  const selectedItem = selectedItemId ? findItemById(selectedItemId) : null;

  const moveItemToDestination = (itemId: string, destinationId: string) => {
    setState((prev) => {
      let movingItem: TierItem | null = null;

      const filteredPool = prev.pool.filter((item) => {
        if (item.id === itemId) {
          movingItem = item;
          return false;
        }
        return true;
      });

      const filteredTiers = prev.tiers.map((tier) => ({
        ...tier,
        items: tier.items.filter((item) => {
          if (item.id === itemId) {
            movingItem = item;
            return false;
          }
          return true;
        }),
      }));

      if (!movingItem) return prev;

      if (destinationId === POOL_TARGET_ID) {
        return {
          ...prev,
          tiers: filteredTiers,
          pool: [...filteredPool, movingItem],
        };
      }

      const nextTiers = filteredTiers.map((tier) =>
        tier.id === destinationId
          ? { ...tier, items: [...tier.items, movingItem!] }
          : tier
      );

      return {
        ...prev,
        tiers: nextTiers,
        pool: filteredPool,
      };
    });

    const item = findItemById(itemId);
    const targetName =
      destinationId === POOL_TARGET_ID
        ? 'Unranked pool'
        : state.tiers.find((t) => t.id === destinationId)?.label || 'tier';
    if (item) {
      setStatusMessage(`Moved "${item.label}" to ${targetName}.`);
    }
    setSelectedItemId(null);
    setDraggedItemId(null);
    setDropTargetId(null);
  };

  const handleDeleteItem = (event: React.MouseEvent, itemId: string, label: string) => {
    event.stopPropagation();
    setState((prev) => ({
      ...prev,
      pool: prev.pool.filter((item) => item.id !== itemId),
      tiers: prev.tiers.map((tier) => ({
        ...tier,
        items: tier.items.filter((item) => item.id !== itemId),
      })),
    }));
    if (selectedItemId === itemId) {
      setSelectedItemId(null);
    }
    setStatusMessage(`Removed "${label}".`);
  };

  const handleAddTextItem = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = newItemText.trim();
    if (!cleaned) {
      inputRef.current?.focus();
      return;
    }
    const newItem: TierItem = { id: createId('item'), label: cleaned };
    setState((prev) => ({ ...prev, pool: [...prev.pool, newItem] }));
    setNewItemText('');
    setStatusMessage(`Added "${cleaned}" to unranked pool.`);
    inputRef.current?.focus();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const imageFiles = files.filter((file) => file.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setStatusMessage('Please select image files (PNG, JPG, WebP, or GIF).');
      event.target.value = '';
      return;
    }

    let loadedCount = 0;
    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Image';
          const newItem: TierItem = {
            id: createId('item'),
            label: cleanName,
            imageDataUrl: reader.result,
          };
          setState((prev) => ({ ...prev, pool: [...prev.pool, newItem] }));
          loadedCount += 1;
          setStatusMessage(
            loadedCount === 1
              ? `Uploaded "${cleanName}" to unranked pool.`
              : `Uploaded ${loadedCount} images to unranked pool.`
          );
        }
      };
      reader.readAsDataURL(file);
    });

    event.target.value = '';
  };

  const handleUpdateTierLabel = (tierId: string, label: string) => {
    setState((prev) => ({
      ...prev,
      tiers: prev.tiers.map((tier) => (tier.id === tierId ? { ...tier, label } : tier)),
    }));
  };

  const handleUpdateTierColor = (tierId: string, color: string) => {
    setState((prev) => ({
      ...prev,
      tiers: prev.tiers.map((tier) => (tier.id === tierId ? { ...tier, color } : tier)),
    }));
  };

  const handleAddTier = () => {
    const nextColor = TIER_COLOR_PALETTE[state.tiers.length % TIER_COLOR_PALETTE.length];
    const nextLabel = `T${state.tiers.length + 1}`;
    setState((prev) => ({
      ...prev,
      tiers: [
        ...prev.tiers,
        { id: createId('tier'), label: nextLabel, color: nextColor, items: [] },
      ],
    }));
    setStatusMessage(`Added tier "${nextLabel}".`);
  };

  const handleRemoveTier = (tierId: string) => {
    if (state.tiers.length <= 1) {
      setStatusMessage('At least one tier row is required.');
      return;
    }
    const target = state.tiers.find((tier) => tier.id === tierId);
    setState((prev) => ({
      ...prev,
      tiers: prev.tiers.filter((tier) => tier.id !== tierId),
      pool: target ? [...prev.pool, ...target.items] : prev.pool,
    }));
    if (target) {
      setStatusMessage(
        target.items.length > 0
          ? `Removed "${target.label}" and moved its items back to the pool.`
          : `Removed tier "${target.label}".`
      );
    }
  };

  const handleLoadTemplate = (templateId: TemplateId) => {
    const template = TIER_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;
    setState(template.build());
    setActiveTemplate(templateId);
    setSelectedItemId(null);
    setStatusMessage(`Loaded ${template.name} template.`);
  };

  const handleClearItems = () => {
    setState((prev) => ({
      ...prev,
      tiers: prev.tiers.map((tier) => ({ ...tier, items: [] })),
      pool: [],
    }));
    setSelectedItemId(null);
    setStatusMessage('Cleared all items.');
  };

  const handleReset = () => {
    setState(createBlankTierList());
    setActiveTemplate('blank');
    setSelectedItemId(null);
    setStatusMessage('Reset to blank S–F tier list.');
  };

  const handleDownloadPng = async () => {
    setIsExporting(true);
    try {
      const filename = await exportTierListAsPng(state);
      setStatusMessage(`Downloaded ${filename}.`);
    } catch {
      setStatusMessage('Could not export PNG. Try again in a modern browser.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyText = async () => {
    const text = formatTierListAsText(state);
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey('text');
      setStatusMessage('Copied tier list as text.');
    } else {
      setStatusMessage('Copy failed. Try downloading the PNG instead.');
    }
  };

  const handleCopyLink = async () => {
    const { url, includesItems } = buildShareUrl(state);
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedKey('link');
      setStatusMessage(
        includesItems
          ? 'Copied shareable tier list link.'
          : 'Copied site link (uploaded images stay local and are not put in URLs).'
      );
    } else {
      setStatusMessage('Could not copy link.');
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) {
      await handleCopyLink();
      return;
    }
    const { url } = buildShareUrl(state);
    const text = formatTierListAsText(state);
    try {
      await navigator.share({
        title: state.title || 'My Tier List',
        text,
        url,
      });
      setStatusMessage('Opened share sheet.');
    } catch {
      // User dismissed share dialog
    }
  };

  const handleItemClick = (event: React.MouseEvent, item: TierItem) => {
    event.stopPropagation();
    if (selectedItemId === item.id) {
      setSelectedItemId(null);
      setStatusMessage('Selection cancelled.');
    } else {
      setSelectedItemId(item.id);
      setStatusMessage(`Selected "${item.label}". Tap any tier row or the unranked pool to move it.`);
    }
  };

  const handleDragStart = (event: React.DragEvent, itemId: string) => {
    setDraggedItemId(itemId);
    setSelectedItemId(null);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', itemId);
  };

  const handleDragEnd = () => {
    setDraggedItemId(null);
    setDropTargetId(null);
  };

  const handleDragOverZone = (event: React.DragEvent, targetId: string) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (dropTargetId !== targetId) {
      setDropTargetId(targetId);
    }
  };

  const handleDropOnZone = (event: React.DragEvent, targetId: string) => {
    event.preventDefault();
    const itemId = draggedItemId || event.dataTransfer.getData('text/plain');
    if (itemId) {
      moveItemToDestination(itemId, targetId);
    } else {
      setDropTargetId(null);
    }
  };

  const handleZoneTap = (targetId: string) => {
    if (selectedItemId) {
      moveItemToDestination(selectedItemId, targetId);
    }
  };

  const renderItemCard = (item: TierItem) => {
    const isSelected = selectedItemId === item.id;
    const isImage = Boolean(item.imageDataUrl);

    return (
      <div
        key={item.id}
        draggable
        onDragStart={(e) => handleDragStart(e, item.id)}
        onDragEnd={handleDragEnd}
        onClick={(e) => handleItemClick(e, item)}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`${item.label}. ${isSelected ? 'Selected — tap a tier row to move' : 'Tap to select or drag to move'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedItemId((prev) => (prev === item.id ? null : item.id));
          }
        }}
        className={`group relative flex select-none items-center justify-center rounded-lg border transition-all cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
          isImage ? 'h-[76px] w-[76px] overflow-hidden bg-slate-800 p-0' : 'min-h-[52px] max-w-[190px] bg-white px-3.5 py-2.5 text-center shadow-xs'
        } ${
          isSelected
            ? 'border-orange-500 ring-2 ring-orange-500 scale-[1.03] z-10'
            : 'border-slate-200 hover:border-slate-400'
        } ${draggedItemId === item.id ? 'opacity-40' : 'opacity-100'}`}
      >
        {isImage ? (
          <img
            src={item.imageDataUrl}
            alt={item.label}
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-xs font-semibold leading-snug text-slate-900 sm:text-sm break-words">
            {item.label}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => handleDeleteItem(e, item.id, item.label)}
          aria-label={`Delete ${item.label}`}
          className={`absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white shadow-sm transition-opacity hover:bg-red-600 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer ${
            isSelected ? 'opacity-100' : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100'
          }`}
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    );
  };

  const totalRanked = state.tiers.reduce((sum, tier) => sum + tier.items.length, 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm">
      {/* Top Bar: Title + Template Switcher */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex-1">
          <label htmlFor="tier-list-title" className="block text-xs font-medium text-slate-500">
            Tier list title (shown on exported PNG)
          </label>
          <input
            id="tier-list-title"
            type="text"
            value={state.title}
            onChange={(e) => setState((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Name your tier list..."
            maxLength={64}
            className="mt-1.5 block w-full max-w-md rounded-lg border border-transparent bg-transparent px-2 py-1 font-display text-2xl font-bold tracking-tight text-slate-950 transition-colors hover:border-slate-200 focus:border-slate-300 focus:bg-slate-50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Templates:</span>
          {TIER_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => handleLoadTemplate(tpl.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                activeTemplate === tpl.id
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {tpl.name}
            </button>
          ))}
        </div>
      </div>

      {/* Add Items Row */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <form onSubmit={handleAddTextItem} className="flex flex-1 items-center gap-2">
          <label htmlFor="new-tier-item" className="sr-only">
            Add item name
          </label>
          <input
            ref={inputRef}
            id="new-tier-item"
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="Add an item (e.g. Inception, Pizza, Portal 2)..."
            maxLength={48}
            className="block min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-slate-50/40 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-1"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Item
          </button>
        </form>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="hidden"
            aria-label="Upload item images"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <ImagePlus className="h-4 w-4" aria-hidden="true" />
            Upload Images
          </button>
        </div>
      </div>

      {/* Tap-to-move Selection Banner */}
      {selectedItem && (
        <div
          role="status"
          className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm text-orange-950"
        >
          <span>
            Selected <strong>{selectedItem.label}</strong> — tap any tier row or the unranked pool to move it there.
          </span>
          <button
            type="button"
            onClick={() => setSelectedItemId(null)}
            className="text-xs font-semibold text-orange-800 underline underline-offset-4 hover:text-orange-950 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Tier Board */}
      <div className="mt-5 space-y-2 rounded-xl bg-slate-900 p-2 sm:p-2.5">
        {state.tiers.map((tier) => {
          const textColor = getContrastingTextColor(tier.color);
          const isDropActive = dropTargetId === tier.id;
          const isTapTarget = Boolean(selectedItemId);

          return (
            <div
              key={tier.id}
              onDragOver={(e) => handleDragOverZone(e, tier.id)}
              onDragLeave={() => {
                if (dropTargetId === tier.id) setDropTargetId(null);
              }}
              onDrop={(e) => handleDropOnZone(e, tier.id)}
              onClick={() => handleZoneTap(tier.id)}
              className={`flex min-h-[88px] flex-col overflow-hidden rounded-lg transition-all sm:flex-row ${
                isDropActive
                  ? 'ring-2 ring-orange-400'
                  : isTapTarget
                  ? 'ring-1 ring-orange-400/60 hover:ring-2 hover:ring-orange-400 cursor-pointer'
                  : ''
              }`}
            >
              {/* Tier Label & Color Picker */}
              <div
                style={{ backgroundColor: tier.color, color: textColor }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full shrink-0 items-center justify-between gap-2 px-3 py-2 sm:w-28 sm:flex-col sm:justify-center sm:px-2 sm:py-3"
              >
                <input
                  type="text"
                  value={tier.label}
                  onChange={(e) => handleUpdateTierLabel(tier.id, e.target.value)}
                  aria-label={`Edit label for tier ${tier.label}`}
                  maxLength={18}
                  style={{ color: textColor }}
                  className="w-full min-w-0 bg-transparent text-left font-display text-xl font-bold leading-tight focus:outline-none focus:underline sm:text-center"
                />

                <div className="flex shrink-0 items-center gap-1.5 sm:mt-1.5">
                  <label
                    title="Change tier color"
                    className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded border border-black/20 bg-white/25 hover:bg-white/40"
                  >
                    <input
                      type="color"
                      value={tier.color}
                      onChange={(e) => handleUpdateTierColor(tier.id, e.target.value)}
                      aria-label={`Choose color for tier ${tier.label}`}
                      className="h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleRemoveTier(tier.id)}
                    aria-label={`Remove tier ${tier.label}`}
                    title="Remove tier"
                    className="flex h-6 w-6 items-center justify-center rounded border border-black/20 bg-black/15 transition-colors hover:bg-black/35 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    style={{ color: textColor }}
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Tier Items Area */}
              <div
                className={`flex min-h-[88px] flex-1 flex-wrap items-center gap-2 p-2.5 transition-colors ${
                  isDropActive ? 'bg-slate-700' : 'bg-slate-800'
                }`}
              >
                {tier.items.map(renderItemCard)}
                {tier.items.length === 0 && (
                  <span className="px-2 text-xs text-slate-400">
                    {isTapTarget ? 'Tap here to place selected item' : 'Drop items here'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Tier Button + Stats */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleAddTier}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add Tier Row
        </button>

        <p className="font-mono text-xs text-slate-500 tabular-nums">
          {state.tiers.length} tiers · {totalRanked} ranked · {state.pool.length} unranked
        </p>
      </div>

      {/* Unranked Item Pool */}
      <div
        onDragOver={(e) => handleDragOverZone(e, POOL_TARGET_ID)}
        onDragLeave={() => {
          if (dropTargetId === POOL_TARGET_ID) setDropTargetId(null);
        }}
        onDrop={(e) => handleDropOnZone(e, POOL_TARGET_ID)}
        onClick={() => handleZoneTap(POOL_TARGET_ID)}
        aria-label="Unranked item pool"
        className={`mt-5 rounded-xl border-2 border-dashed p-4 transition-colors ${
          dropTargetId === POOL_TARGET_ID
            ? 'border-orange-500 bg-orange-50/50'
            : selectedItemId
            ? 'border-orange-300 bg-slate-50 cursor-pointer'
            : 'border-slate-300 bg-slate-50/70'
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900">Unranked Pool</h3>
          <span className="text-xs text-slate-500">
            Drag items onto any tier, or tap an item then tap a tier
          </span>
        </div>

        <div className="flex min-h-[68px] flex-wrap items-center gap-2.5">
          {state.pool.map(renderItemCard)}
          {state.pool.length === 0 && (
            <p className="text-xs text-slate-500">
              All items are ranked—add more text items or upload images above.
            </p>
          )}
        </div>
      </div>

      {/* Export / Share / Reset Actions */}
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleDownloadPng()}
            disabled={isExporting}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-700 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-1"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {isExporting ? 'Exporting PNG…' : 'Download PNG'}
          </button>

          <button
            type="button"
            onClick={() => void handleCopyText()}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {copiedKey === 'text' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Copied Text
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Text
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            {copiedKey === 'link' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Copied Link
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Link
              </>
            )}
          </button>

          {canNativeShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Share
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleClearItems}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Items
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Live Status Message */}
      <p
        role="status"
        aria-live="polite"
        className="mt-3 min-h-[20px] text-xs font-medium text-orange-700"
      >
        {statusMessage}
      </p>
    </div>
  );
}
