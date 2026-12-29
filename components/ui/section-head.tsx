import Link from "next/link";

interface SectionHeadProps {
    label: string;
    title: string;
    lead?: string;
    link?: { href: string; label: string };
    tone?: "light" | "dark";
}

/** Label + headline on the left, short lead and/or "see all" link on the right. */
export function SectionHead({ label, title, lead, link, tone = "light" }: SectionHeadProps) {
    const dark = tone === "dark";
    return (
        <div className="motion-reveal flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div className="flex flex-col gap-4 max-w-[820px]">
                <p className={`m-0 font-mono text-[13px] tracking-[0.08em] uppercase ${dark ? "text-slate-400" : "text-brand-slate"}`}>{label}</p>
                <h2 className={`m-0 font-extrabold tracking-[-0.045em] leading-none text-[clamp(36px,4.6vw,72px)] ${dark ? "text-white" : "text-brand-navy"}`}>
                    {title}
                </h2>
            </div>
            {(lead || link) && (
                <div className="flex flex-col items-start gap-3 max-w-[420px]">
                    {lead && <p className={`m-0 text-[17px] leading-relaxed ${dark ? "text-slate-300" : "text-brand-slate"}`}>{lead}</p>}
                    {link && (
                        <Link
                            href={link.href}
                            className={`motion-underline font-semibold inline-flex items-center min-h-[44px] ${dark ? "text-white" : "text-brand-navy"}`}
                        >
                            {link.label} →
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
}
