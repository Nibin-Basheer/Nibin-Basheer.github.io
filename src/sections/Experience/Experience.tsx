import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { portfolio } from '../../data/portfolio';
import type { Experience as Exp } from '../../data/types';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../components/TiltCard/TiltCard';

function Meta({ job }: { job: Exp }) {
  return (
    <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-2">{job.period}</span>
      <span className="inline-flex items-center gap-1.5">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {job.location}
      </span>
    </div>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Where I have been building."
          highlight={['building.']}
        />

        <ol ref={ref} className="relative space-y-8 pl-8 sm:pl-12">
          {/* timeline rail + scroll progress */}
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-[11px]" aria-hidden="true" />
          <motion.span
            style={{ scaleY: progress }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent-2 to-accent sm:left-[11px]"
            aria-hidden="true"
          />

          {portfolio.experience.map((job) => (
            <li key={job.company + job.role} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-7 grid place-items-center rounded-full border -left-8 h-4 w-4 sm:-left-12 sm:h-6 sm:w-6 ${
                  job.current ? 'border-accent-2/60 bg-bg' : 'border-line-strong bg-bg'
                }`}
              >
                <span className={`rounded-full ${job.current ? 'h-2 w-2 bg-accent-2 motion-safe:animate-[pulse-dot_2.4s_infinite] sm:h-2.5 sm:w-2.5' : 'h-1.5 w-1.5 bg-muted'}`} />
              </span>

              <Reveal>
                {job.current ? (
                  <TiltCard max={2.5} as="article" className="p-6 sm:p-9">
                    <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-2/30 bg-accent-2/10 px-3 py-1 text-xs font-medium text-accent-2">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" /> Current role
                        </p>
                        <h3 className="font-display text-[clamp(1.4rem,3vw,1.9rem)] font-semibold leading-tight tracking-tight">{job.role}</h3>
                        <p className="mt-1 text-lg text-ink/80">{job.company}</p>
                      </div>
                    </div>
                    <div className="mt-4"><Meta job={job} /></div>
                    <p className="relative z-10 mt-6 max-w-3xl leading-relaxed text-ink/85">{job.summary}</p>

                    <ul className="relative z-10 mt-7 grid gap-x-8 gap-y-4 md:grid-cols-2">
                      {job.contributions.map((c) => (
                        <li key={c} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                          <span className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-accent-2/70" aria-hidden="true" />
                          {c}
                        </li>
                      ))}
                    </ul>

                    <ul className="relative z-10 mt-8 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Technologies">
                      {job.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                    </ul>
                  </TiltCard>
                ) : (
                  <article className="card p-6 transition-colors duration-300 hover:border-white/15 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="font-display text-xl font-semibold tracking-tight">{job.role}</h3>
                      <p className="text-ink/75">{job.company}</p>
                    </div>
                    <div className="mt-3"><Meta job={job} /></div>
                    <p className="mt-4 leading-relaxed text-muted">{job.summary}</p>
                    {job.tech.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                        {job.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                      </ul>
                    )}
                  </article>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
