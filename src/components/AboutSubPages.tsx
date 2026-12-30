import {
  Briefcase,
  Compass,
  ExternalLink,
  Handshake,
  Target,
  Users,
} from 'lucide-react';
import {
  OUR_MISSION_ITEMS,
  OUR_ROLE_ITEMS,
  OUR_VISION_ITEMS,
  SUPPORTING_PARTNERS,
  WHO_WE_ARE_PARAGRAPHS,
} from '../data/phase2Data';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface SubPageProps {
  onOpenSponsors: () => void;
}

/**
 * Who We Are — separate page matching exact original BCCB_About_V1 card styling.
 */
export function WhoWeAreView({ onOpenSponsors }: SubPageProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="Who We Are"
        eyebrow="ABOUT THE BCCB"
        description={WHO_WE_ARE_PARAGRAPHS[0]}
        icon={<Users className="w-5 h-5 fill-bccb-red/20" aria-hidden="true" />}
      />

      <div className="px-4 pt-5">
        <BccbContentCard title="Who We Are">
          <div className="space-y-3 text-[13.5px] leading-[1.6] text-[#64748B]">
            {WHO_WE_ARE_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}

/**
 * What's our mission — exact original BCCB_About_V1 card styling.
 */
export function MissionView({ onOpenSponsors }: SubPageProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="What’s Our Mission"
        eyebrow="ABOUT THE BCCB"
        description={OUR_MISSION_ITEMS[0]}
        icon={<Target className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5">
        <BccbContentCard title="Our Mission">
          <div className="space-y-3 text-[13.5px] leading-[1.6] text-[#64748B]">
            {OUR_MISSION_ITEMS.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}

/**
 * Our vision — exact original BCCB_About_V1 card styling.
 */
export function VisionView({ onOpenSponsors }: SubPageProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="Our Vision"
        eyebrow="ABOUT THE BCCB"
        description={OUR_VISION_ITEMS[0]}
        icon={<Compass className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5">
        <BccbContentCard title="Our Vision">
          <div className="space-y-3 text-[13.5px] leading-[1.6] text-[#64748B]">
            {OUR_VISION_ITEMS.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}

/**
 * Our role — exact original BCCB_About_V1 card styling.
 */
export function RoleView({ onOpenSponsors }: SubPageProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="Our Role"
        eyebrow="ABOUT THE BCCB"
        description={OUR_ROLE_ITEMS[0]}
        icon={<Briefcase className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5">
        <BccbContentCard title="Our Role">
          <div className="space-y-3 text-[13.5px] leading-[1.6] text-[#64748B]">
            {OUR_ROLE_ITEMS.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}

/**
 * Our founding partners — exact original BCCB_British_Embassy___DIT row card styling.
 */
export function FoundingPartnersView({ onOpenSponsors }: SubPageProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="Our Founding Partners"
        eyebrow="ABOUT THE BCCB"
        description="Tap any partner to visit their corporate website."
        icon={<Handshake className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-3">
        {SUPPORTING_PARTNERS.map((partner) => (
          <a
            key={partner.id}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white rounded-[16px] px-4 py-3.5 bccb-card-shadow border border-bccb-pink-border/75 flex items-center justify-between gap-3 active:scale-[0.99] transition-transform"
          >
            <div className="min-w-0">
              <p className="text-[14px] font-bold text-bccb-ink truncate">
                {partner.name}
              </p>
            </div>
            <span className="w-8 h-8 rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
