import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Images,
  LayoutGrid,
  MapPin,
} from 'lucide-react';
import {
  PREVIOUS_EVENTS_GALLERY,
  UPCOMING_EVENTS_INTRO,
  UPCOMING_EVENTS_LIST,
} from '../data/phase2Data';
import {
  BccbContentCard,
  InteriorFooter,
  PageIntroBand,
} from './InteriorTemplate';
import { SafeImage } from './SafeImage';

interface EventsViewProps {
  onOpenSponsors: () => void;
}

export function EventsView({ onOpenSponsors }: EventsViewProps) {
  const [showGallery, setShowGallery] = useState(false);
  const [galleryLimit, setGalleryLimit] = useState(6);

  if (showGallery) {
    const visiblePhotos = PREVIOUS_EVENTS_GALLERY.slice(0, galleryLimit);
    return (
      <div className="bg-white">
        <PageIntroBand
          title="Previous Events Gallery"
          eyebrow="HIGHLIGHTS & EVENT PHOTOGRAPHY"
          description="Photos from recent BCCB lunches, briefings, and trade missions."
          icon={<Images className="w-5 h-5" aria-hidden="true" />}
        />

        <div className="px-4 pt-5 space-y-4">
          <button
            type="button"
            onClick={() => setShowGallery(false)}
            className="h-[40px] px-4 rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red text-[12.5px] font-bold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Upcoming Events</span>
          </button>

          {/* 3-column photo grid matching BCCB_Events_7557ab2b.png */}
          <div className="grid grid-cols-3 gap-2">
            {visiblePhotos.map((photo) => (
              <div
                key={photo.id}
                className="aspect-[3/4] rounded-[12px] overflow-hidden border border-slate-100 bccb-tile-shadow bg-slate-100"
              >
                <SafeImage
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {galleryLimit < PREVIOUS_EVENTS_GALLERY.length && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setGalleryLimit(PREVIOUS_EVENTS_GALLERY.length)}
                className="h-[44px] px-10 rounded-full bg-bccb-red text-white text-[13.5px] font-bold inline-flex items-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                <span>Show more</span>
              </button>
            </div>
          )}
        </div>

        <InteriorFooter onOpenSponsors={onOpenSponsors} />
      </div>
    );
  }

  return (
    <div className="bg-white">
      <PageIntroBand
        title="Upcoming Events"
        eyebrow="UK–BAHRAIN BUSINESS PROGRAMME"
        description={UPCOMING_EVENTS_INTRO[0]}
        icon={<Calendar className="w-5 h-5" aria-hidden="true" />}
      />

      <div className="px-4 pt-5 space-y-4">
        <p className="text-[13.5px] leading-[1.6] text-[#64748B] px-1">
          {UPCOMING_EVENTS_INTRO[1]}
        </p>

        {/* Scroll down for all upcoming events */}
        {UPCOMING_EVENTS_LIST.map((ev) => (
          <BccbContentCard
            key={ev.id}
            title={`${ev.monthYear} · ${ev.dayShort}`}
          >
            <div className="rounded-[12px] overflow-hidden aspect-[16/9] bg-slate-100 border border-slate-100">
              <SafeImage
                src={ev.image}
                alt={ev.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-[15.5px] font-bold text-bccb-ink leading-snug">
                  {ev.title}
                </h4>
                {ev.featured && (
                  <span className="text-[9.5px] font-bold uppercase tracking-wider text-bccb-red bg-bccb-pink border border-bccb-pink-border px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                    Featured
                  </span>
                )}
              </div>

              <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-bccb-red">
                <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{ev.dateTime}</span>
              </p>

              <p className="flex items-center gap-1.5 text-[12.5px] text-[#475569]">
                <MapPin className="w-3.5 h-3.5 text-bccb-red shrink-0" aria-hidden="true" />
                <span>{ev.venue}</span>
              </p>

              <p className="text-[13px] text-[#64748B] leading-relaxed pt-1">
                {ev.description}
              </p>
            </div>

            {/* Location Map bar */}
            <a
              href={ev.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[42px] rounded-[12px] bg-bccb-pink/70 border border-bccb-pink-border px-3.5 flex items-center justify-between text-[12.5px] font-semibold text-bccb-red"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>View Location Map</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </BccbContentCard>
        ))}

        {/* Slide 12 required button to Previous Events Gallery */}
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setShowGallery(true)}
            className="w-full h-[48px] rounded-full bg-bccb-red text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <Images className="w-4 h-4" aria-hidden="true" />
            <span>Previous Events Gallery</span>
          </button>
        </div>
      </div>

      <InteriorFooter onOpenSponsors={onOpenSponsors} />
    </div>
  );
}
