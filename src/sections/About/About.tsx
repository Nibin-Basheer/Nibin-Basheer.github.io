import { CheckCircle2, Languages } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../components/TiltCard/TiltCard';

const { about } = portfolio;

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="From healthcare records to healthcare software."
          highlight={['healthcare', 'software']}
        />

        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="space-y-6 text-[1.06rem] leading-[1.8] text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? 'text-[1.15rem] text-ink/90' : undefined}>{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <ul className="grid gap-3 pt-4 sm:grid-cols-2">
                {about.highlights.map((h) => (
                  <li key={h.label} className="flex gap-3 rounded-2xl border border-line bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/15">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" aria-hidden="true" />
                    <div>
                      <p className="font-display font-semibold text-ink">{h.label}</p>
                      <p className="text-sm leading-relaxed">{h.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.08}>
                <TiltCard max={4} className="p-6">
                  <p className="relative z-10 font-display text-[2.2rem] font-semibold leading-none tracking-tight text-gradient">{s.value}</p>
                  <p className="relative z-10 mt-2 text-sm text-muted">{s.label}</p>
                </TiltCard>
              </Reveal>
            ))}
            <Reveal delay={0.35}>
              <div className="card flex items-start gap-4 p-6">
                <Languages className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" aria-hidden="true" />
                <div>
                  <p className="font-display font-semibold">Languages</p>
                  <p className="mt-1 text-sm text-muted">{about.languages.join(' · ')}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
