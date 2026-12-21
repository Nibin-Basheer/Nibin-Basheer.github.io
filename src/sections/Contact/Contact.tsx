import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { portfolio } from '../../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../../components/BrandIcons/BrandIcons';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';
import { Reveal } from '../../components/Reveal/Reveal';
import { SplitText } from '../../components/SplitText/SplitText';
import { TiltCard } from '../../components/TiltCard/TiltCard';

const { person } = portfolio;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const channels = [
    { icon: Mail, label: 'Email', value: person.email, href: `mailto:${person.email}` },
    { icon: LinkedinIcon, label: 'LinkedIn', value: person.linkedinLabel, href: person.linkedin },
    { icon: GithubIcon, label: 'GitHub', value: person.githubLabel, href: person.github },
    { icon: MapPin, label: 'Location', value: person.location },
  ];

  return (
    <section id="contact" className="section overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(59,130,246,0.16),transparent_70%)]" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="text-muted">06</span>
            <span className="h-px w-8 bg-accent-2/50" aria-hidden="true" />
            Contact
          </p>
        </Reveal>
        <h2 className="max-w-5xl font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[1] tracking-[-0.04em]">
          <SplitText
            text="Have a Project in Mind? Let's Build Something Great."
            wordClassName={(_, i) => (i >= 5 ? 'text-gradient' : undefined)}
          />
        </h2>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <Reveal>
            <p className="max-w-md text-[1.08rem] leading-relaxed text-muted">
              I am open to conversations about full stack and front-end roles, and projects built on Angular, ASP.NET Core or SQL Server. Email is the quickest way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href={`mailto:${person.email}?subject=${encodeURIComponent('Hello Nibin')}`} icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Email me
              </MagneticButton>
              <MagneticButton href={person.resumeUrl} download={person.resumeFileName} variant="ghost" arrow={false} icon={<Download className="h-4 w-4" aria-hidden="true" />}>
                Resume
              </MagneticButton>
            </div>
            <p className="mt-4 text-xs text-muted/80">“Email me” opens your mail app with my address filled in.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <TiltCard max={3} className="p-2 sm:p-3">
              <ul className="relative z-10 divide-y divide-line">
                {channels.map(({ icon: Icon, label, value, href }) => {
                  const inner = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-bg/60 text-accent-2 transition-transform duration-500 group-hover:scale-110">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs uppercase tracking-[0.14em] text-muted">{label}</span>
                        <span className="block truncate text-[0.98rem] text-ink">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label} className="flex items-center gap-2">
                      {href ? (
                        <a
                          href={href}
                          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="group flex min-w-0 flex-1 items-center gap-4 rounded-xl p-3 transition-colors hover:bg-white/[0.03] sm:p-4"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="group flex min-w-0 flex-1 items-center gap-4 p-3 sm:p-4">{inner}</div>
                      )}
                      {label === 'Email' && (
                        <button
                          type="button"
                          onClick={copy}
                          aria-label={copied ? 'Email address copied' : 'Copy email address'}
                          className="mr-2 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-white/20 hover:text-ink"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.15 }}>
                              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                            </motion.span>
                          </AnimatePresence>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </TiltCard>
          </Reveal>
        </div>
        <p className="sr-only" aria-live="polite">{copied ? 'Email address copied to clipboard' : ''}</p>
      </div>
    </section>
  );
}
