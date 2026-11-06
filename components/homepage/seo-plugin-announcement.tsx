import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEO_WORDPRESS_URL } from '@/lib/seo-plugin';

export function SeoPluginAnnouncement() {
    return (
        <section aria-labelledby="seo-plugin-announcement" className="border-t border-white/10 bg-brand-ink text-white">
            <div className="mx-auto grid max-w-[1360px] grid-cols-[48px_minmax(0,1fr)] gap-x-4 gap-y-5 px-4 py-7 sm:gap-x-5 sm:px-6 lg:grid-cols-[48px_minmax(0,1fr)_auto] lg:items-center lg:gap-x-6 lg:px-10 lg:py-8">
                <Image src="/images/plugins/buildforuser-seo/plugin-icon.svg" width={48} height={48} alt="" className="h-12 w-12 self-start rounded-xl lg:self-center" />
                <div className="min-w-0 space-y-2">
                    <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-400">A free plugin by Rowell Blanca</p>
                    <h2 id="seo-plugin-announcement" className="m-0 text-[22px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[26px]">BuildForUser SEO is on WordPress.org.</h2>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <p className="m-0 text-sm leading-relaxed text-slate-400">Search previews, sitemaps, redirects and more. Free to install.</p>
                        <Link href="/plugins/buildforuser-seo" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 transition-colors hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">View features <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></Link>
                    </div>
                </div>
                <a href={SEO_WORDPRESS_URL} target="_blank" rel="noopener noreferrer" className="motion-btn col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-amber-500 px-6 text-sm font-bold text-brand-ink hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 sm:col-span-1 sm:col-start-2 sm:justify-self-start lg:col-start-3 lg:justify-self-end">Get the free plugin <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
        </section>
    );
}
