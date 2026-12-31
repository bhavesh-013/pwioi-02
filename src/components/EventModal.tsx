import { useState } from 'react';
import { CalendarPlus, Check, MapPin, X } from 'lucide-react';
import { EventItem } from '../types';
import { EditorialImage } from './EditorialImage';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  const [rsvped, setRsvped] = useState(false);

  if (!event) return null;

  const handleDownloadICS = () => {
    const dt = event.dateISO.replace(/-/g, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//PWIOI.club//Campus Events//EN',
      'BEGIN:VEVENT',
      `UID:${event.id}@pwioi.club`,
      `DTSTART:${dt}T100000Z`,
      `DTEND:${dt}T120000Z`,
      `SUMMARY:${event.title}`,
      `LOCATION:${event.venue}`,
      `DESCRIPTION:${event.shortDescription.replace(/\n/g, ' ')}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[4px] border border-[var(--campus-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <EditorialImage
            src={event.image}
            alt={event.imageAlt}
            className="aspect-[16/9] w-full"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-[4px] bg-white/95 text-[var(--campus-ink)] hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[var(--campus-primary)]">
            <span>{event.category}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{event.campus}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[var(--campus-body)]">{event.dateDisplay}</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[var(--campus-ink)]">
            {event.title}
          </h2>

          <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)]">
            {event.shortDescription}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[var(--campus-border)] text-[14px]">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--campus-body)]">Date & Time</dt>
              <dd className="font-medium text-[var(--campus-ink)] mt-0.5 tabular-nums">{event.dateDisplay} · {event.timeIST}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--campus-body)]">Venue</dt>
              <dd className="font-medium text-[var(--campus-ink)] mt-0.5 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[var(--campus-primary)] shrink-0" />
                {event.venue}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--campus-body)]">Hosted By</dt>
              <dd className="font-medium text-[var(--campus-ink)] mt-0.5">{event.clubName}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[var(--campus-body)]">
                {event.timing === 'upcoming' ? 'Interest' : 'Attendance'}
              </dt>
              <dd className="font-medium text-[var(--campus-ink)] mt-0.5 tabular-nums">
                {event.timing === 'upcoming'
                  ? `${(event.rsvpCount ?? 32) + (rsvped ? 1 : 0)} registered (demo count)`
                  : `${event.attendeeCount ?? 50} attendees`}
              </dd>
            </div>
          </dl>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            {event.timing === 'upcoming' && (
              <button
                type="button"
                onClick={() => setRsvped((prev) => !prev)}
                className="flex-1 inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-[4px] text-[14px] font-medium text-white cursor-pointer"
                style={{ backgroundColor: 'var(--campus-primary)' }}
              >
                {rsvped ? <Check className="w-4 h-4" /> : null}
                {rsvped ? 'Seat Saved (Prototype)' : 'RSVP for Event'}
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadICS}
              className="inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-[4px] text-[14px] font-medium border border-[var(--campus-border)] text-[var(--campus-ink)] hover:bg-[var(--campus-bg-soft)] cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4" />
              Add to Calendar (.ics)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
