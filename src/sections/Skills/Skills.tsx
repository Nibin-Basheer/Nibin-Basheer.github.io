import { motion } from 'framer-motion';
import { Blocks, Database, LayoutTemplate, Plug, Server, Wrench, type LucideIcon } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import type { SkillIcon } from '../../data/types';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { easeOutExpo } from '../../animations/variants';

const icons: Record<SkillIcon, LucideIcon> = {
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  components: Blocks,
  wrench: Wrench,
  plug: Plug,
};

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Technical skills"
          title="A full stack, from pixel to procedure."
          highlight={['pixel', 'procedure']}
          description="The tools I use to ship enterprise features end to end. Grouped by where they sit in the stack, with no made-up proficiency bars."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, i) => {
            const Icon = icons[group.icon];
            return (
              <motion.li
                key={group.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: easeOutExpo }}
                className="h-full"
              >
                <TiltCard className="group flex h-full flex-col p-6 sm:p-7">
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line-strong bg-gradient-to-br from-accent/20 to-transparent text-accent-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="relative z-10 mt-6 font-display text-xl font-semibold tracking-tight">{group.title}</h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-muted">{group.description}</p>
                  <ul className="relative z-10 mt-6 flex flex-wrap gap-2 pt-1">
                    {group.items.map((item) => (
                      <li key={item} className="chip">{item}</li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
