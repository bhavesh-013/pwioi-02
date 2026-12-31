import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { usePublishing } from '../context/PublishingContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { CAMPUS_MEDIA } from '../data/media';

const HOLIDAY_CALENDAR_2026 = [
  { date: '26 Jan 2026', label: 'Republic Day — Campus Holiday' },
  { date: '04 Mar 2026', label: 'Holi — Spring Break' },
  { date: '15 Aug 2026', label: 'Independence Day — Campus Assembly' },
  { date: '02 Oct 2026', label: 'Gandhi Jayanti — Holiday' },
  { date: '08 Nov 2026', label: 'Diwali — Autumn Recess' },
];

export function CampusLifePage() {
  const { activeCampus, activeCampusInfo } = useCampus();
  const { events, gallery } = usePublishing();

  const cityEvents = events.filter((e) => activeCampus === 'all' || e.campus === activeCampus).slice(0, 4);
  const featuredPhoto = gallery.find((g) => activeCampus === 'all' || g.campus === activeCampus)?.image ?? CAMPUS_MEDIA.heroCollaboration;

  return (
    <div className="bg-white">
      <section className="section-space border-b border-[var(--campus-border)] bg-[var(--campus-bg-soft)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Campus Life' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[13px] font-medium text-[var(--campus-primary)]">
                Campus Life · {activeCampusInfo ? activeCampusInfo.name : 'All 4 Cities'}
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">
                Life outside
                <br />
                the syllabus.
              </h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-lg">
                Weekly demo nights, morning photography walks, debate circles, and peer study groups — automatically refreshed whenever club events pass review.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/clubs"
                  className="inline-flex items-center gap-2 h-[48px] px-6 rounded-[4px] text-[14px] font-medium text-white"
                  style={{ backgroundColor: 'var(--campus-primary)' }}
                >
                  Explore Clubs
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center justify-center h-[48px] px-6 rounded-[4px] border border-[var(--campus-border)] bg-white text-[14px] font-medium text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                >
                  View Gallery
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <EditorialImage src={featuredPhoto} alt="Illustrative campus life photograph representing student collaboration." className="aspect-[4/3] w-full rounded-[2px]" priority />
              <p className="mt-2.5 text-[12px] text-[var(--campus-body)]">
                Illustrative campus mood photography · {activeCampusInfo ? activeCampusInfo.cityState : 'Cross-Campus Archive'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="type-card text-2xl sm:text-3xl text-[var(--campus-ink)]">Recent & Upcoming Highlights</h2>
            <div className="divide-y divide-[var(--campus-border)] border-t border-b border-[var(--campus-border)]">
              {cityEvents.map((ev) => (
                <article key={ev.id} className="py-5 space-y-1.5">
                  <div className="text-[12px] font-medium text-[var(--campus-primary)] tabular-nums">
                    {ev.category} · <span className="capitalize">{ev.campus}</span> · {ev.dateDisplay}
                  </div>
                  <Link to={`/events/${ev.id}`}>
                    <h3 className="type-card text-xl text-[var(--campus-ink)] hover:text-[var(--campus-primary)] transition-colors">{ev.title}</h3>
                  </Link>
                  <p className="text-[14px] leading-relaxed text-[var(--campus-body)]">{ev.shortDescription}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="border-b border-[var(--campus-border)] pb-3">
              <p className="text-[12px] font-medium text-[var(--campus-primary)]">Academic Year 2026</p>
              <h2 className="type-card text-2xl text-[var(--campus-ink)] mt-1">Holiday Calendar</h2>
            </div>
            <ul className="divide-y divide-[var(--campus-border)] text-[14px]">
              {HOLIDAY_CALENDAR_2026.map((h) => (
                <li key={h.date} className="py-3 flex items-baseline justify-between gap-4">
                  <span className="text-[var(--campus-ink)] font-medium">{h.label}</span>
                  <span className="text-[12.5px] text-[var(--campus-body)] tabular-nums shrink-0">{h.date}</span>
                </li>
              ))}
            </ul>
            <p className="text-[12px] text-[var(--campus-body)] pt-2">
              Updated for 2026. Internal attendance links have been removed from public pages.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
