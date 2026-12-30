import { ReactNode } from 'react';
import { Users } from 'lucide-react';
import { PartnersSection } from './PartnersSection';
import { SafeImage } from './SafeImage';

interface PageIntroBandProps {
  title: string;
  eyebrow: string;
  description: string;
  icon?: ReactNode;
}

/**
 * Exact interior page intro header band matching BCCB_About_V1,
 * BCCB_Committee, BCCB_British_Embassy___DIT, etc.
 */
export function PageIntroBand({
  title,
  eyebrow,
  description,
  icon,
}: PageIntroBandProps) {
  return (
    <div className="bg-white px-4 pt-5 pb-5 shadow-[0_6px_14px_rgba(15,23,42,0.05)] border-b border-slate-100/80 space-y-3.5">
      <div className="flex items-center gap-3.5">
        <span className="w-[46px] h-[46px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
          {icon || <Users className="w-5 h-5 fill-bccb-red/20" strokeWidth={1.8} aria-hidden="true" />}
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold text-bccb-ink leading-tight truncate">
            {title}
          </h2>
          <p className="text-[10.5px] uppercase tracking-wider text-bccb-muted mt-0.5 truncate">
            {eyebrow}
          </p>
        </div>
      </div>

      <p className="text-[13.5px] leading-[1.55] text-[#64748B]">
        {description}
      </p>
    </div>
  );
}

interface ContentCardProps {
  title: string;
  children: ReactNode;
}

/**
 * Exact white rounded card with subtle pink border & shadow used on
 * About, Constitution, British Embassy, Membership Types, Opportunities, etc.
 */
export function BccbContentCard({ title, children }: ContentCardProps) {
  return (
    <section className="bg-white rounded-[18px] border border-bccb-pink-border/75 bccb-card-shadow px-4 py-5 space-y-3.5">
      <h3 className="text-[16.5px] font-bold text-bccb-ink pb-3 border-b border-slate-100">
        {title}
      </h3>
      {children}
    </section>
  );
}

interface InteriorFooterProps {
  onOpenSponsors: () => void;
}

/**
 * Exact universal bottom stack present on every interior BCCB screenshot:
 * "Our Sponsors" strip + "Sponsored Ad" Bahrain-UK Partnership banner.
 */
export function InteriorFooter({ onOpenSponsors }: InteriorFooterProps) {
  return (
    <div className="pt-6 space-y-6">
      <PartnersSection onOpenAll={onOpenSponsors} />

      <section aria-label="Sponsored advertisement" className="px-4 space-y-3 pb-2">
        <h2 className="text-[19px] font-bold tracking-tight text-bccb-ink">
          Sponsored Ad
        </h2>
        <div className="relative h-[108px] rounded-[16px] overflow-hidden bg-bccb-navy flex flex-col justify-end p-4">
          <SafeImage
            src="/src/assets/images/hero_uk_bahrain_partnership_1798637419847.jpg"
            alt="Bahrain–UK Partnership"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30" />
          <div className="relative z-10 text-white">
            <p className="text-[10.5px] font-medium text-white/85">
              Growth Across Nations
            </p>
            <p className="text-[15.5px] font-bold leading-tight mt-0.5">
              Bahrain–UK Partnership
            </p>
            <p className="text-[10.5px] text-white/80 mt-0.5">
              Unlocking new markets across Bahrain and the United Kingdom.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
