import { FormEvent, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  Users,
  Send,
  UserCheck,
} from 'lucide-react';
import {
  MEMBERSHIP_INTRO,
  MEMBERSHIP_JOINING_FEES,
  MEMBERSHIP_TIER_DETAILS,
  MEMBERSHIP_TIERS,
  MembershipTierKey,
} from '../data/phase2Data';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface MembershipViewProps {
  onOpenSponsors: () => void;
}

type SubView = 'overview' | MembershipTierKey | 'apply';

const TIER_ICONS: Record<MembershipTierKey, typeof Users> = {
  individual: UserCheck,
  enterprise: Users,
  corporate: Building2,
};

export function MembershipView({ onOpenSponsors }: MembershipViewProps) {
  const [subView, setSubView] = useState<SubView>('overview');
  const [selectedTier, setSelectedTier] = useState<MembershipTierKey>('individual');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const compareRef = useRef<HTMLDivElement>(null);

  const openApply = (tier: MembershipTierKey) => {
    setSelectedTier(tier);
    setSubmitted(false);
    setSubView('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTierDetail = (tier: MembershipTierKey) => {
    setSelectedTier(tier);
    setSubView(tier);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !company.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (
    subView === 'individual' ||
    subView === 'enterprise' ||
    subView === 'corporate'
  ) {
    const detail = MEMBERSHIP_TIER_DETAILS[subView];
    const TierIcon = TIER_ICONS[subView];
    return (
      <div className="bg-white">
        <PageIntroBand
          title={detail.title}
          eyebrow={`${detail.fte} · ${detail.accessLine}`.toUpperCase()}
          description={detail.idealFor}
          icon={<TierIcon className="w-5 h-5" aria-hidden="true" />}
        />

        <div className="px-4 pt-4 space-y-4">
          <button
            type="button"
            onClick={() => setSubView('overview')}
            className="h-[38px] px-4 rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red text-[12.5px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap active:scale-[0.98] transition-transform"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>All Packages</span>
          </button>

          {/* Clear side-by-side pricing summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-[16px] border border-bccb-pink-border/80 bccb-card-shadow p-3.5">
              <p className="text-[10.5px] uppercase tracking-wider font-semibold text-bccb-muted">
                Annual Fee
              </p>
              <p className="text-[17px] font-bold text-bccb-red tabular-nums mt-1 leading-tight">
                {detail.annualFee}
              </p>
            </div>
            <div className="bg-bccb-pink/40 rounded-[16px] border border-bccb-pink-border/80 p-3.5">
              <p className="text-[10.5px] uppercase tracking-wider font-semibold text-bccb-muted">
                One-Off Joining
              </p>
              <p className="text-[17px] font-bold text-bccb-ink tabular-nums mt-1 leading-tight">
                {detail.joiningFee}
              </p>
            </div>
          </div>

          <BccbContentCard title="What’s Included">
            <div className="flex flex-wrap gap-2 text-[11.5px] font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-bccb-pink/60 border border-bccb-pink-border text-bccb-ink">
                {detail.fte}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[#475569]">
                {detail.accessLine}
              </span>
            </div>

            {detail.plusHeader && (
              <p className="text-[13px] font-bold text-bccb-ink pt-1">
                {detail.plusHeader}
              </p>
            )}

            <ul className="space-y-3 pt-0.5">
              {detail.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#475569]"
                >
                  <span className="w-[16px] h-[16px] rounded-[4px] bg-[#2D2F36] text-white inline-flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {detail.note && (
              <p className="text-[11px] text-[#64748B] bg-bccb-pink/45 border border-bccb-pink-border/75 rounded-[10px] px-3 py-2 leading-relaxed">
                {detail.note}
              </p>
            )}

            <button
              type="button"
              onClick={() => openApply(detail.key)}
              className="mt-1 w-full h-[48px] rounded-full bg-bccb-red text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap active:scale-[0.98] transition-transform"
            >
              <span>Apply for Membership</span>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </BccbContentCard>
        </div>

        <InteriorFooter onOpenSponsors={onOpenSponsors} />
      </div>
    );
  }

  if (subView === 'apply') {
    const activeTierObj =
      MEMBERSHIP_TIERS.find((t) => t.key === selectedTier) ?? MEMBERSHIP_TIERS[0];
    return (
      <div className="bg-white">
        <PageIntroBand
          title="Apply for Membership"
          eyebrow={`${activeTierObj.name.toUpperCase()} PACKAGE`}
          description="Complete your details below and our Membership Officer will follow up with next steps."
          icon={<Send className="w-5 h-5" aria-hidden="true" />}
        />

        <div className="px-4 pt-4 space-y-4">
          <button
            type="button"
            onClick={() => setSubView('overview')}
            className="h-[38px] px-4 rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red text-[12.5px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap active:scale-[0.98] transition-transform"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Packages</span>
          </button>

          {/* Selected tier summary strip */}
          <div className="rounded-[16px] bg-bccb-pink/45 border border-bccb-pink-border p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[13.5px] font-bold text-bccb-ink">
                {activeTierObj.name} Membership
              </p>
              <p className="text-[11.5px] text-[#64748B] truncate">
                {activeTierObj.maxMembers} · {activeTierObj.fte}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[13px] font-bold text-bccb-red tabular-nums">
                {activeTierObj.annualFee}
              </p>
              <p className="text-[10.5px] text-[#64748B] tabular-nums">
                + {activeTierObj.joiningFee} joining
              </p>
            </div>
          </div>

          <BccbContentCard title="Membership Application Enquiry">
            {submitted ? (
              <div className="rounded-[14px] bg-bccb-pink/55 border border-bccb-pink-border p-5 text-center space-y-2.5">
                <span className="w-11 h-11 rounded-full bg-bccb-red text-white inline-flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" strokeWidth={2.8} aria-hidden="true" />
                </span>
                <p className="text-[15px] font-bold text-bccb-ink">
                  Application Enquiry Received
                </p>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  Thank you, {fullName}. Our Membership Officer will contact{' '}
                  <strong>{email}</strong> regarding{' '}
                  <strong>{activeTierObj.name} Membership</strong> for {company}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubView('overview')}
                  className="mt-1 h-[42px] px-7 rounded-full bg-bccb-red text-white text-[13px] font-bold whitespace-nowrap"
                >
                  Return to Membership
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <p className="text-[12.5px] font-bold text-bccb-ink mb-2">
                    Select Package
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 bg-bccb-pink/50 p-1 rounded-full border border-bccb-pink-border/70">
                    {MEMBERSHIP_TIERS.map((tier) => (
                      <button
                        key={tier.key}
                        type="button"
                        onClick={() => setSelectedTier(tier.key)}
                        className={`h-[34px] rounded-full text-[11.5px] font-bold transition-colors whitespace-nowrap ${
                          selectedTier === tier.key
                            ? 'bg-bccb-red text-white shadow-sm'
                            : 'text-bccb-red'
                        }`}
                      >
                        {tier.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="apply-full-name"
                    className="block text-[12.5px] font-bold text-bccb-ink"
                  >
                    Full Name <span className="text-bccb-red">*</span>
                  </label>
                  <input
                    id="apply-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-[46px] rounded-[12px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="apply-company"
                    className="block text-[12.5px] font-bold text-bccb-ink"
                  >
                    Company / Organisation <span className="text-bccb-red">*</span>
                  </label>
                  <input
                    id="apply-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Enter company name"
                    className="w-full h-[46px] rounded-[12px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="apply-email"
                    className="block text-[12.5px] font-bold text-bccb-ink"
                  >
                    Business Email <span className="text-bccb-red">*</span>
                  </label>
                  <input
                    id="apply-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-[46px] rounded-[12px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="apply-phone"
                    className="block text-[12.5px] font-bold text-bccb-ink"
                  >
                    Phone Number <span className="text-bccb-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="apply-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+973 ..."
                    className="w-full h-[46px] rounded-[12px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-[48px] rounded-full bg-bccb-red text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap active:scale-[0.98] transition-transform"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </BccbContentCard>
        </div>

        <InteriorFooter onOpenSponsors={onOpenSponsors} />
      </div>
    );
  }

  const activeSummary =
    MEMBERSHIP_TIERS.find((t) => t.key === selectedTier) ?? MEMBERSHIP_TIERS[0];
  const activeDetail = MEMBERSHIP_TIER_DETAILS[selectedTier];
  const ActiveIcon = TIER_ICONS[selectedTier];

  return (
    <div className="bg-white">
      {/* Intro band */}
      <PageIntroBand
        title="Become A Member"
        eyebrow="BCCB MEMBERSHIP PACKAGES"
        description={MEMBERSHIP_INTRO}
        icon={<BadgeCheck className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-5">
        {/* Exact required client buttons — stacked full-width for clean single-line fit */}
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => openApply(selectedTier)}
            className="w-full h-[48px] rounded-full bg-bccb-red text-white text-[14px] font-bold px-5 whitespace-nowrap shadow-sm active:scale-[0.98] transition-transform"
          >
            Apply for Membership
          </button>
          <button
            type="button"
            onClick={() =>
              compareRef.current?.scrollIntoView({ behavior: 'smooth' })
            }
            className="w-full h-[46px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red text-[14px] font-bold px-5 whitespace-nowrap active:scale-[0.98] transition-transform"
          >
            Get more info
          </button>
        </div>

        {/* Interactive segmented tier switcher — choose & explore in one tap */}
        <div className="space-y-3">
          <div
            role="tablist"
            aria-label="Membership packages"
            className="grid grid-cols-3 gap-1 bg-bccb-pink/65 p-1 rounded-full border border-bccb-pink-border"
          >
            {MEMBERSHIP_TIERS.map((tier) => {
              const isSelected = selectedTier === tier.key;
              return (
                <button
                  key={tier.key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTier(tier.key)}
                  className={`h-[38px] rounded-full text-[12.5px] font-bold transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-bccb-red text-white shadow-sm'
                      : 'text-bccb-red hover:bg-white/60'
                  }`}
                >
                  {tier.name}
                </button>
              );
            })}
          </div>

          {/* Focused Active Tier Card */}
          <section className="bg-white rounded-[20px] border border-bccb-pink-border bccb-card-shadow p-4 space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-[44px] h-[44px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[17px] font-bold text-bccb-ink leading-tight truncate">
                    {activeSummary.name}
                  </h3>
                  <p className="text-[11.5px] text-[#64748B] mt-0.5 truncate">
                    {activeSummary.maxMembers} · {activeSummary.fte}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[16px] font-bold text-bccb-red tabular-nums leading-tight">
                  {activeSummary.annualFee}
                </p>
                <p className="text-[10.5px] text-bccb-muted mt-0.5 tabular-nums">
                  per year
                </p>
              </div>
            </div>

            <p className="text-[13.5px] text-[#475569] leading-[1.55]">
              {activeDetail.idealFor}
            </p>

            {/* Key highlights preview */}
            <ul className="space-y-2.5">
              {activeDetail.plusHeader && (
                <li className="text-[12.5px] font-bold text-bccb-ink">
                  {activeDetail.plusHeader}
                </li>
              )}
              {activeDetail.benefits.slice(0, 3).map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-[#64748B]"
                >
                  <span className="w-[15px] h-[15px] rounded-[4px] bg-[#2D2F36] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* One-off joining fee callout strip */}
            <div className="rounded-[12px] bg-slate-50 border border-slate-100 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]">
              <span className="text-[#475569] font-medium">
                One-off joining fee
              </span>
              <span className="font-bold text-bccb-ink tabular-nums">
                {activeSummary.joiningFee}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => openApply(activeSummary.key)}
                className="h-[44px] rounded-full bg-bccb-red text-white text-[12.5px] font-bold px-2 whitespace-nowrap active:scale-[0.98] transition-transform"
              >
                Apply for {activeSummary.name}
              </button>
              <button
                type="button"
                onClick={() => openTierDetail(activeSummary.key)}
                className="h-[44px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red text-[12.5px] font-bold px-2 whitespace-nowrap inline-flex items-center justify-center gap-1 active:scale-[0.98] transition-transform"
              >
                <span>Full Benefits</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>

        {/* At-a-glance comparison table */}
        <div ref={compareRef}>
          <BccbContentCard title="Compare Packages">
            <div className="overflow-x-auto -mx-1">
              <table className="w-full text-left border-collapse min-w-[330px]">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-bccb-muted">
                    <th className="py-2 pr-2 font-semibold">Feature</th>
                    {MEMBERSHIP_TIERS.map((tier) => (
                      <th
                        key={tier.key}
                        className={`py-2 px-1.5 text-center font-bold ${
                          selectedTier === tier.key
                            ? 'text-bccb-red'
                            : 'text-bccb-ink'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedTier(tier.key)}
                          className="whitespace-nowrap"
                        >
                          {tier.name}
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[12px]">
                  <tr>
                    <td className="py-2.5 pr-2 font-semibold text-[#475569]">
                      Members
                    </td>
                    <td className="py-2.5 px-1.5 text-center text-bccb-ink">1</td>
                    <td className="py-2.5 px-1.5 text-center text-bccb-ink">3</td>
                    <td className="py-2.5 px-1.5 text-center text-bccb-ink">5</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 font-semibold text-[#475569]">
                      FTE Size
                    </td>
                    <td className="py-2.5 px-1.5 text-center text-[#64748B]">1–10</td>
                    <td className="py-2.5 px-1.5 text-center text-[#64748B]">11–250</td>
                    <td className="py-2.5 px-1.5 text-center text-[#64748B]">250+</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 font-semibold text-[#475569]">
                      Annual
                    </td>
                    <td className="py-2.5 px-1.5 text-center font-bold text-bccb-red tabular-nums">
                      125
                    </td>
                    <td className="py-2.5 px-1.5 text-center font-bold text-bccb-red tabular-nums">
                      340
                    </td>
                    <td className="py-2.5 px-1.5 text-center font-bold text-bccb-red tabular-nums">
                      525
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-2 font-semibold text-[#475569]">
                      Joining Fee
                    </td>
                    <td className="py-2.5 px-1.5 text-center font-semibold text-bccb-ink tabular-nums">
                      45
                    </td>
                    <td className="py-2.5 px-1.5 text-center font-semibold text-bccb-ink tabular-nums">
                      75
                    </td>
                    <td className="py-2.5 px-1.5 text-center font-semibold text-bccb-ink tabular-nums">
                      115
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-bccb-muted">
              All fees shown in <strong>BHD + VAT</strong>. {MEMBERSHIP_JOINING_FEES.note}. Tap any column name to preview that package above.
            </p>
          </BccbContentCard>
        </div>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
