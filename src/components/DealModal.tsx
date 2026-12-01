import { useEffect } from 'react';
import { Check, Plus, ShieldCheck, X } from 'lucide-react';
import type { UnisonDeal } from '../data/deals';
import { DealVisual } from './DealVisual';

interface DealModalProps {
  deal: UnisonDeal | null;
  isShortlisted: boolean;
  onToggleShortlist: (id: string) => void;
  onClose: () => void;
  onJumpToDeal: (id: string) => void;
}

export function DealModal({
  deal,
  isShortlisted,
  onToggleShortlist,
  onClose,
  onJumpToDeal,
}: DealModalProps) {
  useEffect(() => {
    if (!deal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deal, onClose]);

  if (!deal) return null;

  const isContainedInComplete = deal.id !== 'complete-bundle' && deal.id !== 'course-bundle';
  const isContainedInUltimateMidi = deal.id === 'midi-drum-pack';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white border border-black/10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 bg-[#FAF9F6]">
          <div className="flex items-center gap-2 text-xs text-[#52525B] font-mono tabular-nums">
            <span>Deal {String(deal.order).padStart(2, '0')} of 10</span>
            <span aria-hidden="true">·</span>
            <span>{deal.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#D9480F] font-semibold">{deal.discountPercent}% Off</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="h-10 w-10 inline-flex items-center justify-center text-[#52525B] hover:text-[#141416] hover:bg-black/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-[#F2F2EE] p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/10">
            <DealVisual deal={deal} />
            <div className="mt-5 pt-4 border-t border-black/10 flex items-start gap-3 text-xs text-[#52525B]">
              <ShieldCheck className="h-4 w-4 text-[#141416] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                Backed by Unison’s 60-day no-questions-asked 100% money-back guarantee.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-mono tabular-nums text-[#D9480F] font-semibold">
                {deal.discountNote}
              </p>
              <h2
                id="deal-modal-title"
                className="mt-2 text-2xl sm:text-3xl font-display font-semibold tracking-tight text-[#141416]"
              >
                {deal.name}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F3F46]">{deal.description}</p>

              <div className="mt-6 pt-5 border-t border-black/10">
                <h3 className="text-xs font-medium text-[#52525B]">Unified Studio Suite Role</h3>
                <p className="mt-1 text-sm font-medium text-[#141416]">{deal.suiteRole}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3F3F46]">{deal.bestFor}</p>
              </div>

              <div className="mt-5 pt-5 border-t border-black/10">
                <h3 className="text-xs font-medium text-[#52525B]">Included Highlights</h3>
                <ul className="mt-2.5 space-y-2">
                  {deal.highlights.map((item) => (
                    <li key={item} className="text-sm text-[#27272A] flex items-start gap-2.5">
                      <span className="text-[#D9480F] font-mono text-xs mt-1" aria-hidden="true">
                        /
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {(isContainedInUltimateMidi || isContainedInComplete) && (
                <div className="mt-5 p-4 bg-[#FAF9F6] border border-black/10 text-xs text-[#3F3F46] space-y-1.5">
                  <p className="font-medium text-[#141416]">Bundle Overlap Note</p>
                  {isContainedInUltimateMidi && (
                    <p>
                      Included inside{' '}
                      <button
                        type="button"
                        onClick={() => onJumpToDeal('ultimate-midi-bundle')}
                        className="underline underline-offset-2 font-medium text-[#141416] hover:text-[#D9480F]"
                      >
                        Unison Ultimate MIDI Bundle (83% Off)
                      </button>
                      .
                    </p>
                  )}
                  {isContainedInComplete && (
                    <p>
                      Also covered if you pick the{' '}
                      <button
                        type="button"
                        onClick={() => onJumpToDeal('complete-bundle')}
                        className="underline underline-offset-2 font-medium text-[#141416] hover:text-[#D9480F]"
                      >
                        Unison Complete Bundle (89% Off)
                      </button>
                      .
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-black/10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleShortlist(deal.id)}
                className={`flex-1 min-w-[200px] h-11 px-5 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416] ${
                  isShortlisted
                    ? 'bg-[#141416] text-white hover:bg-[#27272A]'
                    : 'bg-[#D9480F] text-white hover:bg-[#B83B0B]'
                }`}
              >
                {isShortlisted ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>In Unified Suite</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Unified Suite</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-5 text-sm font-medium border border-black/15 text-[#141416] hover:bg-black/5 transition-colors whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
