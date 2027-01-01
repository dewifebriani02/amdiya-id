import React, { useId } from "react";

interface AmdiyaLogoProps {
  variant?: "badge" | "transparent";
  showWordmark?: boolean;
  darkText?: boolean;
  subtitle?: string;
  size?: number;
  className?: string;
}

export function AmdiyaLogo({
  variant = "badge",
  showWordmark = true,
  darkText = true,
  subtitle = "Islamic Accounting Systems & Applied AI",
  size = 40,
  className = "",
}: AmdiyaLogoProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {variant === "badge" ? (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`bg_${uid}`}
              x1="10"
              y1="8"
              x2="110"
              y2="112"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#031813" />
              <stop offset="100%" stopColor="#07271F" />
            </linearGradient>
            <linearGradient
              id={`rim_${uid}`}
              x1="8"
              y1="8"
              x2="112"
              y2="112"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient
              id={`em_${uid}`}
              x1="24"
              y1="94"
              x2="60"
              y2="19"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="50%" stopColor="#A7F3D0" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient
              id={`sa_${uid}`}
              x1="96"
              y1="94"
              x2="60"
              y2="19"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient
              id={`gd_${uid}`}
              x1="48"
              y1="50"
              x2="72"
              y2="74"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="108" height="108" rx="28" fill={`url(#bg_${uid})`} />
          <rect
            x="7.5"
            y="7.5"
            width="105"
            height="105"
            rx="26.5"
            stroke={`url(#rim_${uid})`}
            strokeWidth="3.2"
          />
          <path
            d="M25 93C31 76 43 46 55.5 23.5C57.3 20.3 60 19.5 60 19.5C60 19.5 61.2 26.5 57.5 34.5C49.5 51.5 41.5 72 37.5 93H25Z"
            fill={`url(#em_${uid})`}
          />
          <path
            d="M95 93C89 76 77 46 64.5 23.5C62.7 20.3 60 19.5 60 19.5C60 19.5 58.8 26.5 62.5 34.5C70.5 51.5 78.5 72 82.5 93H95Z"
            fill={`url(#sa_${uid})`}
          />
          <path
            d="M29 74C41 64.5 50 63 60 63C70 63 79 64.5 91 74"
            stroke={`url(#em_${uid})`}
            strokeWidth="5.8"
            strokeLinecap="round"
          />
          <path
            d="M35 80.5C45 73 52 71.5 60 71.5C68 71.5 75 73 85 80.5"
            stroke={`url(#sa_${uid})`}
            strokeWidth="3.8"
            strokeLinecap="round"
            opacity="0.92"
          />
          <g transform="translate(60,63)">
            <rect x="-7.8" y="-7.8" width="15.6" height="15.6" rx="2" fill={`url(#gd_${uid})`} />
            <rect
              x="-7.8"
              y="-7.8"
              width="15.6"
              height="15.6"
              rx="2"
              transform="rotate(45)"
              fill={`url(#gd_${uid})`}
            />
            <circle cx="0" cy="0" r="3.2" fill="#031813" />
          </g>
        </svg>
      ) : (
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`emt_${uid}`}
              x1="24"
              y1="96"
              x2="62"
              y2="20"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="55%" stopColor="#059669" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient
              id={`sat_${uid}`}
              x1="96"
              y1="96"
              x2="58"
              y2="20"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="55%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient
              id={`gdt_${uid}`}
              x1="48"
              y1="50"
              x2="72"
              y2="74"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <path
            d="M22 96C29 77 42 45 55.2 21C57.1 17.6 60 16.8 60 16.8C60 16.8 61.3 24.3 57.3 32.8C48.8 51 40.3 73 36 96H22Z"
            fill={`url(#emt_${uid})`}
          />
          <path
            d="M98 96C91 77 78 45 64.8 21C62.9 17.6 60 16.8 60 16.8C60 16.8 58.7 24.3 62.7 32.8C71.2 51 79.7 73 84 96H98Z"
            fill={`url(#sat_${uid})`}
          />
          <path
            d="M26 75.5C39 65.5 49 64 60 64C71 64 81 65.5 94 75.5"
            stroke={`url(#emt_${uid})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M33 82.5C44 74.5 51.5 73 60 73C68.5 73 76 74.5 87 82.5"
            stroke={`url(#sat_${uid})`}
            strokeWidth="3.8"
            strokeLinecap="round"
            opacity="0.88"
          />
          <g transform="translate(60,64)">
            <rect x="-8" y="-8" width="16" height="16" rx="2.2" fill={`url(#gdt_${uid})`} />
            <rect
              x="-8"
              y="-8"
              width="16"
              height="16"
              rx="2.2"
              transform="rotate(45)"
              fill={`url(#gdt_${uid})`}
            />
            <circle cx="0" cy="0" r="3.4" fill="#FFFFFF" />
          </g>
        </svg>
      )}

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-[18px] font-extrabold tracking-[0.18em] ${
              darkText ? "text-[#06221c]" : "text-white"
            }`}
          >
            AMDIYA
          </span>
          {subtitle && (
            <span
              className={`mt-1 text-[10.5px] font-medium tracking-wide ${
                darkText ? "text-slate-500" : "text-emerald-200/80"
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
