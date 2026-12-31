import { useState } from 'react';
import { CalendarPlus, Check, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { usePublishing } from '../context/PublishingContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { events } = usePublishing();
  const [rsvped, setRsvped] = useState(false);

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Events', to: '/events' }, { label: 'Not Found' }]} backTo="/events" backLabel="All Events" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Event not found.</h1>
        <p className="text-[15.5px] text-[var(--campus-body)]">This event may have been archived or removed.</p>
        <Link to="/events" className="inline-flex items-center h-[46px] px-5 rounded-[4px] text-white text-[14px] font-medium" style={{ backgroundColor: 'var(--campus-primary)' }}>
          Browse Events
        </Link>
      </div>
    );
  }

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

  const related = events.filter((e) => e.id !== event.id).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs
            backTo="/events"
            backLabel="All Events"
            items={[{ label: 'Home', to: '/' }, { label: 'Events', to: '/events' }, { label: event.title }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-[13px] font-medium text-[var(--campus-primary)] tabular-nums">
                {event.category} · <span className="capitalize">{event.campus}</span> · {event.timing === 'upcoming' ? 'Upcoming' : 'Past Recap'}
              </div>
              <h1 className="type-page-title text-[var(--campus-ink)]" style={{ fontSize: 'clamp(2.125rem, 4.4vw, 3.6rem)' }}>
                {event.title}
              </h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)]">{event.shortDescription}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                {event.timing === 'upcoming' && (
                  <button
                    type="button"
                    onClick={() => setRsvped((prev) => !prev)}
                    className="inline-flex items-center justify-center gap-2 h-[48px] px-6 rounded-[4px] text-[14px] font-medium text-white cursor-pointer"
                    style={{ backgroundColor: 'var(--campus-primary)' }}
                  >
                    {rsvped ? <Check className="w-4 h-4" /> : null}
                    {rsvped ? 'Seat Saved (Prototype)' : 'RSVP for Event'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleDownloadICS}
                  className="inline-flex items-center justify-center gap-2 h-[48px] px-5 rounded-[4px] text-[14px] font-medium border border-[var(--campus-border)] bg-white text-[var(--campus-ink)] hover:border-[var(--campus-primary)] cursor-pointer"
                >
                  <CalendarPlus className="w-4 h-4" />
                  Add to Calendar (.ics)
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage src={event.image} alt={event.imageAlt} className="aspect-[16/10] w-full rounded-[2px]" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <h2 className="type-card text-xl text-[var(--campus-ink)] border-b border-[var(--campus-border)] pb-2.5">
              Event Details
            </h2>
            <dl className="space-y-4 text-[14.5px]">
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Date & Time</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5 tabular-nums">{event.dateDisplay} · {event.timeIST}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Venue</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5 inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[var(--campus-primary)] shrink-0" />
                  {event.venue}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">Host Chapter</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5">{event.clubName}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[var(--campus-body)]">{event.timing === 'upcoming' ? 'Registrations' : 'Attendance'}</dt>
                <dd className="font-semibold text-[var(--campus-ink)] mt-0.5 tabular-nums">
                  {event.timing === 'upcoming'
                    ? `${(event.rsvpCount ?? 36) + (rsvped ? 1 : 0)} registered (demo count)`
                    : `${event.attendeeCount ?? 50} verified attendees`}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <h2 className="type-card text-2xl text-[var(--campus-ink)]">More Campus Events</h2>
            <div className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)]">
              {related.map((ev) => (
                <Link key={ev.id} to={`/events/${ev.id}`} className="py-5 flex gap-4 items-center group">
                  <EditorialImage src={ev.image} alt={ev.imageAlt} className="w-[110px] sm:w-[140px] aspect-[16/10] shrink-0 rounded-[2px]" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-medium text-[var(--campus-primary)] capitalize tabular-nums">
                      {ev.category} · {ev.campus} · {ev.dateDisplay}
                    </div>
                    <h3 className="type-card text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] mt-1">{ev.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
