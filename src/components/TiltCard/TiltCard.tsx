import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useRichPointer } from '../../hooks/useMediaQuery';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
  as?: 'div' | 'article' | 'li';
}

/**
 * Card with a subtle 3D tilt and pointer-tracked lighting (via the .spotlight
 * CSS class reading --mx/--my). Lighting still works without tilt; on touch
 * devices and with reduced motion it is a plain card.
 */
export function TiltCard({ children, className = '', max = 6, as = 'div' }: TiltCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const rich = useRichPointer();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 160, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 160, damping: 20 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${nx * 100}%`);
    el.style.setProperty('--my', `${ny * 100}%`);
    if (rich) {
      px.set(nx);
      py.set(ny);
    }
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const Comp = motion[as];
  return (
    <Comp
      ref={ref as never}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={rich ? { rotateX: rx, rotateY: ry, transformPerspective: 1000 } : undefined}
      className={`spotlight card transition-[border-color,box-shadow] duration-300 hover:border-white/15 hover:shadow-[0_30px_80px_-30px_rgba(2,6,23,0.9)] ${className}`}
    >
      {children}
    </Comp>
  );
}
