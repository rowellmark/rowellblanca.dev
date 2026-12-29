import Link from 'next/link';
import {
  Bell, Bot, Cloud, Code2, Database, FileText, Globe, Inbox, KeyRound, Layers, Lock, Mail,
  MousePointerClick, RefreshCw, Rocket, Search, ShieldCheck, Sparkles, Undo2, Users, type LucideIcon,
} from 'lucide-react';
import { SectionHead } from '@/components/ui/section-head';
import type { PluginStep, StepIcon } from '@/lib/plugin-products';

const ICONS: Record<StepIcon, LucideIcon> = {
  bell: Bell, bot: Bot, cloud: Cloud, code: Code2, cursor: MousePointerClick, database: Database, file: FileText,
  globe: Globe, inbox: Inbox, key: KeyRound, layers: Layers, lock: Lock, mail: Mail, rocket: Rocket, search: Search,
  shield: ShieldCheck, sparkles: Sparkles, sync: RefreshCw, undo: Undo2, users: Users,
};

interface HowItWorksProps {
  title: string;
  lead?: string;
  steps: (PluginStep & { href?: string; link?: string })[];
}

/** Numbered steps joined by a line: across on desktop, down the side on phones. */
export function HowItWorks({ title, lead, steps }: HowItWorksProps) {
  return (
    <section id="how-it-works" aria-label="How it works" className="scroll-mt-16 bg-brand-cream px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] flex flex-col gap-12 lg:gap-16">
        <SectionHead label="How it works" title={title} lead={lead} />
        <ol className="m-0 p-0 list-none grid lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => {
            const Icon = ICONS[step.icon];
            const last = i === steps.length - 1;
            return (
              <li key={step.title} className="motion-reveal relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:gap-7 lg:pb-0">
                {!last && (
                  <span aria-hidden="true" className="absolute bg-brand-navy/20 left-7 top-14 bottom-0 w-px lg:left-14 lg:top-7 lg:bottom-auto lg:h-px lg:w-[calc(100%-1.5rem)]" />
                )}
                <span className="relative h-14 w-14 shrink-0 rounded-full bg-brand-ink text-amber-400 grid place-items-center">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2 lg:pr-4">
                  <span className="font-mono text-sm text-amber-700">Step {i + 1}</span>
                  <h3 className="m-0 text-2xl font-extrabold tracking-[-0.03em] leading-tight text-brand-navy">{step.title}</h3>
                  <p className="m-0 leading-relaxed text-brand-slate">{step.body}</p>
                  {step.href && (
                    <Link href={step.href} className="motion-underline self-start inline-flex items-center min-h-[44px] font-semibold text-brand-navy">
                      {step.link} →
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
