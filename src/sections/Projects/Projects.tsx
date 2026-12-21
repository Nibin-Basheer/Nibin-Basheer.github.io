import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Target, UserRound } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import type { Project } from '../../data/types';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { easeOutExpo } from '../../animations/variants';
import { Mockup } from './Mockups';

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const blocks = [
    { icon: Target, label: 'The problem', text: project.problem },
    { icon: Code2, label: 'How it works', text: project.implementation },
    { icon: UserRound, label: 'My contribution', text: project.contribution },
  ];

  return (
    <article className={`grid items-center gap-10 lg:gap-14 ${flip ? "lg:grid-cols-[0.92fr_1.08fr]" : "lg:grid-cols-[1.08fr_0.92fr]"}`} aria-labelledby={`${project.id}-title`}>
      <motion.figure
        initial={{ opacity: 0, y: 40, rotate: flip ? 1.5 : -1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 1.1, ease: easeOutExpo }}
        className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}
      >
        <TiltCard max={5} className="group overflow-hidden rounded-[1.6rem] p-3 sm:p-5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(59,130,246,0.18),transparent_60%)]" aria-hidden="true" />
          <div className="relative z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]">
            <Mockup kind={project.mockup} />
          </div>
        </TiltCard>
        <figcaption className="mt-3 text-center text-xs text-muted/80">
          Illustrative mockup, not a screenshot of the production system.
        </figcaption>
      </motion.figure>

      <div className="min-w-0">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-accent-2">{String(index + 1).padStart(2, '0')}</span>
            <span className="chip">{project.domain}</span>
            <span className="text-xs text-muted">{project.context}</span>
          </div>
          <h3 id={`${project.id}-title`} className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            {project.title}
          </h3>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/80">{project.overview}</p>
        </Reveal>

        <div className="mt-7 space-y-4">
          {blocks.map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={0.08 * (i + 1)}>
              <div className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.03] text-accent-2">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{label}</p>
                  <p className="mt-0.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <ul className="mt-7 grid gap-x-5 gap-y-2 sm:grid-cols-2" aria-label="Key features">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-ink/85">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" /> {f}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Technology stack">
            {project.tech.map((t) => <li key={t} className="chip font-mono text-[0.72rem]">{t}</li>)}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Featured work"
          title="Software that runs real operations."
          highlight={['real', 'operations.']}
          description="Professional projects from my work at Renazent IT. They are described in general terms: client names, data and internal details stay confidential, and these are company products I contributed to, not personal ones."
        />
        <div className="space-y-24 md:space-y-32">
          {portfolio.projects.map((p, i) => <ProjectRow key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
