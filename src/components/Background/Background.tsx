import { useEffect, useRef } from 'react';
import { useRichPointer } from '../../hooks/useMediaQuery';

/**
 * Fixed page backdrop: faint grid, two slow-drifting light pools and a soft
 * light that follows the mouse. Pointer updates are batched with rAF and
 * written to CSS variables, so React never re-renders.
 */
export function Background() {
  const ref = useRef<HTMLDivElement>(null);
  const rich = useRichPointer();

  useEffect(() => {
    if (!rich) return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        ref.current?.style.setProperty('--cx', `${px}px`);
        ref.current?.style.setProperty('--cy', `${py}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [rich]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_100%)]" />
      <div className="absolute -left-[15%] -top-[20%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_60%)] motion-safe:animate-[drift_22s_ease-in-out_infinite]" />
      <div className="absolute -right-[20%] top-[30%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.08),transparent_60%)] motion-safe:animate-[drift_28s_ease-in-out_infinite_reverse]" />
      {rich && (
        <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_var(--cx,50%)_var(--cy,30%),rgba(59,130,246,0.07),transparent_45%)]" />
      )}
      {/* vignette to settle the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(8,11,18,0.7)_100%)]" />
    </div>
  );
}
