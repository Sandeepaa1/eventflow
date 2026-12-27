export default function BrandLogo({ theme = 'light', size = 36 }) {
  const isDarkBg = theme === 'dark';

  return (
    <span className="ef-logo">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ef-logo-mark"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`ef-grad-${theme}`}
            x1="4"
            y1="2"
            x2="38"
            y2="38"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="52%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient
            id={`ef-shine-${theme}`}
            x1="0"
            y1="0"
            x2="0"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Squircle Brand Badge */}
        <rect width="40" height="40" rx="11" fill={`url(#ef-grad-${theme})`} />
        <rect width="40" height="40" rx="11" fill={`url(#ef-shine-${theme})`} />

        {/* Flowing "EF" Ticket Wave Emblem */}
        <path
          d="M11 13.5C11 12.12 12.12 11 13.5 11H27.5C28.88 11 30 12.12 30 13.5C30 14.88 28.88 16 27.5 16H16.5C15.67 16 15 16.67 15 17.5V17.7C15 18.19 15.4 18.59 15.89 18.59H24.2C25.58 18.59 26.7 19.71 26.7 21.09C26.7 22.47 25.58 23.59 24.2 23.59H15.89C15.4 23.59 15 23.99 15 24.48V24.5C15 25.33 15.67 26 16.5 26H27.5C28.88 26 30 27.12 30 28.5C30 29.88 28.88 31 27.5 31H13.5C12.12 31 11 29.88 11 28.5V13.5Z"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />

        {/* Flow Accent Dot (Pulse / Live Event Spark) */}
        <circle cx="29.5" cy="11.5" r="2.6" fill="#7DD3FC" />
      </svg>

      <span className={`ef-logo-text ${isDarkBg ? 'dark-bg' : ''}`}>
        Event<span className="ef-logo-accent">Flow</span>
      </span>
    </span>
  );
}
