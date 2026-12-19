export default function Logo({ size = 34, showText = true }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        style={{
          flexShrink: 0,
          borderRadius: Math.round(size * 0.28),
          boxShadow: '0 8px 22px -6px rgba(245, 183, 0, 0.45)',
        }}
      >
        <defs>
          <linearGradient id="ftLogoGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="55%" stopColor="#F5B700" />
            <stop offset="100%" stopColor="#D99500" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#ftLogoGrad)" />
        <path
          d="M19 42C13.5 36.5 13.5 27.5 19 22C24.5 16.5 34 15.5 41 19"
          stroke="#0A0F1A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M36 13.5L43.5 19.5L36.5 24.5"
          stroke="#0A0F1A"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M45 25C50 30.5 49.5 39 44 44C38.5 49 29.5 49.5 23 46"
          stroke="#0A0F1A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <rect x="23" y="25.5" width="18" height="14" rx="4" fill="#0A0F1A" />
        <rect x="26" y="28.5" width="12" height="5" rx="1.5" fill="#FFD042" />
        <circle cx="27.5" cy="36.2" r="1.4" fill="#F8FAFC" />
        <circle cx="36.5" cy="36.2" r="1.4" fill="#F8FAFC" />
      </svg>
      {showText && (
        <span
          className="display-font"
          style={{
            fontSize: size >= 30 ? 19 : 17,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: '#f8fafc',
          }}
        >
          Fare<span style={{ color: '#f5b700' }}>Turn</span>
        </span>
      )}
    </span>
  );
}
