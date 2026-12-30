import { ChevronRight, Users } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/phase2Data';
import { InteriorFooter, PageIntroBand } from './InteriorTemplate';

interface MeetTheTeamViewProps {
  onOpenSponsors: () => void;
}

/**
 * Separate Meet the Team page with no search/filter bar and
 * no Who We Are block, using the exact original BCCB_Committee row design.
 */
export function MeetTheTeamView({ onOpenSponsors }: MeetTheTeamViewProps) {
  return (
    <div className="bg-white">
      <PageIntroBand
        title="Meet the Team"
        eyebrow="BRITISH CHAMBER OF COMMERCE"
        description="Meet our dedicated committee members and operations team who work tirelessly to foster business relationships and growth."
        icon={<Users className="w-5 h-5 fill-bccb-red/20" aria-hidden="true" />}
      />

      {/* Exact original Committee row list design */}
      <div className="px-4 pt-5 space-y-3">
        {TEAM_MEMBERS.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-[16px] px-3.5 py-3 bccb-card-shadow border border-slate-100/90 flex items-center gap-3.5"
          >
            <div className="relative shrink-0">
              <img
                src={`/assets/team/${member.id}.jpg`}
                alt={`${member.name} — ${member.role}`}
                referrerPolicy="no-referrer"
                className="w-[48px] h-[48px] rounded-full object-cover object-top border border-slate-200 bg-slate-100"
              />
              <span
                aria-hidden="true"
                className="w-[11px] h-[11px] rounded-full bg-[#22C55E] border-2 border-white absolute bottom-0 right-0"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-bold text-bccb-red truncate leading-tight">
                {member.name}
              </p>
              <p className="text-[11.5px] text-[#64748B] truncate mt-0.5">
                {member.role}
              </p>
            </div>
            <span className="w-[26px] h-[26px] rounded-full border border-bccb-pink-border bg-bccb-pink text-bccb-red inline-flex items-center justify-center shrink-0">
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        ))}
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
