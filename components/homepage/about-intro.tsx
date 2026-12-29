import Image from "next/image";
import Link from "next/link";
import rowellPortrait from "@/assets/images/rowell-portrait.jpg";
import { ProofStrip } from "@/components/homepage/proof-strip";

const VALUES = [
    { title: "Architecture first", body: "The structure is settled before the first line of code." },
    { title: "Clean, typed code", body: "Easy for the next developer to read, test and extend." },
    { title: "Speed as a feature", body: "Every build is tuned against Core Web Vitals." },
    { title: "Direct contact", body: "You talk to the person writing the code, not an account manager." },
];

export function AboutIntro() {
    return (
        <section aria-labelledby="about-intro" className="px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
            <div className="mx-auto max-w-[1360px] flex flex-col gap-16 lg:gap-20">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div className="motion-reveal lg:col-span-5 relative aspect-[4/5] rounded-[28px] overflow-hidden bg-brand-cream">
                        <Image src={rowellPortrait} alt="Rowell Mark Blanca" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover object-bottom" />
                    </div>
                    <div className="motion-reveal lg:col-span-7 flex flex-col gap-8">
                        <div className="flex flex-col gap-4">
                            <p className="m-0 font-mono text-[13px] tracking-[0.08em] uppercase text-brand-slate">About me</p>
                            <h2 id="about-intro" className="m-0 font-extrabold tracking-[-0.045em] leading-none text-brand-navy text-[clamp(36px,4.6vw,72px)]">
                                Senior engineering, without the agency layer.
                            </h2>
                            <p className="m-0 max-w-[620px] text-[17px] leading-relaxed text-brand-slate">
                                I&rsquo;m Rowell, a full-stack engineer with over 12 years of experience building for agencies,
                                companies and founders across the UK, US and Australia.
                            </p>
                        </div>
                        <dl className="m-0 grid sm:grid-cols-2 gap-x-10 gap-y-6">
                            {VALUES.map(({ title, body }) => (
                                <div key={title} className="flex flex-col gap-1 border-t border-brand-border pt-4">
                                    <dt className="font-extrabold text-brand-navy">{title}</dt>
                                    <dd className="m-0 text-brand-slate leading-relaxed">{body}</dd>
                                </div>
                            ))}
                        </dl>
                        <Link href="/about" className="motion-btn self-start inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full bg-brand-navy hover:bg-brand-ink text-white font-bold">
                            More about me <span className="motion-arrow" aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
                <ProofStrip />
            </div>
        </section>
    );
}
