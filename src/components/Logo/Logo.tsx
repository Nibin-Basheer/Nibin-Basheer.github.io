interface LogoProps {
  initials: string;
  className?: string;
}

export function Logo({ initials, className = '' }: LogoProps) {
  return (
    <span
      className={`relative inline-grid h-10 w-10 place-items-center rounded-xl border border-line-strong bg-gradient-to-br from-card to-bg-2 font-display text-[0.95rem] font-bold tracking-tight ${className}`}
    >
      <span className="text-gradient">{initials}</span>
      <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent-2" aria-hidden="true" />
    </span>
  );
}
