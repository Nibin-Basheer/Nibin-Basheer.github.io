import { motion } from 'framer-motion';
import { Check, FileSpreadsheet, Filter, KeyRound, Lock, Search, ShieldCheck } from 'lucide-react';
import type { MockupKind } from '../../data/types';

/* Illustrative UI mockups built with CSS. They show the kind of screen each
   project involves; they are not screenshots of any real client system. */

const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-15%' } } as const;
const ease = [0.16, 1, 0.3, 1] as const;

function Line({ w, className = '' }: { w: string; className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-white/10 ${className}`} style={{ width: w }} />;
}

function Costing() {
  const depts = [
    { name: 'Radiology', v: 72 },
    { name: 'Laboratory', v: 54 },
    { name: 'Pharmacy', v: 88 },
    { name: 'Surgery', v: 96 },
    { name: 'Outpatient', v: 46 },
    { name: 'Nursing', v: 64 },
  ];
  return (
    <div className="grid h-full grid-cols-[64px_1fr] gap-3 sm:grid-cols-[92px_1fr]">
      <aside className="space-y-3 rounded-xl bg-white/[0.03] p-3">
        <span className="block h-5 w-5 rounded-md bg-accent/60" />
        {[70, 55, 80, 60, 45].map((w, i) => (
          <Line key={i} w={`${w}%`} className={i === 1 ? 'bg-accent-2/60' : ''} />
        ))}
      </aside>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {['Direct cost', 'Overheads', 'Allocated'].map((k, i) => (
            <div key={k} className="rounded-xl border border-line bg-white/[0.03] p-2.5">
              <p className="truncate text-[0.6rem] text-muted">{k}</p>
              <span className={`mt-2 block h-2.5 rounded-full ${i === 2 ? 'bg-accent-2/70' : 'bg-white/25'}`} style={{ width: `${55 + i * 15}%` }} />
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 gap-3">
          <motion.div {...inView} className="flex min-w-0 flex-1 items-end gap-1.5 rounded-xl border border-line bg-white/[0.02] p-3 sm:gap-2.5">
            {depts.map((d, i) => (
              <div key={d.name} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                <motion.span
                  variants={{ hidden: { scaleY: 0.1, opacity: 0.4 }, show: { scaleY: 1, opacity: 1, transition: { duration: 1, delay: i * 0.08, ease } } }}
                  className="block origin-bottom rounded-t-md bg-gradient-to-t from-accent/60 to-accent-2/90"
                  style={{ height: `${d.v}%` }}
                />
                <span className="truncate text-center text-[0.5rem] text-muted sm:text-[0.55rem]">{d.name}</span>
              </div>
            ))}
          </motion.div>
          <div className="hidden w-[28%] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-line bg-white/[0.02] p-3 sm:flex">
            <div className="relative h-16 w-16 rounded-full" style={{ background: 'conic-gradient(#38bdf8 0 42%, #3b82f6 42% 70%, rgba(255,255,255,.18) 70% 100%)' }}>
              <span className="absolute inset-2.5 rounded-full bg-card" />
            </div>
            <p className="text-[0.55rem] text-muted">Cost classes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Claims() {
  const rows = [
    { id: 'Batch 0142', n: '128 claims', s: 'Accepted', c: 'text-emerald-300 bg-emerald-400/10' },
    { id: 'Batch 0143', n: '96 claims', s: 'Submitted', c: 'text-sky-300 bg-sky-400/10' },
    { id: 'Batch 0144', n: '210 claims', s: 'Generated', c: 'text-indigo-300 bg-indigo-400/10' },
    { id: 'Batch 0145', n: '64 claims', s: 'Validating', c: 'text-amber-300 bg-amber-400/10' },
  ];
  return (
    <div className="grid h-full gap-3 sm:grid-cols-[1.15fr_0.85fr]">
      <motion.ul {...inView} variants={{ show: { transition: { staggerChildren: 0.1 } } }} className="space-y-2">
        {rows.map((r) => (
          <motion.li
            key={r.id}
            variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
            className="flex items-center justify-between gap-2 rounded-xl border border-line bg-white/[0.03] px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.65rem] text-ink/85">{r.id}</p>
              <p className="text-[0.58rem] text-muted">{r.n}</p>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-[0.58rem] font-medium ${r.c}`}>{r.s}</span>
          </motion.li>
        ))}
      </motion.ul>
      <div className="hidden overflow-hidden rounded-xl border border-line bg-black/40 p-3 font-mono text-[0.58rem] leading-[1.7] sm:block">
        <p className="text-muted">{'<?xml version="1.0"?>'}</p>
        <p><span className="text-sky-300">{'<Claim>'}</span></p>
        <p className="pl-3"><span className="text-sky-300">{'<Encounter>'}</span><span className="text-muted">…</span></p>
        <p className="pl-3"><span className="text-sky-300">{'<Diagnosis'}</span> <span className="text-amber-200">code</span>=<span className="text-emerald-300">"…"</span><span className="text-sky-300">{'/>'}</span></p>
        <p className="pl-3"><span className="text-sky-300">{'<Activity>'}</span></p>
        <p className="pl-6"><span className="text-sky-300">{'<Code>'}</span><span className="text-muted">…</span><span className="text-sky-300">{'</Code>'}</span></p>
        <p className="pl-6"><span className="text-sky-300">{'<Net>'}</span><span className="text-muted">…</span><span className="text-sky-300">{'</Net>'}</span></p>
        <p className="pl-3"><span className="text-sky-300">{'</Activity>'}</span></p>
        <p><span className="text-sky-300">{'</Claim>'}</span></p>
        <span className="mt-1 inline-block h-3 w-1.5 bg-accent-2/80 motion-safe:animate-pulse" />
      </div>
    </div>
  );
}

