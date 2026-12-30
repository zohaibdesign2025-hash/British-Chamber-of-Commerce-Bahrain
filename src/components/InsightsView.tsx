import { FormEvent, useState } from 'react';
import { Check, Eye, Mail, Newspaper, Send } from 'lucide-react';
import { NavRoute } from '../data/bccbData';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';

interface InsightsViewProps {
  onNavigate: (route: NavRoute) => void;
  onOpenSponsors: () => void;
}

const EXEC_MANAGER_EMAIL = 'executivemanager@britchambah.com';

export function InsightsView({ onNavigate, onOpenSponsors }: InsightsViewProps) {
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [topic, setTopic] = useState('');
  const [summary, setSummary] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !organisation.trim() || !topic.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <PageIntroBand
        title="News, Insights & Thought Leadership"
        eyebrow="MEMBER ARCHIVE & SUBMISSIONS"
        description="Read member-exclusive newsletters or submit your organisation’s sector insight for screening."
        icon={<Newspaper className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-4">
        {/* Card 1 — Matches BCCB_Submit_a_Press_Release_6c7e0e5e.png */}
        <BccbContentCard title="Exclusive Content for Members">
          <div className="flex items-start gap-2.5 text-[13.5px] italic text-[#334155] leading-[1.55]">
            <span className="w-[16px] h-[16px] rounded-[4px] bg-[#2D2F36] text-white inline-flex items-center justify-center shrink-0 mt-1">
              <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
            </span>
            <span>
              Our newsletter archive is contained in our Members section of the
              app – if you’re not a Member then click here to join.
            </span>
          </div>

          <p className="text-[12px] text-[#64748B] leading-relaxed bg-bccb-pink/45 border border-bccb-pink-border/70 rounded-[12px] px-3 py-2.5">
            Kept in the Members-only section (may be bundled into the seminar
            subscription offering in due course).
          </p>

          <div className="pt-1 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate(NavRoute.Membership)}
              className="h-[46px] px-8 rounded-full bg-bccb-red text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>Become a Member</span>
            </button>
          </div>
        </BccbContentCard>

        {/* Card 2 — Submit Insight / Thought Leadership */}
        <BccbContentCard title="Submit an Insight or Thought Leadership Piece">
          <p className="text-[13.5px] leading-[1.55] text-[#64748B]">
            Click below to submit your organisation’s sector or industry insight
            or thought leadership piece – it goes through to our Exec Manager
            email for screening before any permitted upload.
          </p>

          {submitted ? (
            <div className="rounded-[14px] bg-bccb-pink/60 border border-bccb-pink-border p-4 space-y-2.5 text-center">
              <p className="text-[14px] font-bold text-bccb-ink">
                Submission Ready for Screening
              </p>
              <p className="text-[12.5px] text-[#64748B] leading-relaxed">
                Thank you, {name}. Your piece <strong>“{topic}”</strong> from{' '}
                {organisation} has been prepared for review by the Exec Manager.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={`mailto:${EXEC_MANAGER_EMAIL}?subject=${encodeURIComponent(
                    `Insight Submission: ${topic}`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nOrganisation: ${organisation}\nTitle: ${topic}\n\nSummary:\n${summary}`
                  )}`}
                  className="h-[42px] rounded-full bg-bccb-red text-white text-[13px] font-bold inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Draft to Exec Manager</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setOrganisation('');
                    setTopic('');
                    setSummary('');
                  }}
                  className="text-[12px] font-semibold text-bccb-red py-1"
                >
                  Submit Another Piece
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 pt-1">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name *"
                aria-label="Your Full Name"
                className="w-full h-[44px] rounded-[12px] border border-slate-200 px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
              <input
                type="text"
                required
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                placeholder="Organisation / Company *"
                aria-label="Organisation or Company"
                className="w-full h-[44px] rounded-[12px] border border-slate-200 px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Article / Insight Title *"
                aria-label="Article or Insight Title"
                className="w-full h-[44px] rounded-[12px] border border-slate-200 px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Brief summary or notes for screening"
                aria-label="Brief summary"
                className="w-full rounded-[12px] border border-slate-200 px-3.5 py-2.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red resize-none"
              />

              <button
                type="submit"
                className="w-full h-[46px] rounded-full bg-bccb-red text-white text-[13.5px] font-bold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Submit for Exec Manager Screening</span>
              </button>

              <p className="text-[11px] text-bccb-muted text-center">
                Submissions are sent to {EXEC_MANAGER_EMAIL} for review.
              </p>
            </form>
          )}
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
