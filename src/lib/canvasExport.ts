import { type TierItem, type TierListState, getContrastingTextColor } from './tierTypes';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const test = `${current} ${words[i]}`;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }
  lines.push(current);

  const lastIdx = lines.length - 1;
  if (ctx.measureText(lines[lastIdx]).width > maxWidth) {
    let clipped = lines[lastIdx];
    while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) {
      clipped = clipped.slice(0, -1);
    }
    lines[lastIdx] = `${clipped}…`;
  }
  return lines;
}

export async function exportTierListAsPng(state: TierListState): Promise<string> {
  const scale = 2;
  const canvasWidth = 1200;
  const outerPadding = 36;
  const headerHeight = 68;
  const tierLabelWidth = 124;
  const rowGap = 6;
  const itemHeight = 82;
  const itemGap = 8;
  const rowPadding = 10;
  const textItemMinWidth = 116;
  const textItemMaxWidth = 220;
  const imageItemSize = itemHeight;
  const contentWidth = canvasWidth - outerPadding * 2 - tierLabelWidth;
  const innerTrackWidth = contentWidth - rowPadding * 2;

  const fontFamily = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const displayFont = '"Bricolage Grotesque", "Plus Jakarta Sans", sans-serif';

  // Measure pass using temporary canvas
  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) {
    throw new Error('Canvas 2D context is not available in this browser.');
  }
  mctx.font = `600 14px ${fontFamily}`;

  // Preload all images in parallel
  const imageMap = new Map<string, HTMLImageElement>();
  const allItems: TierItem[] = state.tiers.flatMap((tier) => tier.items);
  await Promise.all(
    allItems.map(async (item) => {
      if (item.imageDataUrl) {
        const loaded = await loadImage(item.imageDataUrl);
        if (loaded) {
          imageMap.set(item.id, loaded);
        }
      }
    })
  );

  interface PlacedItem {
    item: TierItem;
    x: number;
    y: number;
    w: number;
    h: number;
    isImage: boolean;
  }

  interface MeasuredRow {
    tierLabel: string;
    tierColor: string;
    height: number;
    placed: PlacedItem[];
  }

  const measuredRows: MeasuredRow[] = state.tiers.map((tier) => {
    const placed: PlacedItem[] = [];
    let cursorX = 0;
    let cursorY = 0;

    for (const item of tier.items) {
      const hasImage = Boolean(item.imageDataUrl && imageMap.has(item.id));
      let itemWidth = imageItemSize;

      if (!hasImage) {
        const measured = Math.ceil(mctx.measureText(item.label).width) + 28;
        itemWidth = Math.max(textItemMinWidth, Math.min(textItemMaxWidth, measured));
      }

      if (cursorX > 0 && cursorX + itemWidth > innerTrackWidth) {
        cursorX = 0;
        cursorY += itemHeight + itemGap;
      }

      placed.push({
        item,
        x: cursorX,
        y: cursorY,
        w: itemWidth,
        h: itemHeight,
        isImage: hasImage,
      });

      cursorX += itemWidth + itemGap;
    }

    const totalInnerHeight =
      tier.items.length === 0 ? itemHeight : cursorY + itemHeight;
    const rowHeight = totalInnerHeight + rowPadding * 2;

    return {
      tierLabel: tier.label || 'Tier',
      tierColor: tier.color || '#64748B',
      height: Math.max(102, rowHeight),
      placed,
    };
  });

  const footerHeight = 40;
  const rowsTotalHeight =
    measuredRows.reduce((sum, row) => sum + row.height, 0) +
    Math.max(0, measuredRows.length - 1) * rowGap;
  const canvasHeight = outerPadding * 2 + headerHeight + rowsTotalHeight + footerHeight;

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth * scale;
  canvas.height = canvasHeight * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize export canvas.');
  }

  ctx.scale(scale, scale);

  // Canvas background
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Title header
  const cleanTitle = state.title.trim() || 'My Tier List';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 30px ${displayFont}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(cleanTitle, outerPadding, outerPadding + 24);

  const rankedCount = allItems.length;
  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 13px ${fontFamily}`;
  ctx.textAlign = 'right';
  ctx.fillText(
    `${rankedCount} ranked ${rankedCount === 1 ? 'item' : 'items'} · ${state.tiers.length} tiers`,
    canvasWidth - outerPadding,
    outerPadding + 24
  );

  // Draw each tier row
  let y = outerPadding + headerHeight;

  for (const row of measuredRows) {
    // Label box
    drawRoundedRect(ctx, outerPadding, y, tierLabelWidth, row.height, 10);
    ctx.fillStyle = row.tierColor;
    ctx.fill();

    // Tier label text
    ctx.fillStyle = getContrastingTextColor(row.tierColor);
    ctx.font = `700 22px ${displayFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labelLines = wrapText(ctx, row.tierLabel, tierLabelWidth - 18, 2);
    const labelLineHeight = 24;
    const labelStartY =
      y + row.height / 2 - ((labelLines.length - 1) * labelLineHeight) / 2;
    labelLines.forEach((line, idx) => {
      ctx.fillText(line, outerPadding + tierLabelWidth / 2, labelStartY + idx * labelLineHeight);
    });

    // Items track background
    const trackX = outerPadding + tierLabelWidth + 6;
    const trackW = contentWidth - 6;
    drawRoundedRect(ctx, trackX, y, trackW, row.height, 10);
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    // Draw items
    for (const placed of row.placed) {
      const ix = trackX + rowPadding + placed.x;
      const iy = y + rowPadding + placed.y;

      ctx.save();
      drawRoundedRect(ctx, ix, iy, placed.w, placed.h, 8);
      ctx.clip();

      if (placed.isImage) {
        const img = imageMap.get(placed.item.id);
        if (img) {
          // Cover fit preserving aspect ratio
          const imgRatio = img.width / img.height;
          const boxRatio = placed.w / placed.h;
          let drawW = placed.w;
          let drawH = placed.h;
          let offsetX = 0;
          let offsetY = 0;
          if (imgRatio > boxRatio) {
            drawW = placed.h * imgRatio;
            offsetX = -(drawW - placed.w) / 2;
          } else {
            drawH = placed.w / imgRatio;
            offsetY = -(drawH - placed.h) / 2;
          }
          ctx.drawImage(img, ix + offsetX, iy + offsetY, drawW, drawH);
        }
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(ix, iy, placed.w, placed.h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        drawRoundedRect(ctx, ix, iy, placed.w, placed.h, 8);
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = `600 14px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const lines = wrapText(ctx, placed.item.label, placed.w - 18, 3);
        const lh = 17;
        const startY = iy + placed.h / 2 - ((lines.length - 1) * lh) / 2;
        lines.forEach((line, idx) => {
          ctx.fillText(line, ix + placed.w / 2, startY + idx * lh);
        });
      }

      ctx.restore();
    }

    y += row.height + rowGap;
  }

  // Subtle footer URL mark
  ctx.fillStyle = '#64748B';
  ctx.font = `500 12px ${fontFamily}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('tier-list-maker-tool-eta.vercel.app', outerPadding, canvasHeight - outerPadding / 2 - 4);

  const safeSlug = cleanTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const filename = `${safeSlug || 'tier-list'}.png`;

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return filename;
}
