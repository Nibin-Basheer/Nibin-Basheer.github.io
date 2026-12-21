import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { MagneticButton } from '../../components/MagneticButton/MagneticButton';
import { SplitText } from '../../components/SplitText/SplitText';
import { GithubIcon, LinkedinIcon } from '../../components/BrandIcons/BrandIcons';
import { easeOutExpo } from '../../animations/variants';
import { RotatingWords } from './RotatingWords';
import { StackVisual } from './StackVisual';

const { person, hero } = portfolio;

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: easeOutExpo },
});

export function Hero() {
  const [first, ...rest] = person.name.split(' ');
  return (
    <section id="home" tabIndex={-1} className="relative flex min-h-[100svh] items-center pb-20 pt-32 outline-none lg:pb-16 lg:pt-28">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="min-w-0">
          <motion.p {...enter(0.2)} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2 pr-4 text-sm text-muted">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-accent/15 text-accent-2">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            Calicut, Kerala, India
          </motion.p>

          <h1 className="font-display font-bold leading-[0.92] tracking-[-0.045em]">
            <span className="sr-only">{person.name}, {person.title}, {person.subtitle}</span>
            <span aria-hidden="true" className="block text-[clamp(3.4rem,11vw,7.6rem)]">
              <SplitText text={first} immediate delay={0.3} />
            </span>
            <span aria-hidden="true" className="block text-[clamp(3.4rem,11vw,7.6rem)]">
              <SplitText text={rest.join(' ')} immediate delay={0.42} wordClassName={() => 'text-gradient'} />
            </span>
          </h1>

          <motion.p {...enter(0.7)} className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[clamp(1.1rem,2.2vw,1.45rem)] font-medium text-ink/90">
            {person.title}
            <span className="basis-full text-ink/70">{person.subtitle}</span>
          </motion.p>

          <motion.p {...enter(0.8)} className="mt-3 text-[clamp(1.05rem,2vw,1.3rem)] text-muted">
            I build <RotatingWords words={hero.rotatingWords} />
          </motion.p>

          <motion.p {...enter(0.9)} className="mt-6 max-w-[38rem] text-[1.02rem] leading-relaxed text-muted">
            {hero.intro}
          </motion.p>

          <motion.div {...enter(1.0)} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton href={person.resumeUrl} download={person.resumeFileName} icon={<Download className="h-4 w-4" aria-hidden="true" />} arrow={false}>
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
              Get in touch
            </MagneticButton>
          </motion.div>

          <motion.ul {...enter(1.1)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted" aria-label="Profiles">
            <li>
              <a href={person.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 transition-colors hover:text-ink">
                <GithubIcon className="h-4 w-4" />
                <span className="link-underline">GitHub</span>
              </a>
            </li>
            <li>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 transition-colors hover:text-ink">
                <LinkedinIcon className="h-4 w-4" />
                <span className="link-underline">LinkedIn</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${person.email}`} className="group inline-flex items-center gap-2 transition-colors hover:text-ink">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="link-underline break-all">{person.email}</span>
              </a>
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: easeOutExpo }}
          className="min-w-0 px-2 sm:px-8 lg:px-0"
        >
          <StackVisual badges={hero.floatingBadges} />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted transition-colors hover:text-ink lg:flex"
      >
        <span className="font-mono uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
