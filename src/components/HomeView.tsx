import { useState } from 'react';
import {
  Calendar,
  Eye,
  FileText,
  Gift,
  Info,
  MapPin,
  Users,
} from 'lucide-react';
import {
  BCCBEvent,
  NavRoute,
  ORIGINAL_HERO_SLIDES,
  ORIGINAL_LATEST_NEWS,
  ORIGINAL_NEW_MEMBERS,
  ORIGINAL_NEXT_EVENTS,
  ORIGINAL_POPULAR_EVENTS,
} from '../data/bccbData';
import { PartnersSection } from './PartnersSection';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (route: NavRoute) => void;
  onSelectEvent: (event: BCCBEvent) => void;
  onOpenPartners: () => void;
}

const CONNECT_GROW_TILES = [
  { route: NavRoute.Events, label: 'Events', icon: Calendar },
  { route: NavRoute.Members, label: 'Directory', icon: FileText },
  { route: NavRoute.Groups, label: 'Groups', icon: Users },
  { route: NavRoute.Benefits, label: 'Benefits', icon: Gift },
];

export function HomeView({
  onNavigate,
  onSelectEvent,
  onOpenPartners,
}: HomeViewProps) {
  const [heroIdx, setHeroIdx] = useState(1);
  const [eventIdx, setEventIdx] = useState(0);

  const activeSlide = ORIGINAL_HERO_SLIDES[heroIdx];
  const prevSlide =
    ORIGINAL_HERO_SLIDES[
      (heroIdx - 1 + ORIGINAL_HERO_SLIDES.length) % ORIGINAL_HERO_SLIDES.length
    ];
  const nextSlide =
    ORIGINAL_HERO_SLIDES[(heroIdx + 1) % ORIGINAL_HERO_SLIDES.length];
  const activeEvent = ORIGINAL_NEXT_EVENTS[eventIdx];

  return (
    <div className="space-y-6 pt-3 pb-4">
      {/* 1. Hero Carousel — 100% match to BCCB_0d7dd07f.png */}
      <section aria-label="Featured banner" className="space-y-3">
        <div className="relative flex items-stretch gap-2.5 overflow-hidden">
          <div className="w-[10px] shrink-0 rounded-r-[18px] overflow-hidden bg-slate-200 hidden min-[370px]:block">
            <SafeImage
              src={prevSlide.image}
              alt=""
              className="w-full h-full object-cover opacity-85"
            />
          </div>

          <button
            type="button"
            onClick={() => onNavigate(activeSlide.ctaRoute)}
            className="flex-1 min-w-0 relative h-[222px] rounded-[20px] overflow-hidden bg-bccb-navy text-left focus-visible:outline-2 focus-visible:outline-bccb-red"
          >
            <SafeImage
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

            <div className="relative z-10 h-full p-4 flex flex-col justify-between">
              <div className="inline-flex items-center gap-1.5 self-start bg-white/95 rounded-full px-3 py-1">
                <span className="w-3.5 h-3.5 rounded-full overflow-hidden inline-flex shrink-0 border border-slate-200">
                  <span className="w-1/2 h-full bg-[#012169]" />
                  <span className="w-1/2 h-full bg-bccb-red" />
                </span>
                <span className="text-[10.5px] font-bold text-bccb-red tracking-tight">
                  {activeSlide.eyebrow}
                </span>
              </div>

              <div className="text-white space-y-1">
                <h2 className="text-[20px] font-bold leading-[1.18] tracking-tight">
                  {activeSlide.title}
                </h2>
                <p className="text-[10.5px] text-white/85 leading-snug line-clamp-2">
                  {activeSlide.subtitle}
                </p>
              </div>
            </div>
          </button>

          <div className="w-[10px] shrink-0 rounded-l-[18px] overflow-hidden bg-slate-200 hidden min-[370px]:block">
            <SafeImage
              src={nextSlide.image}
              alt=""
              className="w-full h-full object-cover opacity-85"
            />
          </div>
        </div>

        {/* 4 indicator dots matching screenshot (2nd is stretched red pill by default) */}
        <div className="flex items-center justify-center gap-1.5">
          {ORIGINAL_HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setHeroIdx(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-[7px] rounded-full transition-all ${
                idx === heroIdx
                  ? 'w-[28px] bg-bccb-red'
                  : 'w-[7px] bg-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Full-Width Red CTA */}
        <div className="px-4 pt-1">
          <button
            type="button"
            onClick={() => onNavigate(NavRoute.Membership)}
            className="w-full h-[50px] rounded-[12px] bg-bccb-red hover:bg-bccb-red-dark text-white text-[16px] font-semibold inline-flex items-center justify-center gap-2.5 active:scale-[0.99] transition-transform"
          >
            <Users className="w-5 h-5 fill-white/20" aria-hidden="true" />
            Become a Member Today
          </button>
        </div>
      </section>

      {/* 2. Connect & Grow — exact 4 tiles: Events, Directory, Groups, Benefits */}
      <section aria-labelledby="connect-grow-heading" className="px-4 space-y-3.5 pt-1">
        <div className="flex items-center justify-between">
          <h2
            id="connect-grow-heading"
            className="text-[19px] font-bold tracking-tight text-bccb-ink"
          >
            Connect &amp; Grow
          </h2>
          <button
            type="button"
            onClick={() => onNavigate(NavRoute.More)}
            className="text-[12.5px] font-semibold text-bccb-ink hover:text-bccb-red transition-colors"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {CONNECT_GROW_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.label}
                type="button"
                onClick={() => onNavigate(tile.route)}
                className="flex flex-col items-center gap-2 group"
              >
                <span className="w-full aspect-square rounded-[18px] bg-white bccb-tile-shadow border border-slate-100/80 inline-flex items-center justify-center text-bccb-red group-active:scale-95 transition-transform">
                  <Icon className="w-7 h-7" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="text-[12px] font-bold text-bccb-ink whitespace-nowrap">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Next Event Card — exact original copy & wavy-line design */}
      <section aria-label="Next event" className="space-y-4">
        <div className="flex items-stretch gap-2.5 overflow-hidden">
          <div className="w-[10px] shrink-0 rounded-r-[20px] border border-l-0 border-bccb-pink-border/70 bg-white hidden min-[370px]:block" />

          <div className="flex-1 min-w-0 relative rounded-[20px] border border-bccb-pink-border/80 bg-white p-5 overflow-hidden bccb-card-shadow">
            <svg
              aria-hidden="true"
              viewBox="0 0 360 220"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
              preserveAspectRatio="none"
            >
              <path
                d="M190 -20 C240 60, 290 120, 380 150"
                fill="none"
                stroke="#F5D3DA"
                strokeWidth="1.2"
              />
              <path
                d="M210 -20 C260 55, 310 110, 390 135"
                fill="none"
                stroke="#F5D3DA"
                strokeWidth="1.2"
              />
              <path
                d="M230 -20 C280 50, 325 95, 400 120"
                fill="none"
                stroke="#F5D3DA"
                strokeWidth="1.2"
              />
              <path
                d="M160 240 C210 160, 260 110, 370 70"
                fill="none"
                stroke="#F3D9DF"
                strokeWidth="1.2"
              />
              <path
                d="M135 240 C190 150, 245 100, 370 50"
                fill="none"
                stroke="#F3D9DF"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative z-10 space-y-4">
              <div>
                <h2 className="text-[19px] font-bold text-bccb-ink tracking-tight">
                  Next Event
                </h2>
                <p className="text-[12.5px] font-semibold text-bccb-ink mt-0.5">
                  {activeEvent.title}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-bccb-ink truncate">
                      {activeEvent.venue}
                    </p>
                    <p className="text-[10.5px] uppercase tracking-wider text-bccb-muted">
                      {activeEvent.placeLabel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-[42px] h-[42px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                    <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-bccb-ink truncate">
                      {activeEvent.dateLabel}
                    </p>
                    <p className="text-[10.5px] uppercase tracking-wider text-bccb-muted">
                      {activeEvent.dateSubLabel}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectEvent(activeEvent)}
                className="h-[38px] px-5 rounded-full bg-bccb-red hover:bg-bccb-red-dark text-white text-[13px] font-semibold inline-flex items-center gap-2 active:scale-95 transition-transform"
              >
                <Info className="w-4 h-4 fill-white text-bccb-red" aria-hidden="true" />
                More Info
              </button>
            </div>
          </div>

          <div className="w-[10px] shrink-0 rounded-l-[20px] border border-r-0 border-bccb-pink-border/70 bg-white hidden min-[370px]:block" />
        </div>

        {/* 4 dash indicators matching screenshot */}
        <div className="flex items-center justify-center gap-1.5">
          {ORIGINAL_NEXT_EVENTS.map((evt, idx) => (
            <button
              key={evt.id}
              type="button"
              onClick={() => setEventIdx(idx)}
              aria-label={`Next event slide ${idx + 1}`}
              className={`h-[3px] w-[16px] rounded-full transition-colors ${
                idx === eventIdx ? 'bg-bccb-red' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Centered red View All Events button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate(NavRoute.Events)}
            className="h-[46px] px-8 rounded-[12px] bg-bccb-red hover:bg-bccb-red-dark text-white text-[15px] font-semibold inline-flex items-center gap-2.5 active:scale-[0.98] transition-transform"
          >
            <Eye className="w-[19px] h-[19px]" aria-hidden="true" />
            View All Events
          </button>
        </div>
      </section>

      {/* 4. Mid Promo Banner — exact copy & Read More button */}
      <section className="px-4">
        <div className="relative h-[126px] rounded-[18px] overflow-hidden bg-bccb-navy flex items-center p-4">
          <SafeImage
            src="/src/assets/images/hero_uk_bahrain_partnership_1798637419847.jpg"
            alt="Stronger Bahrain-UK Links"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2D0E14]/92 via-[#1B1F30]/75 to-black/25" />

          <div className="relative z-10 max-w-[230px] text-white space-y-2">
            <div>
              <p className="text-[11px] font-medium text-white/85">
                Driving growth together.
              </p>
              <h3 className="text-[16px] font-bold leading-tight">
                Stronger Bahrain-UK Links
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(NavRoute.About)}
              className="h-[30px] px-5 rounded-full bg-bccb-red hover:bg-bccb-red-dark text-white text-[11.5px] font-semibold inline-flex items-center"
            >
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* 5. Poplar Events — exact original heading & cards */}
      <section aria-labelledby="poplar-events-heading" className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h2
            id="poplar-events-heading"
            className="text-[19px] font-bold tracking-tight text-bccb-ink"
          >
            Poplar Events
          </h2>
          <button
            type="button"
            onClick={() => onNavigate(NavRoute.Events)}
            className="text-[12.5px] font-semibold text-bccb-ink hover:text-bccb-red transition-colors"
          >
            View All
          </button>
        </div>

        <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4 pb-1 snap-x">
          {ORIGINAL_POPULAR_EVENTS.map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={() => onSelectEvent(event)}
              className="w-[162px] shrink-0 snap-start text-left group"
            >
              <div className="w-full h-[170px] rounded-[16px] overflow-hidden bg-slate-100 bccb-tile-shadow">
                <SafeImage
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-active:scale-[0.98] transition-transform"
                />
              </div>
              <p className="mt-2.5 text-[14px] font-bold text-bccb-ink leading-snug line-clamp-1">
                {event.title}
              </p>
              <p className="text-[11.5px] text-bccb-muted truncate mt-0.5">
                {event.venue}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Latest News — exact original 2 cards */}
      <section aria-labelledby="latest-news-heading" className="px-4 space-y-3.5">
        <div className="flex items-center justify-between">
          <h2
            id="latest-news-heading"
            className="text-[19px] font-bold tracking-tight text-bccb-ink"
          >
            Latest News
          </h2>
          <button
            type="button"
            onClick={() => onNavigate(NavRoute.Insights)}
            className="text-[12.5px] font-semibold text-bccb-ink hover:text-bccb-red transition-colors"
          >
            View All
          </button>
        </div>

        <div className="space-y-3.5">
          {ORIGINAL_LATEST_NEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(NavRoute.Insights)}
              className="w-full bg-white rounded-[18px] p-3 bccb-card-shadow border border-slate-100/90 flex gap-3.5 text-left active:scale-[0.99] transition-transform"
            >
              <div className="w-[116px] h-[116px] rounded-[14px] overflow-hidden bg-slate-100 shrink-0">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-center py-0.5">
                <div className="inline-flex items-center gap-1 self-start bg-bccb-pink border border-bccb-pink-border/80 rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold text-bccb-red">
                  <Calendar className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.postedOn}</span>
                </div>

                <h3 className="mt-1.5 text-[14.5px] font-bold text-bccb-ink leading-snug">
                  {item.title}
                </h3>
                <p className="text-[10px] font-semibold text-bccb-ink/80 mt-1">
                  By: {item.author}
                </p>
                <p className="text-[11px] text-bccb-muted leading-snug mt-1">
                  {item.excerpt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Our Sponsors — exact original strip */}
      <PartnersSection onOpenAll={onOpenPartners} />

      {/* 8. Our New Members — exact original 3 members */}
      <section aria-labelledby="new-members-heading" className="px-4 space-y-3.5">
        <div className="flex items-center justify-between">
          <h2
            id="new-members-heading"
            className="text-[19px] font-bold tracking-tight text-bccb-ink"
          >
            Our New Members
          </h2>
          <button
            type="button"
            onClick={() => onNavigate(NavRoute.Members)}
            className="text-[12.5px] font-semibold text-bccb-ink hover:text-bccb-red transition-colors"
          >
            View All
          </button>
        </div>

        <div className="space-y-2.5">
          {ORIGINAL_NEW_MEMBERS.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => onNavigate(NavRoute.Members)}
              className="w-full bg-white rounded-[16px] px-3.5 py-3 bccb-card-shadow border border-slate-100/80 flex items-center gap-3.5 text-left active:scale-[0.99] transition-transform"
            >
              <span
                className="w-[48px] h-[48px] rounded-full inline-flex items-center justify-center font-display font-bold text-[14px] shrink-0"
                style={{
                  backgroundColor: member.avatarBg,
                  color: member.avatarText,
                }}
              >
                {member.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-bccb-red truncate">
                  {member.name}
                </p>
                <p className="text-[11.5px] font-semibold text-bccb-ink/75 truncate">
                  {member.role}
                </p>
                <p className="text-[11px] text-bccb-muted truncate">
                  {member.company}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
