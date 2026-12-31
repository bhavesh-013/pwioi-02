import { ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { formatCohortLabel } from '../config/site';
import { STUDENT_SHOWCASE } from '../data/campusData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MonographPortrait } from '../components/MonographPortrait';

export function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const student = STUDENT_SHOWCASE.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="section-space editorial-container space-y-4">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Students', to: '/students' }, { label: 'Not Found' }]} backTo="/students" backLabel="All Students" />
        <h1 className="type-page-title text-[var(--campus-ink)]">Student profile not found.</h1>
        <p className="text-[15.5px] text-[var(--campus-body)]">This profile may have moved or is unavailable without publication consent.</p>
        <Link to="/students" className="inline-flex items-center h-[46px] px-5 rounded-[4px] text-white text-[14px] font-medium" style={{ backgroundColor: 'var(--campus-primary)' }}>
          Return to Directory
        </Link>
      </div>
    );
  }

  const cohort = formatCohortLabel(student.graduationYear);
  const related = STUDENT_SHOWCASE.filter((s) => s.id !== student.id && (s.campus === student.campus || s.school === student.school)).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="section-space bg-[var(--campus-bg-soft)] border-b border-[var(--campus-border)] campus-transition">
        <div className="editorial-container">
          <Breadcrumbs
            backTo="/students"
            backLabel="All Students"
            items={[{ label: 'Home', to: '/' }, { label: 'Students', to: '/students' }, { label: student.name }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-4">
            <div className="lg:col-span-4">
              <MonographPortrait
                initials={student.initials}
                indexLabel={student.school}
                campus={student.campus}
                subtitle="Illustrative Profile Plate"
                className="rounded-[2px] border border-[var(--campus-border)]"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <p className="text-[13px] font-medium text-[var(--campus-primary)] capitalize">
                  {student.campus} · {student.school} · {cohort ?? ''} · {student.status}
                </p>
                <h1 className="type-page-title text-[var(--campus-ink)]">{student.name}</h1>
                <p className="text-[20px] font-medium text-[var(--campus-ink)]">
                  {student.role} <span className="text-[var(--campus-body)] font-normal">at {student.organization}</span>
                </p>
              </div>

              <p className="text-[16px] leading-relaxed text-[var(--campus-body)] max-w-2xl">
                {student.headlineAchievement}
              </p>

              <div className="py-5 border-y border-[var(--campus-border)] grid grid-cols-1 sm:grid-cols-2 gap-6 text-[14px]">
                <div>
                  <div className="text-[12px] font-medium text-[var(--campus-body)]">Track & Cohort</div>
                  <div className="font-semibold text-[var(--campus-ink)] mt-1">
                    {student.school === 'SOT' ? 'School of Technology' : 'School of Management'} · {cohort}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] font-medium text-[var(--campus-body)]">Primary Category</div>
                  <div className="font-semibold text-[var(--campus-ink)] mt-1">{student.category}</div>
                </div>
                <div className="sm:col-span-2">
                  <div className="text-[12px] font-medium text-[var(--campus-body)]">Technical & Domain Skills</div>
                  <div className="font-medium text-[var(--campus-ink)] mt-1">{student.skills.join(' · ')}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                {student.links?.linkedin && (
                  <a
                    href={student.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[4px] text-[14px] font-medium text-white"
                    style={{ backgroundColor: 'var(--campus-primary)' }}
                  >
                    LinkedIn Profile
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {student.links?.github && (
                  <a
                    href={student.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-[48px] px-5 rounded-[4px] text-[14px] font-medium border border-[var(--campus-border)] text-[var(--campus-ink)] hover:border-[var(--campus-primary)]"
                  >
                    GitHub
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to={`/campuses/${student.campus}`}
                  className="inline-flex items-center h-[48px] px-5 text-[14px] font-medium text-[var(--campus-primary)] hover:underline capitalize"
                >
                  Explore {student.campus} Campus →
                </Link>
              </div>

              <p className="text-[12px] text-[var(--campus-body)] pt-2">
                Record note: Prototype illustrative profile for interface review. Real consented student records and resumes connect via the production placement API.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="editorial-container space-y-8">
          <div className="flex items-end justify-between gap-4 border-b border-[var(--campus-border)] pb-3">
            <h2 className="type-card text-2xl text-[var(--campus-ink)]">More Rockstar Students</h2>
            <Link to="/students" className="text-[13.5px] font-semibold text-[var(--campus-primary)] hover:underline">
              View All Students →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((peer, idx) => (
              <Link key={peer.id} to={`/students/${peer.id}`} className="group space-y-3">
                <MonographPortrait
                  initials={peer.initials}
                  indexLabel={`0${idx + 1}`}
                  campus={peer.campus}
                  subtitle={`${peer.school} · ${peer.cohort}`}
                  className="rounded-[2px] border border-[var(--campus-border)]"
                />
                <div>
                  <h3 className="type-card text-[19px] text-[var(--campus-ink)] group-hover:text-[var(--campus-primary)]">{peer.name}</h3>
                  <p className="text-[13.5px] text-[var(--campus-body)]">{peer.role} · {peer.organization}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
