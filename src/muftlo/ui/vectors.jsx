/* Decorative brand vectors (navy / orange / cream) shared by Careers and Products. */
const NAVY = "var(--color-brand-navy)";
const ORANGE = "var(--color-brand-orange)";
const CREAM = "var(--color-brand-cream)";

export function OrbitVector({ className = "" }) {
  return (
    <svg viewBox="0 0 420 420" className={className} aria-hidden="true" fill="none">
      <circle cx="210" cy="210" r="196" stroke={NAVY} strokeOpacity=".14" strokeDasharray="2 8" />
      <circle cx="210" cy="210" r="150" stroke={NAVY} strokeOpacity=".22" />
      <circle cx="210" cy="210" r="100" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="6 6" className="vector-spin" />
      <circle cx="210" cy="210" r="58" fill={NAVY} />
      <path d="M190 210h40M210 190v40" stroke={ORANGE} strokeWidth="6" strokeLinecap="round" />
      <g className="vector-spin-slow">
        <circle cx="360" cy="210" r="18" fill={ORANGE} />
        <rect x="46" y="150" width="34" height="34" rx="9" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
        <path d="M56 167l6 6 10-12" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="210" cy="60" r="10" fill={NAVY} />
        <circle cx="140" cy="348" r="14" fill={CREAM} stroke={ORANGE} strokeWidth="3" />
      </g>
      <path d="M300 92c28 10 40 30 44 52" stroke={NAVY} strokeWidth="2" strokeLinecap="round" markerEnd="url(#arrowhead)" />
      <defs><marker id="arrowhead" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0l10 5-10 5z" fill={NAVY} /></marker></defs>
    </svg>
  );
}

export function GridVector({ className = "" }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs><pattern id="dotgrid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="currentColor" /></pattern></defs>
      <rect width="200" height="200" fill="url(#dotgrid)" />
    </svg>
  );
}

export function SquiggleVector({ className = "" }) {
  return (
    <svg viewBox="0 0 220 40" className={className} aria-hidden="true" fill="none">
      <path d="M4 22c18-18 36 18 54 0s36 18 54 0 36 18 54 0 36 18 50 0" stroke={ORANGE} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const perkPaths = {
  growth: <><path d="M10 38l12-12 8 8 16-18" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M36 16h10v10" stroke={ORANGE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  people: <><circle cx="19" cy="20" r="7" fill={NAVY} /><circle cx="35" cy="22" r="6" fill={ORANGE} /><path d="M7 42c1-8 6-12 12-12s11 4 12 12M28 42c1-6 4-9 8-9s7 3 8 9" stroke={NAVY} strokeWidth="3" strokeLinecap="round" /></>,
  idea: <><path d="M28 8a13 13 0 0 0-8 23v5h16v-5a13 13 0 0 0-8-23z" fill={ORANGE} /><path d="M21 42h14" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" /><path d="M28 18v10" stroke={NAVY} strokeWidth="3" strokeLinecap="round" /></>,
  flex: <><circle cx="28" cy="27" r="17" stroke={NAVY} strokeWidth="3.5" fill="none" /><path d="M28 17v10l7 5" stroke={ORANGE} strokeWidth="3.5" strokeLinecap="round" /></>,
  laptop: <><rect x="11" y="12" width="34" height="23" rx="3" stroke={NAVY} strokeWidth="3.5" fill="none" /><path d="M6 42h44" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" /><path d="M21 21l-4 3 4 3M35 21l4 3-4 3" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
  star: <path d="M28 8l5.6 12 13 1.4-9.7 8.8 2.8 12.8L28 36.5 16.3 43l2.8-12.8L9.4 21.4l13-1.4z" fill={ORANGE} stroke={NAVY} strokeWidth="2.5" strokeLinejoin="round" />,
};

export function PerkIcon({ kind, className = "size-14" }) {
  return <svg viewBox="0 0 56 50" className={className} aria-hidden="true" fill="none">{perkPaths[kind] ?? perkPaths.star}</svg>;
}
export const perkKinds = Object.keys(perkPaths);
