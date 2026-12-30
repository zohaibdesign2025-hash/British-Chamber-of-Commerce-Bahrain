import { useRef } from 'react';
import { ChevronsLeft, ChevronsRight, ExternalLink, X } from 'lucide-react';
import { ORIGINAL_SPONSORS } from '../data/bccbData';

interface PartnersSectionProps {
  onOpenAll: () => void;
}

export function PartnersSection({ onOpenAll }: PartnersSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -180 : 180,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-labelledby="sponsors-heading" className="space-y-3">
      <div className="px-4 flex items-center justify-between">
        <h2
          id="sponsors-heading"
          className="text-[19px] font-bold tracking-tight text-bccb-ink"
        >
          Our Sponsors
        </h2>
        <button
          type="button"
          onClick={onOpenAll}
          className="text-[12.5px] font-semibold text-bccb-ink hover:text-bccb-red transition-colors whitespace-nowrap"
        >
          View All
        </button>
      </div>

      {/* Exact match to Our Sponsors strip in BCCB_0d7dd07f.png */}
      <div className="bg-white border-y border-slate-100 py-3.5 px-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label="Previous sponsors"
          className="w-[24px] h-[24px] rounded-full border border-bccb-red bg-white text-bccb-red inline-flex items-center justify-center shrink-0"
        >
          <ChevronsLeft className="w-3.5 h-3.5" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar scroll-smooth flex-1 px-1"
        >
          {ORIGINAL_SPONSORS.map((sponsor) => (
            <a
              key={sponsor.id}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 shrink-0"
            >
              {sponsor.id === 'obg' ? (
                <span className="w-7 h-7 rounded-full border-[2.5px] border-[#EAB308] shrink-0" />
              ) : sponsor.id === 'gbi' ? (
                <span className="w-6 h-6 rounded-full bg-[#15803D] text-white text-[8px] font-bold inline-flex items-center justify-center shrink-0">
                  G
                </span>
              ) : (
                <span
                  className="text-[10px] font-extrabold tracking-tight leading-none"
                  style={{ color: sponsor.color }}
                >
                  {sponsor.mark}
                </span>
              )}
              <span className="flex flex-col leading-[1.05]">
                {sponsor.subName && sponsor.id === 'gulf-air' && (
                  <span className="text-[7px] font-arabic text-[#8B6F2E]">
                    {sponsor.subName}
                  </span>
                )}
                <span
                  className="text-[8.5px] font-bold uppercase tracking-tight whitespace-nowrap"
                  style={{ color: sponsor.id === 'obg' ? '#374151' : sponsor.color }}
                >
                  {sponsor.name}
                </span>
                {sponsor.subName && sponsor.id === 'gbi' && (
                  <span className="text-[6.5px] text-bccb-muted tracking-wide">
                    {sponsor.subName}
                  </span>
                )}
              </span>
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label="Next sponsors"
          className="w-[24px] h-[24px] rounded-full bg-bccb-red text-white inline-flex items-center justify-center shrink-0"
        >
          <ChevronsRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}

interface PartnersSheetProps {
  open: boolean;
  onClose: () => void;
}

export function PartnersSheet({ open, onClose }: PartnersSheetProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsors-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-white rounded-t-3xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mt-3 shrink-0" />

        <div className="flex items-start justify-between gap-3 px-4 pt-3 pb-3 border-b border-bccb-border shrink-0">
          <div>
            <h3
              id="sponsors-sheet-title"
              className="text-[17px] font-bold text-bccb-ink"
            >
              Our Sponsors
            </h3>
            <p className="text-xs text-bccb-muted mt-0.5">
              British Chamber of Commerce Bahrain
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sponsors list"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-bccb-pink text-bccb-red shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-2 divide-y divide-slate-100">
          {ORIGINAL_SPONSORS.map((sponsor) => (
            <div
              key={sponsor.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold text-bccb-ink truncate">
                  {sponsor.name}
                </p>
                <p className="text-[11px] text-bccb-muted mt-0.5 truncate">
                  {sponsor.url.replace(/^https?:\/\/(www\.)?/, '')}
                </p>
              </div>
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 px-3 inline-flex items-center gap-1 rounded-full bg-bccb-pink border border-bccb-pink-border text-[11px] font-semibold text-bccb-red whitespace-nowrap shrink-0"
              >
                Visit
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