function Finance() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-white/[0.03] px-2.5 py-1.5 text-[0.6rem] text-muted">
          <Search className="h-3 w-3" /> Search transactions
        </span>
        <span className="flex items-center gap-1 rounded-lg border border-accent-2/30 bg-accent-2/10 px-2.5 py-1.5 text-[0.6rem] text-accent-2">
          <Filter className="h-3 w-3" /> 3 filters
        </span>
        <span className="flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-[0.6rem] text-emerald-300">
          <FileSpreadsheet className="h-3 w-3" /> Export
        </span>
      </div>
      <div className="flex-1 overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1.2fr_1fr_0.8fr_0.6fr] gap-2 border-b border-line bg-white/[0.04] px-3 py-2 text-[0.55rem] uppercase tracking-wider text-muted">
          <span>Account</span><span>Category</span><span>Period</span><span className="text-right">Status</span>
        </div>
        <motion.div {...inView} variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
          {[0, 1, 2, 3, 4].map((r) => (
            <motion.div
              key={r}
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }}
              className={`grid grid-cols-[1.2fr_1fr_0.8fr_0.6fr] items-center gap-2 px-3 py-2.5 ${r === 1 ? 'bg-accent/10' : ''} ${r < 4 ? 'border-b border-line' : ''}`}
            >
              <Line w={`${70 - r * 6}%`} className="bg-white/20" />
              <Line w={`${50 + (r % 3) * 12}%`} />
              <Line w="60%" />
              <span className="ml-auto h-3 w-8 rounded-full bg-emerald-400/20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="flex items-center justify-between text-[0.58rem] text-muted">
        <span>Rows 51–100</span>
        <span className="flex gap-1">
          {['‹', '1', '2', '3', '…', '›'].map((p) => (
            <span key={p} className={`grid h-5 min-w-5 place-items-center rounded-md px-1 ${p === '2' ? 'bg-accent text-white' : 'bg-white/[0.05]'}`}>{p}</span>
          ))}
        </span>
      </div>
    </div>
  );
}

function Licensing() {
  const roles = ['Admin', 'Manager', 'Analyst'];
  const perms = ['Reports', 'Imports', 'Settings'];
  const grant = [[1, 1, 1], [1, 1, 0], [1, 0, 0]];
  return (
    <div className="grid h-full grid-cols-[0.85fr_1.15fr] gap-3">
      <div className="flex flex-col gap-2.5 rounded-xl border border-line bg-white/[0.03] p-3.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/20 text-accent-2"><Lock className="h-4 w-4" /></span>
        <p className="text-[0.7rem] font-semibold">Sign in</p>
        <span className="h-6 rounded-md border border-line bg-white/[0.03]" />
        <span className="h-6 rounded-md border border-line bg-white/[0.03]" />
        <span className="grid h-6 place-items-center rounded-md bg-accent text-[0.58rem] font-medium text-white">Continue</span>
        <p className="flex items-center gap-1 text-[0.55rem] text-muted"><ShieldCheck className="h-3 w-3 text-emerald-300" /> Session secured</p>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-white/[0.03] px-3 py-2.5">
          <KeyRound className="h-3.5 w-3.5 text-accent-2" />
          <span className="font-mono text-[0.6rem] text-ink/80">LICENCE ····-····-7F2A</span>
          <span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-0.5 text-[0.55rem] text-emerald-300">Active</span>
        </div>
        <div className="flex-1 rounded-xl border border-line p-3">
          <div className="grid grid-cols-4 gap-2 pb-2 text-[0.55rem] text-muted">
            <span />{perms.map((p) => <span key={p} className="text-center">{p}</span>)}
          </div>
          <motion.div {...inView} variants={{ show: { transition: { staggerChildren: 0.05 } } }} className="space-y-2">
            {roles.map((r, ri) => (
              <div key={r} className="grid grid-cols-4 items-center gap-2">
                <span className="text-[0.6rem] text-ink/80">{r}</span>
                {grant[ri].map((g, gi) => (
                  <motion.span
                    key={gi}
                    variants={{ hidden: { scale: 0.6, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
                    className={`mx-auto grid h-5 w-5 place-items-center rounded-md ${g ? 'bg-accent-2/20 text-accent-2' : 'border border-line'}`}
                  >
                    {g ? <Check className="h-3 w-3" /> : null}
                  </motion.span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const map: Record<MockupKind, () => React.JSX.Element> = { costing: Costing, claims: Claims, finance: Finance, licensing: Licensing };
const titles: Record<MockupKind, string> = {
  costing: 'costing / departments',
  claims: 'claims / batches',
  finance: 'finance / transactions',
  licensing: 'admin / access',
};

export function Mockup({ kind }: { kind: MockupKind }) {
  const Body = map[kind];
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-line-strong bg-card shadow-[0_40px_100px_-40px_rgba(2,6,23,1)]">
      <div className="flex items-center gap-3 border-b border-line bg-bg-2/80 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="flex-1 truncate rounded-md bg-white/[0.04] px-3 py-1 text-center font-mono text-[0.58rem] text-muted">{titles[kind]}</span>
      </div>
      <div className="aspect-[16/10] p-3 sm:p-4">
        <Body />
      </div>
    </div>
  );
}
