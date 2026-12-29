import Link from "next/link";
import { SectionHead } from "@/components/ui/section-head";
import { SERVICES } from "@/lib/site-nav";

export function ServicesGrid() {
    return (
        <section id="services" className="scroll-mt-20 px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
            <div className="mx-auto max-w-[1360px] flex flex-col gap-12 lg:gap-14">
                <SectionHead
                    label="Services"
                    title="What I can build for you."
                    lead="One senior engineer from the first plan to launch and beyond. Pick a service to see how I work and what is included."
                />
                <ul className="m-0 p-0 list-none grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {SERVICES.map(({ href, label, description, icon: Icon }) => (
                            <li key={href} className="motion-reveal">
                                <Link
                                    href={href}
                                    className="motion-lift group h-full rounded-[28px] bg-white border border-brand-border p-7 flex flex-col gap-4 text-brand-navy"
                                >
                                    <span className="h-12 w-12 rounded-2xl bg-amber-500/15 text-amber-700 flex items-center justify-center">
                                        <Icon size={24} aria-hidden="true" />
                                    </span>
                                    <h3 className="m-0 mt-2 text-2xl font-extrabold tracking-[-0.03em] leading-tight">{label}</h3>
                                    <p className="m-0 text-brand-slate leading-relaxed">{description}</p>
                                    <span className="mt-auto pt-3 font-semibold group-hover:text-amber-700 transition-colors">
                                        Learn more <span aria-hidden="true">→</span>
                                    </span>
                                </Link>
                            </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
