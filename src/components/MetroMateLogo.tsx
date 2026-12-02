interface MetroMateLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  inverted?: boolean;
}

const ICON_SIZES: Record<'sm' | 'md' | 'lg', number> = {
  sm: 32,
  md: 42,
  lg: 54,
};

const TEXT_SIZES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-3xl',
};

export function MetroMateLogo({
  size = 'sm',
  showWordmark = true,
  inverted = false,
}: MetroMateLogoProps) {
  const px = ICON_SIZES[size];

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={px}
        height={px}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Deep Pune Metro Purple squircle badge */}
        <rect
          width="48"
          height="48"
          rx="13"
          fill={inverted ? '#FFFFFF' : '#4C1D95'}
        />
        {/* Bold Orange upper accent arch */}
        <path
          d="M11 16C11 12.6863 13.6863 10 17 10H31C34.3137 10 37 12.6863 37 16V27C37 30.3137 34.3137 33 31 33H17C13.6863 33 11 30.3137 11 27V16Z"
          fill={inverted ? '#4C1D95' : '#FFFFFF'}
        />
        {/* Metro windshield in energetic Orange */}
        <rect
          x="14.5"
          y="13.5"
          width="19"
          height="9.5"
          rx="3"
          fill="#EA580C"
        />
        {/* Stylized 'M' front grill / speed chevron */}
        <path
          d="M16 20.5L19.5 16L24 20L28.5 16L32 20.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Twin headlights */}
        <circle cx="17.5" cy="27.5" r="2.1" fill={inverted ? '#FDBA74' : '#EA580C'} />
        <circle cx="30.5" cy="27.5" r="2.1" fill={inverted ? '#FDBA74' : '#EA580C'} />
        {/* Center route dot (Aqua line nod) */}
        <circle cx="24" cy="27.5" r="1.6" fill="#0891B2" />
        {/* Twin diverging rail tracks underneath */}
        <path
          d="M17.5 34.5L13 40.5"
          stroke={inverted ? '#EA580C' : '#F97316'}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M30.5 34.5L35 40.5"
          stroke={inverted ? '#EA580C' : '#F97316'}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M16 38H32"
          stroke={inverted ? '#4C1D95' : '#C4B5FD'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight ${TEXT_SIZES[size]} ${
            inverted ? 'text-white' : 'text-[#4C1D95]'
          }`}
        >
          Metro<span className={inverted ? 'text-[#FDBA74]' : 'text-[#EA580C]'}>Mate</span>
        </span>
      )}
    </span>
  );
}
