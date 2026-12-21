import { GraduationCap } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../components/TiltCard/TiltCard';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading index="05" eyebrow="Education" title="Grounded in computer science." highlight={['computer', 'science.']} />
        <ol className="relative grid gap-5 md:grid-cols-2">
          {/* horizontal rail on desktop */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-[2.15rem] hidden h-px bg-gradient-to-r from-accent-2/50 via-line to-transparent md:block" />
          {portfolio.education.map((e, i) => (
            <li key={e.degree} className="relative">
              <Reveal delay={i * 0.1}>
                <TiltCard max={4} className="p-6 sm:p-7">
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-line-strong bg-bg text-accent-2">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-semibold tracking-tight text-white/15">{e.year}</span>
                  </div>
                  <h3 className="relative z-10 mt-6 font-display text-xl font-semibold tracking-tight">{e.degree}</h3>
                  <p className="relative z-10 mt-1 text-muted">{e.institution}</p>
                  <p className="relative z-10 mt-4 font-mono text-xs uppercase tracking-[0.14em] text-accent-2">Completed {e.year}</p>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
