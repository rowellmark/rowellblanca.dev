import Link from "next/link";
import { SectionHead } from "@/components/ui/section-head";
import type { BlogPostRecord } from "@/lib/blog";

export function LatestArticles({ posts }: { posts: Pick<BlogPostRecord, "slug" | "title" | "excerpt" | "category" | "publishedAt">[] }) {
    if (!posts.length) return null;
    return (
        <section aria-label="Latest articles" className="px-4 sm:px-6 lg:px-10 pb-20 lg:pb-28">
            <div className="mx-auto max-w-[1360px] flex flex-col gap-12 lg:gap-14">
                <SectionHead label="Blog" title="Notes from the build." link={{ href: "/blog", label: "All articles" }} />
                <ul className="m-0 p-0 list-none grid md:grid-cols-3 gap-5">
                    {posts.map((post) => (
                        <li key={post.slug} className="motion-reveal">
                            <Link href={`/blog/${post.slug}`} className="motion-lift group h-full rounded-[28px] bg-white border border-brand-border p-7 flex flex-col gap-3 text-brand-navy">
                                <span className="font-mono text-xs text-brand-slate">
                                    {[
                                        post.category,
                                        post.publishedAt &&
                                            new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
                                    ]
                                        .filter(Boolean)
                                        .join(" · ")}
                                </span>
                                <h3 className="m-0 text-xl font-extrabold tracking-[-0.03em] leading-snug group-hover:text-amber-700 transition-colors">{post.title}</h3>
                                {post.excerpt && <p className="m-0 text-[15px] text-brand-slate leading-relaxed line-clamp-3">{post.excerpt}</p>}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
