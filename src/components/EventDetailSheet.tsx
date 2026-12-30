import { Calendar, Clock, ExternalLink, MapPin, X } from 'lucide-react';
import { BCCBEvent } from '../data/bccbData';
import { SafeImage } from './SafeImage';

interface EventDetailSheetProps {
  event: BCCBEvent | null;
  onClose: () => void;
  onViewAllEvents: () => void;
}

export function EventDetailSheet({
  event,
  onClose,
  onViewAllEvents,
}: EventDetailSheetProps) {
  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-white rounded-t-3xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mt-3 shrink-0" />

        <div className="relative aspect-[16/9] w-full bg-bccb-navy shrink-0 mt-2 overflow-hidden">
          <SafeImage
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-bccb-red inline-flex items-center justify-center border border-bccb-pink-border"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="absolute bottom-3 left-4 right-4 text-[11.5px] font-semibold text-white/90">
            {event.dateLabel}
          </p>
        </div>

        <div className="overflow-y-auto p-4 space-y-4">
          <div>
            <h3
              id="event-sheet-title"
              className="text-[19px] font-bold text-bccb-ink tracking-tight"
            >
              {event.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-bccb-muted">
              {event.description}
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <span className="w-[40px] h-[40px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-bccb-ink">
                  {event.dateLabel}
                </p>
                <p className="text-[11px] text-bccb-muted inline-flex items-center gap-1 uppercase tracking-wider">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {event.dateSubLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-[40px] h-[40px] rounded-full bg-bccb-pink border border-bccb-pink-border text-bccb-red inline-flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-bccb-ink">
                  {event.venue}
                </p>
                <p className="text-[11px] text-bccb-muted uppercase tracking-wider">
                  {event.placeLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={event.mapQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[46px] rounded-[12px] bg-bccb-red hover:bg-bccb-red-dark text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              Open Location Map
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewAllEvents();
              }}
              className="w-full h-[44px] rounded-[12px] bg-bccb-pink border border-bccb-pink-border text-bccb-red text-[13.5px] font-semibold inline-flex items-center justify-center"
            >
              View All Events
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
