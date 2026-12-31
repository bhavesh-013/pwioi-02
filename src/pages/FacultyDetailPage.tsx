import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MENTORS_DATA } from '../data/campusData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MonographPortrait } from '../components/MonographPortrait';

export function FacultyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const mentor = MENTORS_DATA.find((m) => m.id === id);

  if (!mentor) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Faculty', to: '/faculty' }, { label: 'Not Found' }]} backTo="/faculty" backLabel="All Mentors" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Faculty profile not found.</h1>
        <Link to="/faculty" className="inline-flex items-center h-[46px] px-5 rounded-[4px] text-white text-[14px] font-medium" style={{ backgroundColor: 'var(--campus-primary)' }}>
          Return to Faculty Directory
        </Link>
      </div>
    );
  }

  const schoolRoute = mentor.school === 'SOM' ? '/academics/som' : '/academics/sot';
  const related = MENTORS_DATA.filter((m) => m.id !== mentor.id && m.school === mentor.school).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container">
          <Breadcrumbs
            backTo="/faculty"
            backLabel="All Mentors"
            items={[{ label: 'Home', to: '/' }, { label: 'Faculty', to: '/faculty' }, { label: mentor.name }]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-4">
            <div className="lg:col-span-4">
              <MonographPortrait
                initials={mentor.initials}
                indexLabel={mentor.school}
                campus={mentor.campuses[0]}
                subtitle="Illustrative Faculty Plate"
                className="rounded-[2px] border border-[var(--campus-border)]"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2.5">
                <p className="text-[13px] font-medium text-[var(--campus-primary)]">{mentor.school}</p>
                <h1 className="type-page-title text-[var(--campus-ink)]">{mentor.name}</h1>
                <p className="text-[19px] font-medium text-[var(--campus-ink)]">{mentor.designation}</p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[var(--campus-border)] text-[14.5px]">
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Industry Background</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{mentor.companyHistory}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Qualification</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{mentor.qualification}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Mentored Subjects & Years</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1">{mentor.mentoredSubjects} · {mentor.yearsLabel}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--campus-body)]">Campuses</dt>
                  <dd className="font-semibold text-[var(--campus-ink)] mt-1 capitalize">{mentor.campuses.join(', ')}</dd>
                </div>
              </dl>

              <p className="text-[15.5px] leading-relaxed text-[var(--campus-body)] max-w-2xl">{mentor.bio}</p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href={mentor.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 h-[48px] px-6 rounded-[4px] text-[14px] font-medium text-white"
                  style={{ backgroundColor: 'var(--campus-primary)' }}
                >
                  Open LinkedIn Profile
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to={schoolRoute}
                  className="inline-flex items-center h-[48px] px-5 rounded-[4px] text-[14px] font-medium border border-[var(--campus-border)] text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                >
                  Explore Curriculum
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container space-y-6">
          <h2 className="type-card text-2xl text-[var(--campus-ink)]">Related Mentors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((m) => (
              <Link key={m.id} to={`/faculty/${m.id}`} className="p-5 border border-[var(--campus-border)] rounded-[2px] hover:border-[var(--campus-primary)] transition-colors space-y-1.5">
                <div className="text-[12px] text-[var(--campus-primary)]">{m.school}</div>
                <h3 className="type-card text-[19px] text-[var(--campus-ink)]">{m.name}</h3>
                <p className="text-[13.5px] text-[var(--campus-body)]">{m.designation}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
