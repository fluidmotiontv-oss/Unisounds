import { useState } from 'react';
import { Disc3 } from 'lucide-react';
import type { UnisonDeal } from '../data/deals';

interface DealVisualProps {
  deal: UnisonDeal;
  className?: string;
}

export function DealVisual({ deal, className = '' }: DealVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (deal.imagePath && !imgFailed) {
    return (
      <div className={`relative w-full aspect-[4/3] overflow-hidden bg-[#EAEAE6] ${className}`}>
        <img
          src={deal.imagePath}
          alt={deal.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (deal.imagePath && imgFailed) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#EAEAE5] to-[#DCDCD6] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Disc3 className="h-8 w-8 text-[#52525B] mb-2" aria-hidden="true" />
        <p className="text-sm font-semibold text-[#141416]">{deal.name}</p>
        <p className="mt-1 text-xs font-mono tabular-nums text-[#52525B]">{deal.discountNote}</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full aspect-[4/3] overflow-hidden ${className}`}>
      <PackSleeveArt deal={deal} />
    </div>
  );
}

function PackSleeveArt({ deal }: { deal: UnisonDeal }) {
  const variant = deal.sleeveVariant;

  if (variant === 'complete-bundle') {
    return (
      <div className="h-full w-full bg-[#141416] text-[#F5F5F2] p-6 flex flex-col justify-between relative overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full opacity-20 pointer-events-none"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="290" cy="150" r="110" stroke="#F5F5F2" strokeWidth="1" />
          <circle cx="290" cy="150" r="78" stroke="#D9480F" strokeWidth="1.2" />
          <circle cx="290" cy="150" r="46" stroke="#F5F5F2" strokeWidth="1" />
          <line x1="20" y1="240" x2="380" y2="240" stroke="#F5F5F2" strokeWidth="0.75" />
          <line x1="20" y1="60" x2="380" y2="60" stroke="#F5F5F2" strokeWidth="0.75" />
        </svg>
        <div className="relative flex items-center justify-between text-[11px] font-mono tracking-wider text-[#A1A1AA]">
          <span>{deal.sleeveIndex}</span>
          <span className="text-[#D9480F] font-semibold tabular-nums">{deal.discountPercent}% OFF</span>
        </div>
        <div className="relative my-auto py-3">
          <div className="grid grid-cols-4 gap-2 max-w-[230px]">
            <div className="border border-white/15 bg-white/5 px-2.5 py-2">
              <div className="text-base font-mono font-semibold tabular-nums">108</div>
              <div className="text-[10px] text-[#A1A1AA]">MIDI</div>
            </div>
            <div className="border border-white/15 bg-white/5 px-2.5 py-2">
              <div className="text-base font-mono font-semibold tabular-nums">52</div>
              <div className="text-[10px] text-[#A1A1AA]">Samples</div>
            </div>
            <div className="border border-white/15 bg-white/5 px-2.5 py-2">
              <div className="text-base font-mono font-semibold tabular-nums">15</div>
              <div className="text-[10px] text-[#A1A1AA]">Banks</div>
            </div>
            <div className="border border-[#D9480F]/60 bg-[#D9480F]/15 px-2.5 py-2">
              <div className="text-base font-mono font-semibold tabular-nums text-white">8</div>
              <div className="text-[10px] text-[#FDBA74]">Plugins</div>
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-[#D4D4D8]">
          <span>UNISON COMPLETE</span>
          <span className="tabular-nums">{deal.sleeveSpec}</span>
        </div>
      </div>
    );
  }

  if (variant === 'ultimate-midi') {
    return (
      <div className="h-full w-full bg-[#1C1D21] text-[#F5F5F2] p-6 flex flex-col justify-between relative overflow-hidden">
        <svg
          className="absolute right-0 bottom-0 h-44 w-64 opacity-35 pointer-events-none"
          viewBox="0 0 260 180"
          fill="none"
          aria-hidden="true"
        >
          <rect x="24" y="20" width="46" height="10" fill="#D9480F" />
          <rect x="78" y="20" width="84" height="10" fill="#52525B" />
          <rect x="44" y="42" width="66" height="10" fill="#A1A1AA" />
          <rect x="122" y="42" width="110" height="10" fill="#3F3F46" />
          <rect x="14" y="64" width="96" height="10" fill="#71717A" />
          <rect x="118" y="64" width="62" height="10" fill="#D9480F" />
          <rect x="54" y="86" width="128" height="10" fill="#52525B" />
          <rect x="28" y="108" width="76" height="10" fill="#A1A1AA" />
          <rect x="114" y="108" width="92" height="10" fill="#3F3F46" />
          <rect x="86" y="130" width="144" height="10" fill="#71717A" />
        </svg>
        <div className="relative flex items-center justify-between text-[11px] font-mono tracking-wider text-[#A1A1AA]">
          <span>{deal.sleeveIndex}</span>
          <span className="tabular-nums text-[#F5F5F2]">{deal.discountPercent}% OFF</span>
        </div>
        <div className="relative my-auto">
          <div className="text-3xl font-display font-semibold tracking-tight tabular-nums text-white">
            84,000+
          </div>
          <div className="text-xs text-[#A1A1AA] mt-1">Royalty-free MIDI files across 108 packs</div>
        </div>
        <div className="relative flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-[#D4D4D8]">
          <span>PIANO ROLL ARCHIVE</span>
          <span className="tabular-nums">{deal.sleeveSpec}</span>
        </div>
      </div>
    );
  }

  if (variant === 'sample-bundle') {
    return (
      <div className="h-full w-full bg-[#E6E5E0] text-[#141416] p-6 flex flex-col justify-between relative overflow-hidden">
        <svg
          className="absolute inset-x-0 bottom-10 h-28 w-full pointer-events-none"
          viewBox="0 0 400 110"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[
            18, 36, 28, 52, 74, 42, 66, 92, 58, 40, 82, 64, 46, 78, 32, 60, 88, 50, 38, 70, 44,
            24, 56, 30,
          ].map((h, i) => (
            <rect
              key={i}
              x={18 + i * 15.5}
              y={55 - h / 2}
              width="7"
              height={h}
              fill={i === 7 || i === 16 ? '#D9480F' : '#141416'}
              opacity={i === 7 || i === 16 ? 0.9 : 0.16}
            />
          ))}
        </svg>
        <div className="relative flex items-center justify-between text-[11px] font-mono tracking-wider text-[#52525B]">
          <span>{deal.sleeveIndex}</span>
          <span className="tabular-nums font-semibold text-[#D9480F]">{deal.discountPercent}% OFF</span>
        </div>
        <div className="relative my-auto bg-[#E6E5E0]/85 py-1 inline-block w-fit pr-4">
          <div className="text-3xl font-display font-semibold tracking-tight tabular-nums text-[#141416]">
            32GB+
          </div>
          <div className="text-xs text-[#52525B] mt-0.5">53 complete audio sample packs</div>
        </div>
        <div className="relative flex items-center justify-between border-t border-black/10 pt-3 text-[11px] font-mono text-[#3F3F46]">
          <span>WAV MASTER VAULT</span>
          <span className="tabular-nums">{deal.sleeveSpec}</span>
        </div>
      </div>
    );
  }

  if (variant === 'midi-drum') {
    return (
      <div className="h-full w-full bg-[#EAEAE6] text-[#141416] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="relative flex items-center justify-between text-[11px] font-mono tracking-wider text-[#52525B]">
          <span>{deal.sleeveIndex}</span>
          <span className="tabular-nums font-semibold text-[#D9480F]">{deal.discountPercent}% OFF</span>
        </div>
        <div className="relative my-auto grid grid-cols-8 gap-1.5 max-w-[260px]" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, idx) => {
            const active = [0, 3, 4, 6, 8, 10, 12, 14, 15].includes(idx);
            const accent = idx === 4 || idx === 12;
            return (
              <div
                key={idx}
                className={`h-7 border ${
                  accent
                    ? 'bg-[#D9480F] border-[#D9480F]'
                    : active
                    ? 'bg-[#141416] border-[#141416]'
                    : 'bg-white/60 border-black/10'
                }`}
              />
            );
          })}
        </div>
        <div className="relative flex items-center justify-between border-t border-black/10 pt-3 text-[11px] font-mono text-[#3F3F46]">
          <span>DRAG & DROP GROOVES</span>
          <span className="tabular-nums">{deal.sleeveSpec}</span>
        </div>
      </div>
    );
  }

  // course-bundle
  return (
    <div className="h-full w-full bg-[#222328] text-[#F5F5F2] p-6 flex flex-col justify-between relative overflow-hidden">
      <svg
        className="absolute right-6 top-1/2 -translate-y-1/2 h-32 w-32 opacity-25 pointer-events-none"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="104" height="104" stroke="#F5F5F2" strokeWidth="1" />
        <line x1="8" y1="42" x2="112" y2="42" stroke="#F5F5F2" strokeWidth="1" />
        <line x1="8" y1="78" x2="112" y2="78" stroke="#F5F5F2" strokeWidth="1" />
        <polygon points="48,50 48,70 68,60" fill="#D9480F" />
      </svg>
      <div className="relative flex items-center justify-between text-[11px] font-mono tracking-wider text-[#A1A1AA]">
        <span>{deal.sleeveIndex}</span>
        <span className="tabular-nums text-[#F5F5F2]">{deal.discountPercent}% OFF</span>
      </div>
      <div className="relative my-auto">
        <div className="text-3xl font-display font-semibold tracking-tight tabular-nums text-white">
          37+ Hours
        </div>
        <div className="text-xs text-[#A1A1AA] mt-1">3 masterclasses on songwriting & production</div>
      </div>
      <div className="relative flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-[#D4D4D8]">
        <span>PRODUCER CURRICULUM</span>
        <span className="tabular-nums">{deal.sleeveSpec}</span>
      </div>
    </div>
  );
}
