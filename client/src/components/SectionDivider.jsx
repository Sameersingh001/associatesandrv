export default function SectionDivider({
  fromColor = '#0B1F42',
  toColor = '#F8FAFC',
  accentColor = '#0284C7',
  highlightColor = '#F2B029',
  flip = false,
  variant = 'arch',
}) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none select-none pointer-events-none -my-[1px]"
      style={{ backgroundColor: fromColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 lg:h-20 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        {variant === 'arch' ? (
          <>
            {/* Sweeping translucent accent ribbon matching the uploaded reference */}
            <path
              d="M0,48 C380,10 1020,14 1440,54 L1440,110 L0,110 Z"
              fill={accentColor}
              fillOpacity="0.22"
            />
            <path
              d="M0,58 C420,22 980,24 1440,66 L1440,110 L0,110 Z"
              fill={highlightColor}
              fillOpacity="0.16"
            />
            {/* Primary target section curve */}
            <path
              d="M0,68 C440,32 1000,32 1440,74 L1440,110 L0,110 Z"
              fill={toColor}
            />
          </>
        ) : (
          <>
            {/* Gentle S-wave layered ribbon */}
            <path
              d="M0,34 C360,86 1080,-4 1440,56 L1440,110 L0,110 Z"
              fill={accentColor}
              fillOpacity="0.22"
            />
            <path
              d="M0,46 C360,96 1080,8 1440,66 L1440,110 L0,110 Z"
              fill={highlightColor}
              fillOpacity="0.16"
            />
            <path
              d="M0,56 C360,104 1080,18 1440,74 L1440,110 L0,110 Z"
              fill={toColor}
            />
          </>
        )}
      </svg>
    </div>
  );
}
