import { type TierListState, createId } from './tierTypes';

export function formatTierListAsText(state: TierListState): string {
  const title = state.title.trim() || 'My Tier List';
  const lines: string[] = [title, ''];

  for (const tier of state.tiers) {
    const label = tier.label.trim() || 'Tier';
    if (tier.items.length === 0) {
      lines.push(`${label}: (empty)`);
    } else {
      lines.push(`${label}: ${tier.items.map((i) => i.label).join(', ')}`);
    }
  }

  if (state.pool.length > 0) {
    lines.push('');
    lines.push(`Unranked: ${state.pool.map((i) => i.label).join(', ')}`);
  }

  return lines.join('\n');
}

interface SharedPayload {
  t: string;
  r: Array<{ l: string; c: string; i: string[] }>;
  p: string[];
}

export function buildShareUrl(state: TierListState): { url: string; includesItems: boolean } {
  const hasImages =
    state.tiers.some((tier) => tier.items.some((item) => Boolean(item.imageDataUrl))) ||
    state.pool.some((item) => Boolean(item.imageDataUrl));

  const baseUrl = `${window.location.origin}/`;

  if (hasImages) {
    return { url: baseUrl, includesItems: false };
  }

  try {
    const payload: SharedPayload = {
      t: state.title.trim() || 'My Tier List',
      r: state.tiers.map((tier) => ({
        l: tier.label,
        c: tier.color,
        i: tier.items.map((item) => item.label),
      })),
      p: state.pool.map((item) => item.label),
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    const encoded = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    if (encoded.length > 3500) {
      return { url: baseUrl, includesItems: false };
    }
    return { url: `${baseUrl}?list=${encoded}`, includesItems: true };
  } catch {
    return { url: baseUrl, includesItems: false };
  }
}

export function parseSharedUrl(): TierListState | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('list');
    if (!raw) return null;
    const base64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as SharedPayload;

    if (!parsed || !Array.isArray(parsed.r) || parsed.r.length === 0) {
      return null;
    }

    return {
      title: typeof parsed.t === 'string' && parsed.t.trim() ? parsed.t.trim() : 'Shared Tier List',
      tiers: parsed.r.slice(0, 12).map((row) => ({
        id: createId('tier'),
        label: typeof row.l === 'string' && row.l.trim() ? row.l.trim() : 'Tier',
        color: typeof row.c === 'string' && /^#[0-9a-fA-F]{6}$/.test(row.c) ? row.c : '#64748B',
        items: Array.isArray(row.i)
          ? row.i
              .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
              .map((label) => ({ id: createId('item'), label: label.trim() }))
          : [],
      })),
      pool: Array.isArray(parsed.p)
        ? parsed.p
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .map((label) => ({ id: createId('item'), label: label.trim() }))
        : [],
    };
  } catch {
    return null;
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}
