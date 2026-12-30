interface BccbLogoProps {
  className?: string;
}

export function BccbLogo({ className = '' }: BccbLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <div className="flex flex-col leading-[1.06] text-right font-display">
        <span className="text-[9px] font-bold tracking-tight text-[#0B3558]">
          British
        </span>
        <span className="text-[9px] font-bold tracking-tight text-[#0B3558]">
          Chamber of
        </span>
        <span className="text-[9px] font-bold tracking-tight text-[#0B3558]">
          Commerce
        </span>
        <span className="text-[9px] font-bold tracking-tight text-bccb-red">
          Bahrain
        </span>
      </div>

      <svg
        width={38}
        height={38}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <clipPath id="bccb-emblem-clip">
            <circle cx="32" cy="32" r="30" />
          </clipPath>
        </defs>
        <g clipPath="url(#bccb-emblem-clip)">
          <rect x="0" y="0" width="64" height="64" fill="#FFFFFF" />
          <rect x="32" y="0" width="32" height="64" fill="#012169" />
          <path d="M32 32L66 2M32 32L66 62" stroke="#FFFFFF" strokeWidth="8.5" />
          <path d="M32 32L66 2M32 32L66 62" stroke="#E01A3B" strokeWidth="4" />
          <rect x="32" y="24" width="32" height="16" fill="#FFFFFF" />
          <path
            d="M21 0H36V64H21L29 58.6L21 53.3L29 48L21 42.6L29 37.3L21 32L29 26.6L21 21.3L29 16L21 10.6L29 5.3L21 0Z"
            fill="#E01A3B"
          />
          <rect x="32" y="27" width="32" height="10" fill="#E01A3B" />
        </g>
      </svg>

      <div
        dir="rtl"
        className="flex flex-col leading-[1.12] text-right font-arabic"
      >
        <span className="text-[9px] font-bold text-[#0B3558]">غرفة</span>
        <span className="text-[9px] font-bold text-[#0B3558]">التجارة</span>
        <span className="text-[9px] font-bold text-[#0B3558]">البريطانية</span>
        <span className="text-[9px] font-bold text-bccb-red">البحرين</span>
      </div>
    </div>
  );
}
