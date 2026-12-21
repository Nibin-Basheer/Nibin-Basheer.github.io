import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { ComponentPropsWithoutRef, PointerEvent, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useRichPointer } from '../../hooks/useMediaQuery';

type Variant = 'primary' | 'ghost' | 'subtle';

interface MagneticButtonProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  /** Show the animated arrow (default true). */
  arrow?: boolean;
  strength?: number;
  size?: 'md' | 'sm';
}

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-bg hover:text-white',
  ghost: 'border border-line-strong text-ink hover:border-white/25',
  subtle: 'bg-white/[0.04] border border-line text-ink hover:border-white/20',
};
const fill: Record<Variant, string> = {
  primary: 'bg-accent',
  ghost: 'bg-white/[0.07]',
  subtle: 'bg-white/[0.06]',
};

/** Link styled as a button that leans toward the pointer. Degrades to a normal link on touch. */
export function MagneticButton({
  children,
  variant = 'primary',
  icon,
  arrow = true,
  strength = 0.28,
  size = 'md',
  className = '',
  ...rest
}: MagneticButtonProps) {
  const rich = useRichPointer();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.3 });

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!rich) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const pad = size === 'sm' ? 'h-10 px-4 text-sm' : 'h-12 px-6 text-[0.95rem]';

  return (
    <motion.a
      {...(rest as object)}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      data-cursor="hover"
      className={`group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-colors duration-300 ${pad} ${variants[variant]} ${className}`}
    >
      {/* Hover background that rises from the bottom */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${fill[variant]}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {icon}
        {children}
        {arrow && (
          <span className="relative inline-block h-4 w-4 overflow-hidden" aria-hidden="true">
            <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4 group-hover:translate-x-4" />
            <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        )}
      </span>
    </motion.a>
  );
}
