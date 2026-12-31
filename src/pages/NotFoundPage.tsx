import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="section-space editorial-container max-w-2xl space-y-6">
      <p className="text-[13px] font-medium text-[var(--campus-primary)]">404 · Page Not Found</p>
      <h1 className="type-page-title text-[var(--campus-ink)]">This page doesn't exist.</h1>
      <p className="text-[16px] leading-relaxed text-[var(--campus-body)]">
        The link may be outdated or removed. Explore one of PWIOI's active sections below.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center h-[48px] px-6 rounded-[4px] text-[14px] font-medium text-white"
          style={{ backgroundColor: 'var(--campus-primary)' }}
        >
          Back to Home
        </Link>
        <Link
          to="/campuses"
          className="inline-flex items-center h-[48px] px-5 rounded-[4px] border border-[var(--campus-border)] text-[14px] font-medium text-[var(--campus-ink)]"
        >
          Explore Campuses
        </Link>
      </div>
    </div>
  );
}
