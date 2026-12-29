import { SectionHead } from "@/components/ui/section-head";

const STEPS = [
    { title: "Discovery call", body: "Tell me what you want to build or fix. I look at your current site or codebase before I suggest anything." },
    { title: "Plan and build", body: "You get the architecture, a fixed price and a timeline up front. Then I build, with you talking directly to the engineer." },
    { title: "Launch and support", body: "Every fixed-scope build includes a 30-day post-launch warranty. After that, keep me on a retainer if you need more." },
];

export function ProcessSteps() {
    return (
        <section aria-label="How I work" className="bg-brand-cream px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
            <div className="mx-auto max-w-[1360px] flex flex-col gap-12 lg:gap-14">
                <SectionHead label="How I work" title="From first call to launch." />
                <ol className="m-0 p-0 list-none grid md:grid-cols-3 gap-10 lg:gap-14">
                    {STEPS.map(({ title, body }, i) => (
                        <li key={title} className="motion-reveal flex flex-col gap-3 border-t-2 border-brand-navy pt-6">
                            <span className="font-mono text-sm text-amber-700">Step {i + 1}</span>
                            <h3 className="m-0 text-2xl font-extrabold tracking-[-0.03em] text-brand-navy">{title}</h3>
                            <p className="m-0 text-brand-slate leading-relaxed">{body}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
