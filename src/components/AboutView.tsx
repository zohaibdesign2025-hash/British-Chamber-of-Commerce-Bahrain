import { ChevronRight, Users } from 'lucide-react';
import { NavRoute } from '../data/bccbData';
import { WHO_WE_ARE_PARAGRAPHS } from '../data/phase2Data';
import { InteriorFooter, PageIntroBand } from './InteriorTemplate';

interface AboutViewProps {
  onNavigate: (route: NavRoute) => void;
  onOpenSponsors: () => void;
}

const ABOUT_PAGES: { route: NavRoute; title: string; subtitle: string }[] = [
  {
    route: NavRoute.WhoWeAre,
    title: 'Who We Are',
    subtitle: 'Our story & BBBF to BCCB transition',
  },
  {
    route: NavRoute.Team,
    title: 'Meet the Team',
    subtitle: '14 committee and operations members',
  },
  {
    route: NavRoute.Mission,
    title: 'What’s Our Mission',
    subtitle: 'Our purpose & UK–Bahrain trade mission',
  },
  {
    route: NavRoute.Vision,
    title: 'Our Vision',
    subtitle: 'Regional gateway & future ambitions',
  },
  {
    route: NavRoute.Role,
    title: 'Our Role',
    subtitle: 'Partnerships, advocacy & facilitation',
  },
  {
    route: NavRoute.FoundingPartners,
    title: 'Our Founding Partners',
    subtitle: 'Corporate partner links',
  },
];

/**
 * About the BCCB overview hub linking to each of the 5 separate pages.
 */
export function AboutView({ onNavigate, onOpenSponsors }: AboutViewProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="About the BCCB"
        eyebrow="THE BBBF WAS FORMED IN 1995"
        description={WHO_WE_ARE_PARAGRAPHS[0]}
        icon={<Users className="w-5 h-5 fill-bccb-red/20" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-3">
        {ABOUT_PAGES.map((page) => (
          <button
            key={page.route}
            type="button"
            onClick={() => onNavigate(page.route)}
            className="w-full bg-white rounded-[16px] px-4 py-3.5 bccb-card-shadow border border-bccb-pink-border/75 flex items-center justify-between gap-3 text-left active:scale-[0.99] transition-transform"
          >
            <div className="min-w-0">
              <p className="text-[14.5px] font-bold text-bccb-ink truncate">
                {page.title}
              </p>
              <p className="text-[11.5px] text-bccb-muted mt-0.5 truncate">
                {page.subtitle}
              </p>
            </div>
            <span className="w-7 h-7 rounded-full border border-bccb-pink-border bg-bccb-pink text-bccb-red inline-flex items-center justify-center shrink-0">
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
