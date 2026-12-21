import { Reveal } from '../Reveal/Reveal';
import { SplitText } from '../SplitText/SplitText';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  /** Words to highlight with the accent gradient. */
  highlight?: string[];
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ index, eyebrow, title, highlight = [], description, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <header className={`mb-12 md:mb-16 ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <Reveal>
        <p className={`eyebrow mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
          <span className="text-muted">{index}</span>
          <span className="h-px w-8 bg-accent-2/50" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 className="font-display text-[clamp(2.1rem,5.2vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        <SplitText
          text={title}
          wordClassName={(w) => (highlight.includes(w.replace(/[.,]/g, '')) ? 'text-gradient' : undefined)}
        />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{description}</p>
        </Reveal>
      )}
    </header>
  );
}
