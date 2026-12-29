import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { PageHero } from '@/components/ui/page-hero';
import { SectionHead } from '@/components/ui/section-head';
import { HowItWorks } from '@/components/plugins/how-it-works';
import { PluginInquiryButton } from '@/components/plugins/plugin-inquiry-button';
import { PLUGIN_PRODUCTS, getPluginProduct, type PluginScreen } from '@/lib/plugin-products';
import { PLUGIN_CARDS, pluginsFromProjects } from '@/lib/plugins';
import { getActiveProjects } from '@/lib/projects';
import { SITE_URL, pageMetadata } from '@/lib/seo';

// The case-study link comes from the admin's projects.
export const revalidate = 3600;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PLUGIN_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getPluginProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({ path: `/plugins/${product.slug}`, ...product.seo });
}

function Frame({ screen, priority = false }: { screen: PluginScreen; priority?: boolean }) {
  return (
    <figure className="m-0 overflow-hidden rounded-[20px] border border-brand-border bg-white shadow-xl shadow-black/10">
      <div aria-hidden="true" className="flex gap-1.5 px-4 py-3 bg-slate-100 border-b border-brand-border">
        {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-300" />)}
      </div>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        priority={priority}
        sizes="(min-width: 1024px) 760px, 100vw"
        className="block w-full h-auto"
      />
    </figure>
  );
}

export default async function PluginProductPage({ params }: Props) {
  const product = getPluginProduct((await params).slug);
  if (!product) notFound();

  const caseStudy = pluginsFromProjects(await getActiveProjects()).find((p) => p.key === product.slug)?.caseStudy;
  const others = PLUGIN_CARDS.filter((p) => p.key !== product.slug);
  const url = `${SITE_URL}/plugins/${product.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${url}#software`,
        name: product.name,
        url,
        sameAs: product.productUrl,
        description: product.seo.description,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'WordPress plugin',
        operatingSystem: 'WordPress',
        featureList: product.features.map((f) => f.title),
        screenshot: product.screens.map((s) => ({ '@type': 'ImageObject', url: `${SITE_URL}${s.src}`, name: s.title, caption: s.alt })),
        author: { '@type': 'Person', name: 'Rowell Mark Blanca', url: SITE_URL },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: product.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'WordPress plugins', item: `${SITE_URL}/plugins` },
          { '@type': 'ListItem', position: 3, name: product.name, item: url },
        ],
      },
    ],
  };

  return (
    <div className="bg-brand-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        crumbs={[{ href: '/plugins', label: 'WordPress plugins' }, { label: product.name }]}
        label={`${product.name} · ${product.category}`}
        titleLines={product.titleLines}
        accentLine={1}
        lead={product.lead}
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-3">
            <PluginInquiryButton>Ask about this plugin</PluginInquiryButton>
            <a href="#how-it-works" className="motion-btn inline-flex items-center min-h-[56px] px-7 rounded-full border border-white/25 hover:border-white/60 text-white font-semibold">
              See how it works
            </a>
          </div>
          <ul className="m-0 p-0 list-none flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.08em] text-slate-400">
            {product.requirements.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </PageHero>

      <HowItWorks {...product.howItWorks} />

      <section aria-label="Screens" className="px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] flex flex-col gap-16 lg:gap-24">
          <SectionHead label="A look inside" title="Screen by screen." lead="Screens from the plugin itself, shown with demo content." />
          {product.screens.map((s, i) => (
            <article key={s.src} className="motion-reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                <Frame screen={s} priority={i === 0} />
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4">
                <h3 className="m-0 text-[clamp(26px,2.6vw,40px)] font-extrabold tracking-[-0.04em] leading-[1.05] text-brand-navy">{s.title}</h3>
                <p className="m-0 text-[17px] leading-relaxed text-brand-slate">{s.body}</p>
                <ul className="m-0 p-0 list-none flex flex-col gap-3 pt-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-brand-navy">
                      <Check className="h-5 w-5 shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Features" className="px-4 sm:px-6 lg:px-10 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1360px] flex flex-col gap-12">
          <SectionHead label="Features" title="What you get." />
          <ul className={`m-0 p-0 list-none grid gap-5 sm:grid-cols-2 ${product.features.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {product.features.map((f) => (
              <li key={f.title} className="motion-reveal rounded-[28px] bg-white border border-brand-border p-7 flex flex-col gap-3">
                <h3 className="m-0 text-xl font-extrabold tracking-[-0.02em] text-brand-navy">{f.title}</h3>
                <p className="m-0 leading-relaxed text-brand-slate">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Questions" className="px-4 sm:px-6 lg:px-10 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1360px] grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <h2 className="m-0 font-extrabold tracking-[-0.045em] leading-none text-[clamp(36px,4.6vw,72px)] text-brand-navy">Common questions.</h2>
            <div className="flex flex-col items-start">
              <a href={product.productUrl} target="_blank" rel="noopener noreferrer" className="motion-underline inline-flex items-center min-h-[44px] font-semibold text-brand-navy">
                {product.name} on buildforuser.com ↗
              </a>
              {caseStudy && (
                <Link href={caseStudy} className="motion-underline inline-flex items-center min-h-[44px] font-semibold text-brand-navy">
                  How I built it: project notes →
                </Link>
              )}
            </div>
          </div>
          <div className="lg:col-span-7 border-t border-brand-border">
            {product.faq.map((f) => (
              <details key={f.q} className="group border-b border-brand-border">
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-bold text-brand-navy leading-snug">{f.q}</span>
                  <span aria-hidden="true" className="shrink-0 h-9 w-9 rounded-full border border-brand-border grid place-items-center text-brand-navy transition-transform duration-500 group-open:rotate-45">+</span>
                </summary>
                <p className="m-0 pb-6 pr-14 leading-relaxed text-brand-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Other plugins" className="px-4 sm:px-6 lg:px-10 pb-24 lg:pb-32">
        <div className="mx-auto max-w-[1360px] flex flex-col gap-10">
          <SectionHead label="More plugins" title="The rest of the suite." link={{ href: '/plugins', label: 'All WordPress plugins' }} />
          <ul className="m-0 p-0 list-none grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 border-t border-brand-border">
            {others.map((p) => (
              <li key={p.key} className="border-b border-brand-border">
                <Link href={p.href} className="group flex h-full items-center justify-between gap-4 py-5 text-brand-navy">
                  <span>
                    <span className="block font-bold group-hover:text-amber-700 transition-colors">{p.name}</span>
                    <span className="block text-sm text-brand-slate">{p.category}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
