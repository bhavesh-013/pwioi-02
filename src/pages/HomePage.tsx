import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import { PRD_BASELINES } from '../data/campusData';
import { CAMPUS_MEDIA } from '../data/media';
import { GalleryItem, StudentShowcaseItem } from '../types';
import { EditorialImage } from '../components/EditorialImage';
import { HomeAcademicSection, HomeShowcaseSection } from '../components/home/HomeShowcaseAndAcademic';
import {
  HomeClubsSection,
  HomeEventsSection,
  HomeGallerySection,
  HomeMentorsSection,
} from '../components/home/HomeEditorialSections';
import { HomeFeedbackSection } from '../components/home/HomeFeedbackSection';

interface HomePageProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
  onOpenReport: (records: StudentShowcaseItem[]) => void;
}

export function HomePage({ onOpenLightbox, onOpenReport }: HomePageProps) {
  const { activeCampus, activeCampusInfo, campuses, setActiveCampus } = useCampus();

  const heroImage = activeCampusInfo ? activeCampusInfo.image : CAMPUS_MEDIA.heroCollaboration;
  const heroCaption = activeCampusInfo
    ? `${activeCampusInfo.cityState} · Illustrative campus mood photography`
    : 'Bengaluru · Noida · Pune · Lucknow · Illustrative campus photography';

  const stats = activeCampusInfo
    ? [
        { value: '1', label: 'Selected Campus' },
        { value: String(activeCampusInfo.studentCount), label: 'Students (SOT + SOM)' },
        { value: String(activeCampusInfo.clubCount), label: 'Active Student Clubs' },
        { value: String(activeCampusInfo.mentorCount), label: 'Campus-Linked Mentors' },
      ]
    : [
        { value: String(PRD_BASELINES.campuses), label: 'Active Campuses' },
        { value: String(PRD_BASELINES.students), label: 'Students (SOT + SOM)' },
        { value: String(PRD_BASELINES.clubs), label: 'Student-Led Clubs' },
        { value: String(PRD_BASELINES.mentors), label: 'Industry Mentors' },
      ];

  const campusGridStyles = [
    { aspect: 'aspect-[4/3]', offset: 'md:mt-0' },
    { aspect: 'aspect-[5/4]', offset: 'md:mt-14' },
    { aspect: 'aspect-[5/4]', offset: 'md:mt-2' },
    { aspect: 'aspect-[4/3]', offset: 'md:mt-16' },
  ];

  return (
    <div>
      {/* 01. Full-Bleed Photographic Hero */}
      <section className="relative w-full h-[76vh] min-h-[540px] max-h-[820px] overflow-hidden bg-[#172333]">
        <img
          src={heroImage}
          alt={
            activeCampusInfo
              ? activeCampusInfo.imageAlt
              : 'Illustrative documentary photograph of Indian university students collaborating around laptops and notebooks in a sunlit atrium studio.'
          }
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-500"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(92deg, rgba(16, 24, 38, 0.88) 0%, rgba(16, 24, 38, 0.68) 44%, rgba(16, 24, 38, 0.18) 82%, rgba(16, 24, 38, 0.25) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 24, 38, 0.35) 0%, rgba(16, 24, 38, 0.82) 100%)',
          }}
        />

        <div className="relative z-10 h-full editorial-container flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[13.5px] font-medium tracking-[0.02em] text-white/85">
                {activeCampusInfo ? `${activeCampusInfo.name} Campus · ${activeCampusInfo.regionLabel}` : 'Four campuses. One community.'}
              </p>
              <h1 className="type-hero text-white">
                Learn. Build.
                <br />
                Stand out.
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-white/85 max-w-lg">
                {activeCampusInfo
                  ? activeCampusInfo.summary
                  : 'Discover opportunities, build meaningful experiences and become part of a community that grows together across PWIOI.'}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/campuses"
                  className="inline-flex items-center justify-center gap-2 h-[50px] px-6 rounded-[4px] bg-white text-[#172333] text-[14.5px] font-semibold hover:bg-[#F4F6FA] transition-colors"
                >
                  Explore Campuses
                </Link>
                <Link
                  to="/academics"
                  className="inline-flex items-center justify-center gap-2 h-[50px] px-6 rounded-[4px] border border-white/60 text-white text-[14.5px] font-medium hover:bg-white/10 transition-colors"
                >
                  View Curriculum
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 hidden lg:flex justify-end">
              <p className="text-[12px] text-white/75 tracking-wide text-right">{heroCaption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Statistics Strip */}
      <section aria-label="Key institutional figures" className="bg-white border-b border-[var(--campus-border)]">
        <div className="editorial-container py-8 md:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`px-0 lg:px-8 first:lg:pl-0 last:lg:pr-0 ${
                  idx > 0 ? 'lg:border-l lg:border-[var(--campus-border)]' : ''
                } ${idx % 2 === 1 ? 'border-l border-[var(--campus-border)] pl-5 sm:pl-8 lg:pl-8' : 'pr-4'}`}
              >
                <div
                  className="font-display font-extrabold tracking-[-0.03em] leading-none text-[var(--campus-ink)] tabular-nums"
                  style={{ fontSize: 'clamp(2.125rem, 3.8vw, 3.25rem)' }}
                >
                  {stat.value}
                </div>
                <p className="mt-2 text-[13px] font-medium text-[var(--campus-body)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Campus Exploration */}
      <section aria-labelledby="campuses-heading" className="section-space bg-white">
        <div className="editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
            <div className="md:col-span-6 space-y-3">
              <p className="text-[13px] font-medium text-[var(--campus-primary)]">Four cities · One standard</p>
              <h2 id="campuses-heading" className="type-section text-[var(--campus-ink)]">
                Four campuses.
                <br />
                One community.
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 space-y-3">
              <p className="text-[16px] leading-relaxed text-[var(--campus-body)]">
                Select any campus below to open its dedicated experience, theme palette, clubs, mentors, and event schedule.
              </p>
              <Link
                to="/campuses"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--campus-primary)] hover:underline"
              >
                View All Campuses
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-12 md:gap-y-6 items-start">
            {campuses.map((campus, idx) => {
              const isSelected = activeCampus === campus.id;
              return (
                <article key={campus.id} className={`${campusGridStyles[idx].offset} group`}>
                  <Link
                    to={`/campuses/${campus.id}`}
                    onClick={() => setActiveCampus(campus.id)}
                    className="block focus-visible:outline-2"
                  >
                    <EditorialImage
                      src={campus.image}
                      alt={campus.imageAlt}
                      className={`${campusGridStyles[idx].aspect} w-full rounded-[2px]`}
                      imgClassName="group-hover:scale-[1.03]"
                    />
                    <div
                      className="mt-4 pt-3 border-t flex items-start justify-between gap-4"
                      style={{ borderColor: isSelected ? campus.primaryColor : 'var(--campus-border)' }}
                    >
                      <div className="space-y-1">
                        <h3 className="type-card text-[24px] sm:text-[26px] text-[var(--campus-ink)] flex items-center gap-2.5">
                          <span>{campus.name}</span>
                          {isSelected && (
                            <span className="text-[12px] font-semibold" style={{ color: campus.primaryColor }}>
                              Active
                            </span>
                          )}
                        </h3>
                        <p className="text-[13.5px] text-[var(--campus-body)]">
                          {campus.cityState} · {campus.clubCount} clubs · {campus.studentCount} students
                        </p>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 pt-1.5 transition-transform group-hover:translate-x-1"
                        style={{ color: campus.primaryColor }}
                      >
                        Explore
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="mt-10 text-[12px] text-[var(--campus-body)]">
            Photography note: City campus visuals are illustrative documentary mood photographs representing each campus environment.
          </p>
        </div>
      </section>

      {/* 03. Internship and Startup Showcase */}
      <HomeShowcaseSection onOpenReport={onOpenReport} />

      {/* 04. Events and Clubs */}
      <HomeEventsSection />
      <HomeClubsSection />

      {/* 05. Academics */}
      <HomeAcademicSection />

      {/* 06. Faculty and Mentors */}
      <HomeMentorsSection />

      {/* 07. Campus Gallery */}
      <HomeGallerySection onOpenLightbox={onOpenLightbox} />

      {/* 08. Parent Feedback */}
      <HomeFeedbackSection />
    </div>
  );
}
