import { useState } from 'react';
import { Check, ChevronRight, Minus, Plus, Users } from 'lucide-react';
import {
  DRAWER_MENU_ITEMS,
  NavRoute,
  PHASE_PREVIEWS,
} from '../data/bccbData';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface SectionPreviewProps {
  route: Exclude<NavRoute, NavRoute.Home>;
  onNavigate: (route: NavRoute) => void;
  onOpenSponsors: () => void;
}

export function SectionPreview({
  route,
  onNavigate,
  onOpenSponsors,
}: SectionPreviewProps) {
  const [aboutExpanded, setAboutExpanded] = useState(true);
  const data = PHASE_PREVIEWS[route];

  if (route === NavRoute.More) {
    return (
      <div className="bg-white">
        <PageIntroBand
          title="More"
          eyebrow="BRITISH CHAMBER OF COMMERCE BAHRAIN"
          description="Explore British Chamber of Commerce Bahrain sections and member services."
          icon={<Users className="w-5 h-5" aria-hidden="true" />}
        />

        <div className="px-4 pt-5 space-y-2.5">
          {DRAWER_MENU_ITEMS.filter((i) => i.route !== NavRoute.Home).map(
            (item) => {
              if (item.children?.length) {
                return (
                  <div
                    key={item.route}
                    className="bg-white rounded-[16px] bccb-card-shadow border border-bccb-pink-border/75 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setAboutExpanded((prev) => !prev)}
                      aria-expanded={aboutExpanded}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
                    >
                      <p className="text-[14.5px] font-bold text-bccb-ink min-w-0 leading-snug">
                        {item.label}
                      </p>
                      <span className="w-[24px] h-[24px] rounded-full bg-bccb-red text-white inline-flex items-center justify-center shrink-0">
                        {aboutExpanded ? (
                          <Minus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {aboutExpanded && (
                      <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-1.5">
                        {item.children.map((child) => (
                          <button
                            key={child.route}
                            type="button"
                            onClick={() => onNavigate(child.route)}
                            className="w-full bg-bccb-pink/40 hover:bg-bccb-pink/75 rounded-[12px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors"
                          >
                            <span className="text-[13px] font-semibold text-bccb-ink truncate">
                              {child.label}
                            </span>
                            <span className="w-6 h-6 rounded-full border border-bccb-pink-border bg-white text-bccb-red inline-flex items-center justify-center shrink-0">
                              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="w-full bg-white rounded-[16px] px-4 py-3.5 bccb-card-shadow border border-slate-100/90 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition-transform"
                >
                  <p className="text-[14.5px] font-bold text-bccb-ink min-w-0 leading-snug">
                    {item.label}
                  </p>
                  <span className="w-7 h-7 rounded-full border border-bccb-pink-border bg-bccb-pink text-bccb-red inline-flex items-center justify-center shrink-0">
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              );
            }
          )}
        </div>

        <InteriorFooter onOpenSponsors={onOpenSponsors} />
      </div>
    );
  }

  return (
    <div className="bg-white">
      <PageIntroBand
        title={data.title}
        eyebrow="BRITISH CHAMBER OF COMMERCE BAHRAIN"
        description={data.summary}
      />

      <div className="px-4 pt-5 space-y-4">
        <BccbContentCard title="Overview">
          <ul className="space-y-3">
            {data.plannedSections.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#64748B]"
              >
                <span className="w-[16px] h-[16px] rounded-[4px] bg-[#2D2F36] text-white inline-flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
