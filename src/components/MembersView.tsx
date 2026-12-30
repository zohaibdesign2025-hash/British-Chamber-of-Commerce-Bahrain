import { useState } from 'react';
import { ExternalLink, Grid3X3, Search } from 'lucide-react';
import { BCCB_MEMBER_LOGOS, MemberLogoItem } from '../data/phase2Data';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface MembersViewProps {
  onOpenSponsors: () => void;
}

const MEMBER_LOGO_SRC: Record<MemberLogoItem['brandKey'], string> = {
  pwc: '/assets/members/pwc.png',
  savills: '/assets/members/savills.png',
  alzayani: '/assets/members/alzayani.png',
  crs: '/assets/members/crs.png',
  howden: '/assets/members/howden.png',
  europcar: '/assets/members/europcar.png',
  keypoint: '/assets/members/keypoint.png',
  alarayedh: '/assets/members/alarayedh.png',
  mace: '/assets/members/mace.png',
  kanoo: '/assets/members/kanoo.png',
};

export function MembersView({ onOpenSponsors }: MembersViewProps) {
  const [query, setQuery] = useState('');

  const filtered = BCCB_MEMBER_LOGOS.filter((member) =>
    member.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="bg-white">
      <PageIntroBand
        title="BCCB Members"
        eyebrow="LOGOS & CORPORATE LINKS ONLY"
        description="Tap any member logo below to visit their corporate web page."
        icon={<Grid3X3 className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-4">
        {/* Search matching BCCB_Directory_V1_fad4be5f.png */}
        <div className="h-[46px] rounded-full border border-slate-200 bg-white px-4 pr-1.5 flex items-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search member organisations..."
            aria-label="Search member organisations"
            className="flex-1 min-w-0 text-[13.5px] text-bccb-ink placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          <span className="w-[34px] h-[34px] rounded-full bg-bccb-red text-white inline-flex items-center justify-center shrink-0">
            <Search className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>

        <BccbContentCard title="Member Directory – Click To Links">
          {filtered.length === 0 ? (
            <p className="text-[13px] text-bccb-muted text-center py-4">
              No matching member logos found.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 pt-1">
              {filtered.map((member) => (
                <a
                  key={member.id}
                  href={member.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${member.name} website`}
                  className="group bg-white rounded-[14px] border border-bccb-pink-border/80 bccb-tile-shadow p-3 flex flex-col items-center justify-between min-h-[122px] active:scale-[0.98] transition-transform"
                >
                  <div className="flex-1 w-full flex items-center justify-center py-1">
                    <img
                      src={MEMBER_LOGO_SRC[member.brandKey]}
                      alt={`${member.name} logo`}
                      className="max-h-[70px] w-auto max-w-full object-contain"
                    />
                  </div>
                  <div className="w-full pt-2 mt-1 border-t border-slate-100 flex items-center justify-between gap-1">
                    <span className="text-[10.5px] font-semibold text-bccb-ink truncate">
                      {member.name}
                    </span>
                    <ExternalLink
                      className="w-3 h-3 text-bccb-red shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          )}

          <p className="pt-2 text-[11px] text-bccb-muted leading-relaxed">
            Showing logos and corporate links only as requested. Existing A–Z
            member directory can be kept inside the Members-only login area if
            preferred.
          </p>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
