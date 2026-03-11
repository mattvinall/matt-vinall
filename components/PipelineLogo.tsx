export function PipelineLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="#1c1917" />
      <rect x="25" y="15" width="16" height="90" rx="8" fill="url(#plGrad)" />
      <rect x="41" y="15" width="54" height="14" rx="7" fill="url(#plGrad)" />
      <rect x="41" y="33" width="42" height="14" rx="7" fill="url(#plGrad)" />
      <rect x="41" y="51" width="30" height="14" rx="7" fill="url(#plGrad)" />
      <rect x="83" y="15" width="12" height="50" rx="6" fill="url(#plGrad)" />
    </svg>
  );
}
