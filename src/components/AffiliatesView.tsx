import { ExternalLink, Globe, MapPin } from 'lucide-react';
import { AFFILIATES_LIST, OTHER_ME_CHAMBERS } from '../data/phase2Data';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface AffiliatesViewProps {
  onOpenSponsors: () => void;
}

export function AffiliatesView({ onOpenSponsors }: AffiliatesViewProps) {
  return (
    <div className="bg-white">
      {/* Exact intro band matching BCCB_British_Embassy___DIT_a8e310ac.png */}
      <PageIntroBand
        title="Affiliates & Other Networks"
        eyebrow="PARTNER INSTITUTIONS & CHAMBERS"
        description="Connect directly with key UK and Bahrain trade institutions, government partners, and our sister British Chambers across the Middle East."
        icon={<Globe className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-4">
        {/* Main Affiliates List (Slide 21) */}
        <BccbContentCard title="Partner Organisations">
          <div className="divide-y divide-slate-100">
            {AFFILIATES_LIST.map((item) => (
              <div
                key={item.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center gap-3"
              >
                <span className="w-[40px] h-[40px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13.5px] font-bold text-bccb-ink hover:text-bccb-red transition-colors underline decoration-bccb-pink-border underline-offset-2 leading-snug block"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <p className="text-[13.5px] font-bold text-bccb-ink leading-snug">
                      {item.title}
                    </p>
                  )}
                  <p className="text-[10px] uppercase tracking-wider text-bccb-muted mt-0.5 truncate">
                    {item.note ? `${item.subtitle} · ${item.note}` : item.subtitle}
                  </p>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.title}`}
                    className="w-8 h-8 rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </BccbContentCard>

        {/* Other ME Chambers (Slide 2) */}
        <BccbContentCard title="Other Middle East Chambers">
          <div className="divide-y divide-slate-100">
            {OTHER_ME_CHAMBERS.map((chamber) => (
              <div
                key={chamber.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center gap-3"
              >
                <span className="w-[40px] h-[40px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-bold text-bccb-ink truncate">
                    {chamber.region}
                  </p>
                  <p className="text-[11px] text-[#64748B] truncate">
                    {chamber.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </BccbContentCard>
      </div>

      {/* Exact universal footer matching BCCB_British_Embassy___DIT_a8e310ac.png */}
      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
