import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SHORT_BRAND, VALID_CAMPUSES } from '../config/site';
import { useCampus } from '../context/CampusContext';
import { CampusId } from '../types';

const PRIMARY_NAV: Array<{ label: string; path: string; matchPrefix?: string[] }> = [
  { label: 'Home', path: '/' },
  { label: 'Campuses', path: '/campuses', matchPrefix: ['/campuses'] },
  { label: 'Students', path: '/students', matchPrefix: ['/students', '/main-characters'] },
  { label: 'Events', path: '/events', matchPrefix: ['/events'] },
  { label: 'Academics', path: '/academics', matchPrefix: ['/academics'] },
  { label: 'Clubs', path: '/clubs', matchPrefix: ['/clubs'] },
  { label: 'Showcase', path: '/showcase', matchPrefix: ['/showcase'] },
  { label: 'Faculty', path: '/faculty', matchPrefix: ['/faculty'] },
];

const CAMPUS_TAB_LABELS: Record<CampusId, string> = {
  all: 'All Campuses',
  bengaluru: 'Bengaluru',
  noida: 'Noida',
  pune: 'Pune',
  lucknow: 'Lucknow',
};

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { activeCampus, setActiveCampus } = useCampus();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isRouteActive = (item: (typeof PRIMARY_NAV)[number]) => {
    if (item.path === '/') return location.pathname === '/';
    return (item.matchPrefix ?? [item.path]).some(
      (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
    );
  };

  const handleCampusSelect = (campusId: CampusId) => {
    setActiveCampus(campusId);
    // If currently on an individual campus detail route, smoothly navigate to the chosen campus detail
    if (location.pathname.startsWith('/campuses/') && campusId !== 'all') {
      navigate(`/campuses/${campusId}`);
    } else if (location.pathname.startsWith('/campuses/') && campusId === 'all') {
      navigate('/campuses');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[var(--campus-border)] campus-transition">
      {/* Primary Navigation Row */}
      <div className="editorial-container flex items-center justify-between gap-4 lg:gap-6 h-[60px] lg:h-[74px]">
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2"
          aria-label="PWIOI Home"
        >
          <span
            className="w-7 h-7 rounded-[3px] flex items-center justify-center font-display text-xs font-extrabold tracking-tight text-white campus-transition"
            style={{ backgroundColor: 'var(--campus-primary)' }}
          >
            PW
          </span>
          <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-[var(--campus-ink)]">
            {SHORT_BRAND}
          </span>
        </Link>

        {/* Desktop Primary Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {PRIMARY_NAV.map((item) => {
            const active = isRouteActive(item);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-[14px] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'font-semibold text-[var(--campus-ink)]'
                    : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] campus-transition"
                    style={{ backgroundColor: 'var(--campus-primary)' }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Primary Utility CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/login"
            className={`hidden sm:inline-flex items-center justify-center h-[40px] lg:h-[42px] px-4 lg:px-5 rounded-[4px] text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 border ${
              location.pathname === '/login'
                ? 'bg-[var(--campus-primary)] border-[var(--campus-primary)] text-white'
                : 'border-[var(--campus-primary)] text-[var(--campus-primary)] hover:bg-[var(--campus-primary)] hover:text-white'
            }`}
          >
            Student Login
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] text-[var(--campus-ink)] hover:bg-[var(--campus-bg-soft)] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Secondary Campus Switcher Bar */}
      <div className="border-t border-[var(--campus-border)] bg-[var(--campus-bg-soft)] campus-transition">
        <div className="editorial-container flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter active campus across PWIOI"
            className="flex items-center gap-5 sm:gap-7 h-[44px] lg:h-[46px] overflow-x-auto no-scrollbar"
          >
            {VALID_CAMPUSES.map((campusId) => {
              const selected = activeCampus === campusId;
              return (
                <button
                  key={campusId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCampusSelect(campusId)}
                  className={`relative h-full inline-flex items-center text-[13px] sm:text-[13.5px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 px-0.5 ${
                    selected
                      ? 'font-semibold text-[var(--campus-primary)]'
                      : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                  }`}
                >
                  {CAMPUS_TAB_LABELS[campusId]}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-transform duration-200 origin-left ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    style={{ backgroundColor: 'var(--campus-primary)' }}
                  />
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-5 text-[13px] shrink-0">
            <Link
              to="/gallery"
              className={`whitespace-nowrap transition-colors ${
                location.pathname === '/gallery'
                  ? 'font-semibold text-[var(--campus-primary)]'
                  : 'text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
              }`}
            >
              Gallery
            </Link>
            <Link
              to="/feedback"
              className={`whitespace-nowrap transition-colors ${
                location.pathname === '/feedback'
                  ? 'font-semibold text-[var(--campus-primary)]'
                  : 'text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
              }`}
            >
              Parent Feedback
            </Link>
          </div>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--campus-border)] bg-white max-h-[75vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="editorial-container py-4 flex flex-col">
            {PRIMARY_NAV.map((item) => {
              const active = isRouteActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[46px] px-1 border-b border-[var(--campus-border)] text-[15px] ${
                    active ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs font-normal text-[var(--campus-body)]">Current</span>}
                </Link>
              );
            })}
            <Link
              to="/gallery"
              className="flex items-center min-h-[46px] px-1 border-b border-[var(--campus-border)] text-[15px] font-medium text-[var(--campus-ink)]"
            >
              Gallery
            </Link>
            <Link
              to="/campus-life"
              className="flex items-center min-h-[46px] px-1 border-b border-[var(--campus-border)] text-[15px] font-medium text-[var(--campus-ink)]"
            >
              Campus Life
            </Link>
            <Link
              to="/feedback"
              className="flex items-center min-h-[46px] px-1 border-b border-[var(--campus-border)] text-[15px] font-medium text-[var(--campus-ink)]"
            >
              Parent Feedback
            </Link>
            <Link
              to="/login"
              className="mt-4 w-full h-[48px] inline-flex items-center justify-center rounded-[4px] font-medium text-[15px] text-white"
              style={{ backgroundColor: 'var(--campus-primary)' }}
            >
              Student Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
