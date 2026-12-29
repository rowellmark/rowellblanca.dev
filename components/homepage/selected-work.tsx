import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/ui/section-head";
import type { PortfolioProject } from "@/components/ui/portfolio-card";
import { resolveValidImageSrc, canOptimizeImage } from "@/lib/image-utils";

export function SelectedWork({ projects }: { projects: PortfolioProject[] }) {
    return (
        <section id="selected-work" className="scroll-mt-16 bg-brand-ink text-white px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
            <div className="mx-auto max-w-[1360px] flex flex-col gap-12 lg:gap-14">
                <SectionHead label="Selected work" title="Built to perform." link={{ href: "/mywork", label: "All projects" }} tone="dark" />
                <ul className="m-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project) => {
                        const src = resolveValidImageSrc(project.image);
                        return (
                            <li key={project.permalink} className="motion-reveal">
                                <Link
                                    href={`/mywork/${project.permalink}`}
                                    data-cursor="view"
                                    className="motion-card group h-full rounded-[28px] overflow-hidden bg-brand-ink-2 border border-white/[0.08] flex flex-col"
                                >
                                    <span className="relative block aspect-[16/10] overflow-hidden bg-[#1E2740]">
                                        <Image
                                            src={src}
                                            alt={`${project.sitename} screenshot`}
                                            fill
                                            sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
                                            className="motion-shot object-cover object-top"
                                            unoptimized={!canOptimizeImage(src)}
                                        />
                                    </span>
                                    <span className="flex flex-1 flex-col gap-2.5 p-6">
                                        {project.category && <span className="font-mono text-xs text-amber-500">{project.category}</span>}
                                        <h3 className="m-0 text-xl font-extrabold tracking-[-0.03em] leading-tight">{project.sitename}</h3>
                                        {project.description && <span className="text-[15px] leading-relaxed text-slate-300 line-clamp-3">{project.description}</span>}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
