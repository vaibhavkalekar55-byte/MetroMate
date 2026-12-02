interface IconProps {
  className?: string;
}

/** Clean custom SVG icon for Pune Auto-Rickshaw (no emoji) */
export function AutoRickshawIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 15V9.5C4 7.5 5.6 6 7.6 6H14.5C16.2 6 17.6 7 18.2 8.6L19.6 12.2C19.9 12.9 20 13.4 20 14.2V15.5C20 16.3 19.3 17 18.5 17H5.5C4.7 17 4 16.3 4 15.5V15Z" />
      <path d="M4 11.5H19.2" />
      <path d="M11 6V11.5" />
      <circle cx="7.5" cy="17.5" r="2" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="17.5" r="2" fill="currentColor" stroke="none" />
      <path d="M16.5 13.5H18" />
    </svg>
  );
}

/** Clean custom SVG icon for PMPML Feeder Bus */
export function BusTransitIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="13.5" rx="3" />
      <path d="M4 11H20" />
      <path d="M8 4V11" />
      <path d="M16 4V11" />
      <circle cx="7.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <path d="M6.5 17.5V19.5" />
      <path d="M17.5 17.5V19.5" />
    </svg>
  );
}

/** Clean custom SVG icon for Walking commuter */
export function WalkCommuteIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12.5" cy="4.8" r="2" />
      <path d="M10.5 9.2L12.6 8.2L14.5 11.2L17.5 12" />
      <path d="M12.5 8.5L10.8 14L8 19.5" />
      <path d="M12.2 13.5L15 15.8L16.2 19.5" />
      <path d="M9.8 10.2L7.5 12.4" />
    </svg>
  );
}

/** Clean custom SVG icon for Feeder E-Bike */
export function BikeCommuteIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="6.2" cy="16.2" r="3.2" />
      <circle cx="17.8" cy="16.2" r="3.2" />
      <path d="M6.2 16.2L10.2 10.2H15.2L17.8 16.2" />
      <path d="M10.2 10.2L12.2 16.2H6.2" />
      <path d="M14.2 7.5H16.8" />
      <path d="M8.8 8H11.5" />
    </svg>
  );
}

/** Clean custom SVG icon for Animated Metro Train */
export function MetroTrainSvg({ className = 'w-6 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1.5" y="3" width="33" height="13" rx="5.5" fill="currentColor" />
      <rect x="6" y="6" width="6.5" height="4.5" rx="1.4" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="14.5" y="6" width="6.5" height="4.5" rx="1.4" fill="#FFFFFF" fillOpacity="0.92" />
      <path d="M23 6H27.5C29.2 6 30.5 7.2 30.8 8.8L31 10.5H23V6Z" fill="#FFEDD5" />
      <rect x="4" y="12.5" width="28" height="1.8" rx="0.9" fill="#EA580C" />
      <circle cx="8.5" cy="17.2" r="1.6" fill="#1E1B4B" />
      <circle cx="27.5" cy="17.2" r="1.6" fill="#1E1B4B" />
    </svg>
  );
}
