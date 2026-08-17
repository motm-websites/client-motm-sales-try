export default function ImagePanel({ imageRef, className = '' }) {
  if (!imageRef) {
    return (
      <div
        className={`rounded-2xl bg-[#1a1a2e] flex items-center justify-center ${className}`}
        role="img"
        aria-label="Image placeholder"
      >
        <span className="text-[#cd3e2d] text-xs tracking-[0.2em] uppercase font-medium opacity-60">
          Image
        </span>
      </div>
    );
  }

  const {
    gradient = ['#1a1a2e', '#0f172a'],
    alt = '',
    label = '',
    icon = null,
  } = imageRef;

  const gradientStyle =
    gradient && gradient.length >= 2
      ? {
          background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
        }
      : {
          background: `linear-gradient(135deg, #1a1a2e 0%, #0f172a 100%)`,
        };

  return (
    <div
      className={`rounded-2xl flex flex-col items-center justify-center gap-3 overflow-hidden relative ${className}`}
      style={gradientStyle}
      role="img"
      aria-label={alt || label || 'Image panel'}
    >
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
        aria-hidden="true"
      />

      {/* Blueprint grid lines */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(205,62,45,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(205,62,45,0.4) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Icon if provided */}
      {icon && (
        <div
          className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: 'rgba(205,62,45,0.15)', border: '1px solid rgba(205,62,45,0.3)' }}
          aria-hidden="true"
        >
          <span className="text-[#cd3e2d] text-xl">{icon}</span>
        </div>
      )}

      {/* Label */}
      {label && (
        <span
          className="relative z-10 text-xs tracking-[0.2em] uppercase font-medium"
          style={{ color: 'rgba(240,240,236,0.5)', fontFamily: 'Figtree, sans-serif' }}
        >
          {label}
        </span>
      )}
    </div>
  );
}