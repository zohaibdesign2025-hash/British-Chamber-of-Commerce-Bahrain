import { FormEvent, useState } from 'react';
import { ArrowUp, ExternalLink, Mail, MapPin, Minus, Phone, Plus } from 'lucide-react';
import {
  BccbContentCard,
  InteriorFooter,
} from './InteriorTemplate';

interface ContactViewProps {
  onOpenSponsors: () => void;
}

const EXEC_OFFICE_EMAILS = [
  { email: 'info@britchambah.com', role: 'GENERAL ENQUIRIES' },
  { email: 'executivemanager@britchambah.com', role: 'MANAGER' },
  { email: 'memberships@britchambah.com', role: 'MEMBERSHIPS' },
  { email: 'events@britchambah.com', role: 'EVENTS' },
  { email: 'newsletter@britchambah.com', role: 'NEWSLETTER' },
];

const EXEC_BOARD_EMAILS = [
  { email: 'chairman@britchambah.com', role: 'CHAIRMAN' },
  { email: 'vicechair@britchambah.com', role: 'VICECHAIR' },
  { email: 'treasurer@britchambah.com', role: 'TREASURER' },
  { email: 'executiveboard@britchambah.com', role: 'EXECUTIVE BOARD' },
];

export function ContactView({ onOpenSponsors }: ContactViewProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [execOfficeOpen, setExecOfficeOpen] = useState(true);
  const [execBoardOpen, setExecBoardOpen] = useState(true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !company.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* Intro box matching BCCB_Contact_Us_4899adc3.png + Slide 19 copy */}
      <div className="px-4 pt-5 space-y-4">
        <div className="rounded-[14px] bg-bccb-pink/40 border border-bccb-pink-border/50 p-4 space-y-2">
          <div>
            <h2 className="text-[16px] font-bold text-bccb-ink leading-tight">
              Keep In Touch
            </h2>
            <p className="text-[10.5px] uppercase tracking-wider text-bccb-muted mt-0.5">
              ALL FIELDS COMPULSORY
            </p>
          </div>
          <p className="text-[13.5px] leading-[1.6] text-[#475569]">
            If you have a question about membership, events, partnerships or the
            BCCB community, our team would be happy to hear from you. Whether
            you are exploring opportunities in Bahrain or looking to connect
            with the UK–Bahrain business network or another British Chamber
            globally, or seeking more information about us then please send us a
            message using the form below.
          </p>
        </div>

        {/* Slide 19 — 5 compulsory fields */}
        {submitted ? (
          <div className="rounded-[16px] bg-bccb-pink/55 border border-bccb-pink-border p-5 text-center space-y-2.5">
            <p className="text-[15px] font-bold text-bccb-ink">
              Enquiry Submitted
            </p>
            <p className="text-[13px] text-[#475569] leading-relaxed">
              Thank you, {firstName} {lastName} ({company}). Your message has
              been prepared for our team and we will respond to{' '}
              <strong>{email}</strong> shortly.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={`mailto:info@britchambah.com?subject=${encodeURIComponent(
                  `BCCB Enquiry – ${company}`
                )}&body=${encodeURIComponent(
                  `Name: ${firstName} ${lastName}\nCompany: ${company}\nEmail: ${email}\n\nMessage:\n${message}`
                )}`}
                className="h-[42px] rounded-full bg-bccb-red text-white text-[13px] font-bold inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send via Email Client</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFirstName('');
                  setLastName('');
                  setCompany('');
                  setEmail('');
                  setMessage('');
                }}
                className="text-[12px] font-semibold text-bccb-red py-1"
              >
                Send Another Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1">
              <label
                htmlFor="contact-first-name"
                className="block text-[13px] font-bold text-bccb-ink"
              >
                First Name <span className="text-bccb-red">*</span>
              </label>
              <input
                id="contact-first-name"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="w-full h-[46px] rounded-[10px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-last-name"
                className="block text-[13px] font-bold text-bccb-ink"
              >
                Last Name <span className="text-bccb-red">*</span>
              </label>
              <input
                id="contact-last-name"
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
                className="w-full h-[46px] rounded-[10px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-company"
                className="block text-[13px] font-bold text-bccb-ink"
              >
                Company/ Business <span className="text-bccb-red">*</span>
              </label>
              <input
                id="contact-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company/ Business"
                className="w-full h-[46px] rounded-[10px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-email"
                className="block text-[13px] font-bold text-bccb-ink"
              >
                Email <span className="text-bccb-red">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@company.com"
                className="w-full h-[46px] rounded-[10px] border border-bccb-pink-border bg-white px-3.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-message"
                className="block text-[13px] font-bold text-bccb-ink"
              >
                Enquiry message <span className="text-bccb-red">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your enquiry message..."
                className="w-full rounded-[10px] border border-bccb-pink-border bg-white px-3.5 py-2.5 text-[13.5px] text-bccb-ink placeholder:text-slate-400 focus:outline-none focus:border-bccb-red resize-none"
              />
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="submit"
                className="h-[46px] px-14 rounded-full bg-bccb-red text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
                <span>Submit</span>
              </button>
            </div>
          </form>
        )}

        {/* Existing Contact Information card from BCCB_Contact_Us_4899adc3.png */}
        <BccbContentCard title="Contact Information">
          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <a
                  href="tel:+97317813488"
                  className="text-[13.5px] font-bold text-bccb-ink hover:text-bccb-red"
                >
                  +973 1781 3488
                </a>
                <p className="text-[10px] uppercase tracking-wider text-bccb-muted">
                  PHONE
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-bold text-bccb-ink">
                  +973 1781 3489
                </p>
                <p className="text-[10px] uppercase tracking-wider text-bccb-muted">
                  FAX
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-bold text-bccb-ink leading-snug">
                  PO Box 10051, Manama Kingdom of Bahrain.
                </p>
                <p className="text-[10px] uppercase tracking-wider text-bccb-muted">
                  POSTAL ADDRESS
                </p>
              </div>
            </div>
          </div>
        </BccbContentCard>

        {/* Existing Executive Office card */}
        <section className="bg-white rounded-[18px] border border-bccb-pink-border/75 bccb-card-shadow px-4 py-5 space-y-3.5">
          <button
            type="button"
            onClick={() => setExecOfficeOpen((prev) => !prev)}
            aria-expanded={execOfficeOpen}
            className={`w-full flex items-center justify-between gap-3 text-left ${
              execOfficeOpen ? 'pb-3 border-b border-slate-100' : ''
            }`}
          >
            <h3 className="text-[16.5px] font-bold text-bccb-ink">
              Executive Office
            </h3>
            <span className="w-[24px] h-[24px] rounded-full bg-bccb-red text-white inline-flex items-center justify-center shrink-0">
              {execOfficeOpen ? (
                <Minus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
              )}
            </span>
          </button>
          {execOfficeOpen && (
            <div className="space-y-3">
              {EXEC_OFFICE_EMAILS.map((item) => (
                <a
                  key={item.email}
                  href={`mailto:${item.email}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-bccb-ink truncate group-hover:text-bccb-red">
                      {item.email}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-bccb-muted">
                      {item.role}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Existing Executive Board card */}
        <section className="bg-white rounded-[18px] border border-bccb-pink-border/75 bccb-card-shadow px-4 py-5 space-y-3.5">
          <button
            type="button"
            onClick={() => setExecBoardOpen((prev) => !prev)}
            aria-expanded={execBoardOpen}
            className={`w-full flex items-center justify-between gap-3 text-left ${
              execBoardOpen ? 'pb-3 border-b border-slate-100' : ''
            }`}
          >
            <h3 className="text-[16.5px] font-bold text-bccb-ink">
              Executive Board
            </h3>
            <span className="w-[24px] h-[24px] rounded-full bg-bccb-red text-white inline-flex items-center justify-center shrink-0">
              {execBoardOpen ? (
                <Minus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5" strokeWidth={2.8} aria-hidden="true" />
              )}
            </span>
          </button>
          {execBoardOpen && (
            <div className="space-y-3">
              {EXEC_BOARD_EMAILS.map((item) => (
                <a
                  key={item.email}
                  href={`mailto:${item.email}`}
                  className="flex items-center gap-3 group"
                >
                  <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-bccb-ink truncate group-hover:text-bccb-red">
                      {item.email}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-bccb-muted">
                      {item.role}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Slide 20 — Stay Connected */}
        <BccbContentCard title="Stay Connected">
          <p className="text-[13.5px] leading-[1.6] text-[#64748B]">
            Follow the British Chamber of Commerce Bahrain for updates on
            events, member news and opportunities across the UK–Bahrain business
            community.
          </p>

          <div className="space-y-2.5 pt-1">
            {[
              {
                name: 'Instagram',
                url: 'https://www.instagram.com',
              },
              {
                name: 'LinkedIn',
                url: 'https://www.linkedin.com',
              },
              {
                name: 'Facebook',
                url: 'https://www.facebook.com',
              },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[46px] rounded-full bg-bccb-pink border border-bccb-pink-border px-5 flex items-center justify-between text-bccb-red text-[13.5px] font-bold active:scale-[0.99] transition-transform"
              >
                <span>{social.name}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </BccbContentCard>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
