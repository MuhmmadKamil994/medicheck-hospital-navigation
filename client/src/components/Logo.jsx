/**
 * MediCheck pulse logo — inline SVG, never an emoji.
 * Medical teal gradient tile with a white ECG line.
 * `light` renders the footer variant.
 */
export default function Logo({ size = 34, light = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <defs>
        <linearGradient id="mc-logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light ? '#14A3A1' : '#0E7C7B'} />
          <stop offset="100%" stopColor="#0B4F6C" />
        </linearGradient>
      </defs>
      <rect width="34" height="34" rx="10" fill="url(#mc-logo-grad)" />
      <path
        d="M6 17h5.5l2.5-7.5 4.5 15 2.5-7.5H28"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
