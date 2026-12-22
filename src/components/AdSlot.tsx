interface AdSlotProps {
  variant?: 'banner' | 'inline';
  className?: string;
}

export function AdSlot({ variant = 'banner', className = '' }: AdSlotProps) {
  const heightClass = variant === 'banner' ? 'min-h-[90px]' : 'min-h-[120px]';

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full rounded-xl border border-dashed border-slate-300 bg-slate-50/80 px-4 py-4 flex flex-col items-center justify-center text-center ${heightClass} ${className}`}
    >
      <span className="text-[11px] font-medium tracking-wider text-slate-500">
        Advertisement
      </span>
      <div className="mt-1.5 text-xs text-slate-400">
        Reserved responsive ad slot
      </div>
      {/*
        AdSense unit placeholder (no live publisher ID configured).
        Replace with <ins class="adsbygoogle" ...></ins> once approved.
      */}
    </aside>
  );
}
