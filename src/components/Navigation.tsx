import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SHORT_BRAND, VALID_CAMPUSES } from '../config/site';
import { useCampus } from '../context/CampusContext';
import { CampusId } from '../types';

interface NavItem {
  label: string;
  path: string;
  matchPrefix?: string[];
}

const PRIMARY_LINKS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Campuses', path: '/campuses', matchPrefix: ['/campuses'] },
  { label: 'Students', path: '/students', matchPrefix: ['/students', '/main-characters'] },
  { label: 'Academics', path: '/academics', matchPrefix: ['/academics'] },
  { label: 'Events', path: '/events', matchPrefix: ['/events'] },
];

const MORE_LINKS: NavItem[] = [
  { label: 'Clubs', path: '/clubs', matchPrefix: ['/clubs'] },
  { label: 'Faculty', path: '/faculty', matchPrefix: ['/faculty'] },
  { label: 'Internships & Startups', path: '/showcase', matchPrefix: ['/showcase'] },
];

const SECONDARY_RIGHT_LINKS: NavItem[] = [
  { label: 'Gallery', path: '/gallery', matchPrefix: ['/gallery'] },
  { label: 'Parent Feedback', path: '/feedback', matchPrefix: ['/feedback'] },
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
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isRouteActive = (item: NavItem) => {
    if (item.path === '/') return location.pathname === '/';
    return (item.matchPrefix ?? [item.path]).some(
      (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
    );
  };

  const isMoreActive = MORE_LINKS.some((item) => isRouteActive(item));

  const handleCampusSelect = (campusId: CampusId) => {
    setActiveCampus(campusId);
    if (location.pathname.startsWith('/campuses/') && campusId !== 'all') {
      navigate(`/campuses/${campusId}`);
    } else if (location.pathname.startsWith('/campuses/') && campusId === 'all') {
      navigate('/campuses');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[var(--campus-border)] font-sans campus-transition">
      {/* Primary Header */}
      <div className="editorial-container flex items-center justify-between md:grid md:grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] md:gap-4 lg:gap-8 h-[56px] md:h-[62px] lg:h-[68px]">
        {/* Left: PWIOI Brand Logo */}
        <div className="flex items-center justify-start shrink-0">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2"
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
        </div>

        {/* Centre: Primary Navigation (Compact at 768–1023px, Full at >=1024px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-center md:gap-4 lg:gap-6 xl:gap-7 min-w-0"
        >
          {PRIMARY_LINKS.map((item) => {
            const active = isRouteActive(item);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 md:text-[13px] lg:text-[14px] whitespace-nowrap shrink-0 transition-colors duration-200 font-sans ${
                  active
                    ? 'font-semibold text-[var(--campus-ink)]'
                    : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={{ backgroundColor: 'var(--campus-primary)' }}
                />
              </Link>
            );
          })}

          {/* More Dropdown */}
          <div ref={moreRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`relative inline-flex items-center gap-1 py-2 md:text-[13px] lg:text-[14px] whitespace-nowrap cursor-pointer transition-colors duration-200 font-sans ${
                isMoreActive || moreOpen
                  ? 'font-semibold text-[var(--campus-ink)]'
                  : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-transform duration-200 origin-left ${
                  isMoreActive ? 'scale-x-100' : 'scale-x-0'
                }`}
                style={{ backgroundColor: 'var(--campus-primary)' }}
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                aria-label="More campus sections"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 bg-white border border-[var(--campus-border)] rounded-[4px] py-1.5 shadow-sm z-50"
              >
                {MORE_LINKS.map((item) => {
                  const active = isRouteActive(item);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      role="menuitem"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMoreOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-[13.5px] font-sans transition-colors ${
                        active
                          ? 'bg-[var(--campus-bg-soft)] font-semibold text-[var(--campus-primary)]'
                          : 'font-medium text-[var(--campus-ink)] hover:bg-[var(--campus-bg-soft)] hover:text-[var(--campus-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: 'var(--campus-primary)' }}
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Student Login Button (>=768px) & Mobile Hamburger (<768px) */}
        <div className="flex items-center justify-end gap-2 shrink-0">
          <Link
            to="/login"
            className={`hidden md:inline-flex items-center justify-center md:h-[36px] lg:h-[40px] md:px-3.5 lg:px-5 rounded-[4px] md:text-[13px] lg:text-[13.5px] font-medium font-sans whitespace-nowrap shrink-0 transition-colors duration-200 border ${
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
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] text-[var(--campus-ink)] hover:bg-[var(--campus-bg-soft)] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Secondary Header */}
      <div className="border-t border-[var(--campus-border)] bg-[var(--campus-bg-soft)] campus-transition">
        <div className="editorial-container flex items-center justify-between gap-4">
          {/* Left: Campus Switcher (Horizontally scrollable below 768px) */}
          <div
            role="tablist"
            aria-label="Filter active campus across PWIOI"
            className="flex items-center gap-5 sm:gap-6 lg:gap-7 h-[38px] md:h-[40px] lg:h-[42px] overflow-x-auto no-scrollbar min-w-0"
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
                  className={`relative h-full inline-flex items-center text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 px-0.5 font-sans ${
                    selected
                      ? 'font-semibold text-[var(--campus-primary)]'
                      : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                  }`}
                >
                  {CAMPUS_TAB_LABELS[campusId]}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-transform duration-200 origin-left ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    style={{ backgroundColor: 'var(--campus-primary)' }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Gallery & Parent Feedback (>=768px) */}
          <div className="hidden md:flex items-center gap-5 lg:gap-6 text-[13px] font-sans shrink-0 pl-4 border-l border-[var(--campus-border)]">
            {SECONDARY_RIGHT_LINKS.map((item) => {
              const active = isRouteActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative h-[40px] lg:h-[42px] inline-flex items-center whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'font-semibold text-[var(--campus-primary)]'
                      : 'font-medium text-[var(--campus-body)] hover:text-[var(--campus-ink)]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    style={{ backgroundColor: 'var(--campus-primary)' }}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer (<768px) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--campus-border)] bg-white max-h-[78vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="editorial-container py-4 flex flex-col font-sans">
            {PRIMARY_LINKS.map((item) => {
              const active = isRouteActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[46px] px-1 border-b border-[var(--campus-border)] text-[15px] transition-colors ${
                    active ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-0.5 w-5 rounded-full"
                      style={{ backgroundColor: 'var(--campus-primary)' }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            <div className="pt-3 pb-1 px-1 text-[12px] font-semibold text-[var(--campus-body)]">
              More
            </div>
            {MORE_LINKS.map((item) => {
              const active = isRouteActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[44px] px-3 border-b border-[var(--campus-border)] text-[14.5px] transition-colors ${
                    active ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-0.5 w-5 rounded-full"
                      style={{ backgroundColor: 'var(--campus-primary)' }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            {SECONDARY_RIGHT_LINKS.map((item) => {
              const active = isRouteActive(item);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[46px] px-1 border-b border-[var(--campus-border)] text-[15px] transition-colors ${
                    active ? 'font-semibold text-[var(--campus-primary)]' : 'font-medium text-[var(--campus-ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-0.5 w-5 rounded-full"
                      style={{ backgroundColor: 'var(--campus-primary)' }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            <Link
              to="/login"
              className="mt-4 w-full h-[46px] inline-flex items-center justify-center rounded-[4px] font-medium text-[15px] text-white transition-opacity hover:opacity-95"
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
