import { useCallback, useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
  radius?: number;
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(194, 109, 58, 0.07)',
  radius = 380,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  style,
  ...rest
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      containerRef.current?.style.setProperty('--spot-opacity', '1');
      onMouseEnter?.(e);
    },
    [onMouseEnter]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      containerRef.current?.style.setProperty('--spot-opacity', '0');
      onMouseLeave?.(e);
    },
    [onMouseLeave]
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity, 0)',
          background: `radial-gradient(${radius}px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${glowColor}, transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
}
