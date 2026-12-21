import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../BrandIcons/BrandIcons';
import { portfolio } from '../../data/portfolio';
import { Logo } from '../Logo/Logo';

const { person, nav } = portfolio;

export function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    document.getElementById('home')?.focus({ preventScroll: true });
  };

  const socials = [
    { href: person.github, label: 'GitHub', icon: GithubIcon },
    { href: person.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
    { href: `mailto:${person.email}`, label: 'Email', icon: Mail },
  ];

  return (
    <footer className="relative border-t border-line bg-bg-2/60">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
        <div>
          <div className="flex items-center gap-3">
            <Logo initials={person.initials} />
            <div>
              <p className="font-display font-semibold">{person.name}</p>
              <p className="text-sm text-muted">{person.title} · {person.subtitle}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Building reliable web applications with Angular, ASP.NET Core and SQL Server.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="link-underline text-muted hover:text-ink">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-colors duration-300 hover:border-accent-2/40 hover:text-ink"
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="container-x flex flex-col-reverse items-start justify-between gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {person.fullName}. All rights reserved.</p>
        <motion.button
          type="button"
          onClick={toTop}
          whileHover={{ y: -3 }}
          className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-white/20 hover:text-ink"
        >
          Back to top
          <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden="true" />
        </motion.button>
      </div>
    </footer>
  );
}
