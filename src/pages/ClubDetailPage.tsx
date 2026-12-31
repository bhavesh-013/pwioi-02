import { Link, useParams } from 'react-router-dom';
import { usePublishing } from '../context/PublishingContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ClubDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { clubs, events } = usePublishing();

  const club = clubs.find((c) => c.id === id);

  if (!club) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Clubs', to: '/clubs' }, { label: 'Not Found' }]} backTo="/clubs" backLabel="All Clubs" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Club not found.</h1>
        <Link to="/clubs" className="inline-flex items-center h-[46px] px-5 rounded-[4px] text-white text-[14px] font-medium" style={{ backgroundColor: 'var(--campus-primary)' }}>
          Explore Clubs Directory
        </Link>
      </div>
    );
  }

  const campusEvents = events.filter((e) => e.campus === club.campus).slice(0, 3);
  const siblings = clubs.filter((c) => c.campus === club.campus && c.id !== club.id).slice(0, 4);

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container space-y-6">
          <Breadcrumbs
            backTo="/clubs"
            backLabel="All Clubs"
            items={[{ label: 'Home', to: '/' }, { label: 'Clubs', to: '/clubs' }, { label: club.name }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[13px] font-medium text-[var(--campus-primary)] capitalize">
                {club.category} · {club.campus} Campus
              </p>
              <h1 className="type-page-title text-[var(--campus-ink)]">{club.name}</h1>
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                {club.shortDescription}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-white border border-[var(--campus-border)] p-5 rounded-[2px] min-w-[220px] tabular-nums">
                <div className="font-display text-4xl font-extrabold text-[var(--campus-primary)]">{club.points}</div>
                <div className="text-[13px] text-[var(--campus-body)] mt-1">All-Time Verified Points</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="type-card text-2xl text-[var(--campus-ink)]">Leadership & Scoring Breakdown</h2>
            <dl className="divide-y divide-[var(--campus-border)] border-y border-[var(--campus-border)] text-[14.5px]">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[var(--campus-body)]">Club President</dt>
                <dd className="font-semibold text-[var(--campus-ink)]">{club.presidentName} ({club.presidentCohort})</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                <dt className="text-[var(--campus-body)]">Active Members</dt>
                <dd className="font-semibold text-[var(--campus-ink)]">{club.memberCount}</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                <dt className="text-[var(--campus-body)]">Hosted Events ({club.approvedEvents} × 50)</dt>
                <dd className="font-semibold text-[var(--campus-primary)]">+{club.approvedEvents * 50} pts</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                <dt className="text-[var(--campus-body)]">Gallery Recaps ({club.verifiedGalleryRecaps} × 20)</dt>
                <dd className="font-semibold text-[var(--campus-primary)]">+{club.verifiedGalleryRecaps * 20} pts</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                <dt className="text-[var(--campus-body)]">Monthly Work Logs ({club.monthlyWorkLogs} × 30)</dt>
                <dd className="font-semibold text-[var(--campus-primary)]">+{club.monthlyWorkLogs * 30} pts</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4 tabular-nums">
                <dt className="text-[var(--campus-body)]">Attendance Milestones ({club.attendanceMilestones} × 25)</dt>
                <dd className="font-semibold text-[var(--campus-primary)]">+{club.attendanceMilestones * 25} pts</dd>
              </div>
            </dl>
            <p className="text-[13.5px] text-[var(--campus-body)]">Latest activity: {club.recentActivity}</p>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="flex items-end justify-between border-b border-[var(--campus-border)] pb-3">
                <h2 className="type-card text-2xl text-[var(--campus-ink)] capitalize">{club.campus} Events</h2>
                <Link to="/events" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">All Events →</Link>
              </div>
              <div className="divide-y divide-[var(--campus-border)]">
                {campusEvents.map((ev) => (
                  <Link key={ev.id} to={`/events/${ev.id}`} className="py-4 block group">
                    <div className="text-[12px] font-medium text-[var(--campus-primary)] tabular-nums">{ev.category} · {ev.dateDisplay}</div>
                    <div className="type-card text-[18px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)] mt-0.5">{ev.title}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="type-card text-xl text-[var(--campus-ink)] capitalize">Other Clubs in {club.campus}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siblings.map((s) => (
                  <Link
                    key={s.id}
                    to={`/clubs/${s.id}`}
                    className="p-4 border border-[var(--campus-border)] rounded-[2px] hover:border-[var(--campus-primary)] transition-colors"
                  >
                    <div className="text-[12px] text-[var(--campus-primary)]">{s.category}</div>
                    <div className="type-card text-[16px] text-[var(--campus-ink)] mt-1">{s.name.replace(/\s*\([^)]*\)$/, '')}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
