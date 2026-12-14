interface WaterDropSvgProps {
  idPrefix: string;
  accentHex?: string;
  secondaryHex?: string;
  showCaustic?: boolean;
}

export function WaterDropSvg({
  idPrefix,
  accentHex = '#0B4DA2',
  secondaryHex = '#38BDF8',
  showCaustic = true,
}: WaterDropSvgProps) {
  const bodyId = `drop-${idPrefix}-body`;
  const causticId = `drop-${idPrefix}-caustic`;
  const rimId = `drop-${idPrefix}-rim`;

  return (
    <svg
      viewBox="0 0 100 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <radialGradient
          id={bodyId}
          cx="36%"
          cy="34%"
          r="68%"
          fx="30%"
          fy="26%"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#E0F2FE" stopOpacity="0.82" />
          <stop offset="64%" stopColor={secondaryHex} stopOpacity="0.62" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0.92" />
        </radialGradient>
        {showCaustic && (
          <>
            <radialGradient id={causticId} cx="56%" cy="78%" r="42%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.4" />
              <stop offset="100%" stopColor={secondaryHex} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={rimId} x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.58" />
              <stop offset="100%" stopColor={accentHex} stopOpacity="0.42" />
            </linearGradient>
          </>
        )}
      </defs>

      <path
        d="M50 5C50 5 87 49 87 74C87 95.5 70.4 111 50 111C29.6 111 13 95.5 13 74C13 49 50 5 50 5Z"
        fill={`url(#${bodyId})`}
        stroke={showCaustic ? `url(#${rimId})` : 'rgba(255,255,255,0.85)'}
        strokeWidth="2"
      />

      {showCaustic && (
        <ellipse
          cx="54"
          cy="86"
          rx="23"
          ry="16"
          fill={`url(#${causticId})`}
        />
      )}

      <path
        d="M36 42C29 53 25 65 26.5 76C27.2 81.2 31.4 81.8 32.8 76.8C34.8 69.2 36.8 55.6 41.2 46.2C42.8 42.8 38.2 38.8 36 42Z"
        fill="#FFFFFF"
        fillOpacity="0.9"
      />

      <circle cx="43" cy="31" r="3.4" fill="#FFFFFF" fillOpacity="0.96" />
      {showCaustic && (
        <circle cx="67" cy="92" r="2.1" fill="#FFFFFF" fillOpacity="0.72" />
      )}
    </svg>
  );
}
