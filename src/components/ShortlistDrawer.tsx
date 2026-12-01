import { useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Layers, Trash2, X } from 'lucide-react';
import { SUITE_STAGES, UNIFIED_SUITE_PRESETS, type UnisonDeal } from '../data/deals';

interface ShortlistDrawerProps {
  isOpen: boolean;
  deals: UnisonDeal[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onApplyPreset: (dealIds: string[]) => void;
  onClearAll: () => void;
  onInspectDeal: (deal: UnisonDeal) => void;
}

export function ShortlistDrawer({
  isOpen,
  deals,
  onClose,
  onRemove,
  onApplyPreset,
  onClearAll,
  onInspectDeal,
}: ShortlistDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const avgDiscount =
    deals.length > 0
      ? Math.round(deals.reduce((sum, d) => sum + d.discountPercent, 0) / deals.length)
      : 0;

  const coveredStageIds = new Set(deals.flatMap((d) => d.suiteStages));

  const hasComplete = deals.some((d) => d.id === 'complete-bundle');
  const hasUltimateMidi = deals.some((d) => d.id === 'ultimate-midi-bundle');
  const hasMidiDrum = deals.some((d) => d.id === 'midi-drum-pack');

  const overlapMessages: string[] = [];
  if (hasComplete && deals.some((d) => d.id !== 'complete-bundle' && d.id !== 'course-bundle')) {
    overlapMessages.push(
      'Unison Complete Bundle already includes all 8 plugins, 108 MIDI packs, 52 sample packs, and 15 preset banks.'
    );
  } else if (hasUltimateMidi && hasMidiDrum) {
    overlapMessages.push(
      'Unison Ultimate MIDI Bundle already includes the Unison MIDI Drum Pack inside its 108 packs.'
    );
  }

  const handleCopySummary = async () => {
    const lines = [
      'Timothy — Unified Studio Suite (Unison Cyber Monday)',
      '------------------------------------------------------',
      ...deals.map((d) => `• ${d.name} (${d.discountPercent}% Off) — ${d.suiteRole}`),
      '',
      `Workflow Coverage: ${coveredStageIds.size} of ${SUITE_STAGES.length} studio stages active`,
      'All picks backed by Unison’s 60-day 100% money-back guarantee.',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full border-l border-black/10 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between bg-[#FAF9F6]">
          <div>
            <h2
              id="shortlist-drawer-title"
              className="text-lg font-display font-semibold text-[#141416]"
            >
              Unified Studio Suite
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5 tabular-nums">
              {deals.length} {deals.length === 1 ? 'module' : 'modules'} active
              {deals.length > 0 ? ` · ${avgDiscount}% avg savings` : ''} · {coveredStageIds.size}/5
              stages
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Unified Studio Suite"
            className="h-10 w-10 inline-flex items-center justify-center text-[#52525B] hover:text-[#141416] hover:bg-black/5 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Workflow Coverage Matrix */}
          <div className="p-4 bg-[#FAF9F6] border border-black/10">
            <div className="flex items-center justify-between text-xs font-medium text-[#141416] mb-3">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#D9480F]" aria-hidden="true" />
                <span>DAW Workflow Coverage</span>
              </span>
              <span className="font-mono tabular-nums text-[#52525B]">
                {coveredStageIds.size}/{SUITE_STAGES.length}
              </span>
            </div>
            <div className="space-y-1.5">
              {SUITE_STAGES.map((stage) => {
                const isCovered = coveredStageIds.has(stage.id);
                return (
                  <div
                    key={stage.id}
                    className="flex items-center justify-between text-xs py-1 border-b border-black/5 last:border-b-0"
                  >
                    <span className={isCovered ? 'text-[#141416] font-medium' : 'text-[#71717A]'}>
                      {stage.label}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isCovered ? 'text-[#D9480F] font-semibold' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {isCovered ? 'Active' : 'Open'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {overlapMessages.length > 0 && (
            <div className="p-4 bg-[#FFF7ED] border border-[#D9480F]/25 text-xs text-[#7C2D12] flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 text-[#D9480F] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-[#141416]">Bundle Overlap Detected</p>
                {overlapMessages.map((msg) => (
                  <p key={msg} className="leading-relaxed">
                    {msg}
                  </p>
                ))}
              </div>
            </div>
          )}

          {deals.length === 0 ? (
            <div className="py-10 text-center space-y-4">
              <div className="space-y-1.5">
                <p className="text-sm font-medium text-[#141416]">
                  Your Unified Studio Suite is empty
                </p>
                <p className="text-xs text-[#52525B] max-w-xs mx-auto leading-relaxed">
                  Add any individual plugin or bundle from the catalog, or load a ready-made suite
                  preset below.
                </p>
              </div>
              <div className="space-y-2 text-left pt-2">
                {UNIFIED_SUITE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyPreset(preset.dealIds)}
                    className="w-full p-3 border border-black/10 bg-[#FAF9F6] hover:border-[#141416] transition-colors text-left"
                  >
                    <div className="text-xs font-semibold text-[#141416]">{preset.label}</div>
                    <div className="text-[11px] text-[#52525B] mt-0.5">{preset.description}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-black/10 border-t border-b border-black/10">
              {deals.map((deal) => (
                <li key={deal.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-mono tabular-nums text-[#D9480F] font-medium">
                      {deal.discountPercent}% Off · {deal.categoryLabel}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onInspectDeal(deal);
                      }}
                      className="mt-1 text-sm font-semibold text-[#141416] hover:underline text-left"
                    >
                      {deal.name}
                    </button>
                    <div className="mt-0.5 text-xs text-[#52525B]">{deal.suiteRole}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(deal.id)}
                    aria-label={`Remove ${deal.name} from Unified Studio Suite`}
                    className="h-9 w-9 inline-flex items-center justify-center text-[#71717A] hover:text-[#141416] hover:bg-black/5 shrink-0 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-6 border-t border-black/10 bg-[#FAF9F6] space-y-3">
          <button
            type="button"
            disabled={deals.length === 0}
            onClick={handleCopySummary}
            className="w-full h-11 px-5 bg-[#141416] text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#27272A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied Unified Suite Summary</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Unified Suite Summary</span>
              </>
            )}
          </button>
          {deals.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="w-full h-10 text-xs font-medium text-[#52525B] hover:text-[#141416] transition-colors"
            >
              Clear Unified Suite
            </button>
          )}
          <p className="text-[11px] text-[#52525B] text-center">
            60-day no-questions-asked 100% money-back guarantee on all 10 deals.
          </p>
        </div>
      </aside>
    </div>
  );
}
