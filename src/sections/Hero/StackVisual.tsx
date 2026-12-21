import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Database, MonitorSmartphone, Server } from 'lucide-react';
import { useEffect } from 'react';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { useRichPointer } from '../../hooks/useMediaQuery';

const layers = [
  { icon: MonitorSmartphone, label: 'Client', title: 'Angular', meta: 'TypeScript · DevExtreme · Material' },
  { icon: Server, label: 'API', title: 'ASP.NET Core', meta: 'C# · REST · MVC' },
  { icon: Database, label: 'Data', title: 'SQL Server', meta: 'T-SQL · Stored procedures' },
];

/** Floating badge with its own parallax depth. */
function Badge({ text, className, depth, mx, my, delay }: {
  text: string; className: string; depth: number; mx: MotionValue<number>; my: MotionValue<number>; delay: number;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`absolute hidden md:block ${className}`}>
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="block rounded-full border border-line-strong bg-bg-2/80 px-3.5 py-1.5 font-mono text-xs text-ink/85 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md motion-safe:animate-[float-slow_6s_ease-in-out_infinite]"
        style={{ animationDelay: `${delay * 2}s` }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

const badgePositions = [
  { className: '-left-8 top-14', depth: 22 },
  { className: '-right-4 top-16', depth: 34 },
  { className: '-left-12 top-[52%]', depth: 30 },
  { className: '-right-8 top-[58%]', depth: 18 },
  { className: 'left-8 -bottom-5', depth: 26 },
  { className: 'right-10 -bottom-3', depth: 38 },
];

export function StackVisual({ badges }: { badges: string[] }) {
  const rich = useRichPointer();
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (!rich) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 1);
      my.set((e.clientY / window.innerHeight - 0.5) * 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rich, mx, my]);

  return (
    <div className="relative mx-auto w-full max-w-[460px]" aria-hidden="true">
      {/* soft light behind the panel */}
      <div className="absolute inset-[-12%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_65%)] blur-2xl" />

      <TiltCard max={8} className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[0.7rem] text-muted">full-stack / request-flow</span>
          <span className="w-10" />
        </div>

        <div className="relative space-y-0 p-5 sm:p-6">
          {layers.map(({ icon: Icon, label, title, meta }, i) => (
            <div key={label}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex items-center gap-4 rounded-2xl border border-line bg-bg/60 p-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent-2">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">{label}</p>
                  <p className="font-display text-[1.05rem] font-semibold">{title}</p>
                  <p className="truncate text-xs text-muted">{meta}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-[pulse-dot_2.4s_infinite]" style={{ animationDelay: `${i * 0.6}s` }} />
              </motion.div>
              {i < layers.length - 1 && (
                <div className="relative mx-auto h-9 w-px bg-gradient-to-b from-accent/40 to-accent-2/40">
                  {/* request going down, response coming up */}
                  <span className="absolute -left-[3px] top-0 h-[7px] w-[7px] rounded-full bg-accent-2 shadow-[0_0_10px_2px_rgba(56,189,248,0.5)] motion-safe:animate-[packet-down_1.8s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.5}s` }} />
                  <span className="absolute -left-[3px] bottom-0 h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_10px_2px_rgba(59,130,246,0.5)] motion-safe:animate-[packet-up_1.8s_ease-in-out_infinite]" style={{ animationDelay: `${0.9 + i * 0.5}s` }} />
                </div>
              )}
            </div>
          ))}

          <div className="mt-5 rounded-xl border border-line bg-black/30 p-3.5 font-mono text-[0.72rem] leading-relaxed">
            <p className="truncate">
              <span className="text-accent-2">GET</span> <span className="text-ink/80">/api/reports?page=2&amp;size=50</span>
            </p>
            <p className="truncate text-muted">
              <span className="text-emerald-400">200 OK</span> · paginated · application/json
            </p>
          </div>
        </div>
      </TiltCard>

      {badges.map((b, i) => {
        const pos = badgePositions[i % badgePositions.length];
        return <Badge key={b} text={b} mx={mx} my={my} delay={1 + i * 0.12} {...pos} />;
      })}
    </div>
  );
}
