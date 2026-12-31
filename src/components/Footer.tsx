import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, COPYRIGHT_YEAR, INSTITUTION_NAME, SHORT_BRAND } from '../config/site';
import { useCampus } from '../context/CampusContext';

export function Footer() {
  const { campuses, setActiveCampus } = useCampus();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Rockstar Students', to: '/students' },
    { label: 'Showcase', to: '/showcase' },
    { label: 'Academics', to: '/academics' },
    { label: 'Events', to: '/events' },
    { label: 'Clubs & Leaderboard', to: '/clubs' },
    { label: 'Faculty & Mentors', to: '/faculty' },
  ];

  const resourceLinks = [
    { label: 'Campus Gallery', to: '/gallery' },
    { label: 'Campus Life', to: '/campus-life' },
    { label: 'Parent Feedback', to: '/feedback' },
    { label: 'Student Login', to: '/login' },
    { label: 'School of Technology', to: '/academics/sot' },
    { label: 'School of Management', to: '/academics/som' },
  ];

  return (
    <footer className="bg-[#192D50] text-[#F4F6FA] border-t border-white/10">
      <div className="editorial-container py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[3px] bg-white text-[#192D50] flex items-center justify-center font-display text-xs font-extrabold tracking-tight">
                PW
              </span>
              <span className="font-display text-xl font-extrabold tracking-[-0.03em] text-white">
                {SHORT_BRAND}
              </span>
            </Link>
            <p className="text-[14.5px] leading-relaxed text-[#B8C7E0] max-w-sm">
              {INSTITUTION_NAME} — a multi-page digital campus platform uniting Bengaluru, Noida, Pune, and Lucknow across the School of Technology and School of Management.
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-[14px] text-white hover:text-[#8BAAF5] transition-colors"
              >
                {CONTACT_EMAIL}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#8BAAF5]">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-[#DCE6F7] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#8BAAF5]">
              Campuses
            </h3>
            <ul className="space-y-2.5">
              {campuses.map((campus) => (
                <li key={campus.id}>
                  <Link
                    to={`/campuses/${campus.id}`}
                    onClick={() => setActiveCampus(campus.id)}
                    className="text-[14px] text-[#DCE6F7] hover:text-white transition-colors"
                  >
                    {campus.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#8BAAF5]">
              Platform & Resources
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-[#DCE6F7] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-[12.5px] leading-relaxed text-[#9BB0D0] pt-2 border-t border-white/10">
              Prototype Note: Institutional counts match the PRD baseline. Individual profile cards, feedback submissions, and generated documentary scenes are clearly marked illustrative data until connected to verified live APIs.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#9BB0D0]">
          <p>© {COPYRIGHT_YEAR} {INSTITUTION_NAME}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/academics/sot" className="hover:text-white transition-colors">
              School of Technology
            </Link>
            <Link to="/academics/som" className="hover:text-white transition-colors">
              School of Management
            </Link>
            <Link to="/feedback" className="hover:text-white transition-colors">
              Parent Feedback
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
