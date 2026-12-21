import { motion } from 'framer-motion';
import { stagger, wordReveal } from '../../animations/variants';

interface SplitTextProps {
  text: string;
  className?: string;
  wordClassName?: (word: string, index: number) => string | undefined;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

/** Word-by-word masked reveal. Screen readers get the plain sentence. */
export function SplitText({ text, className, wordClassName, delay = 0, immediate }: SplitTextProps) {
  const words = text.split(' ');
  const trigger = immediate
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, margin: '0px 0px -10% 0px' } };

  return (
    <motion.span
      className={className}
      aria-label={text}
      role="text"
      initial="hidden"
      variants={stagger(0.07, delay)}
      {...trigger}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span variants={wordReveal} className={`inline-block ${wordClassName?.(word, i) ?? ''}`}>
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
