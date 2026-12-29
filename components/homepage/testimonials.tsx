'use client';

import React, { useEffect, useId, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import Image from 'next/image';

export interface TestimonialItem {
  id?: number;
  name?: string;
  author?: string;
  role?: string;
  company?: string;
  companyUrl?: string;
  quote: string;
  avatarUrl?: string;
  rating?: number;
  featured?: boolean;
  active?: boolean;
}

export interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
  badge?: string;
  title?: string;
  subtitle?: string;
  dark?: boolean;
  showHeading?: boolean;
  className?: string;
}

// Longer reviews get a wide card, cut to a few lines until opened.
const LONG_QUOTE = 420;

const getPhotoUrl = (avatarUrl?: string) => {
  if (!avatarUrl) return undefined;
  if (avatarUrl.includes('photo:')) return avatarUrl.split('photo:')[1].split(',')[0];
  if (avatarUrl.startsWith('http') || avatarUrl.startsWith('/')) return avatarUrl;
  return undefined;
};

function TestimonialCard({ item, dark, long = false }: { item: TestimonialItem; dark: boolean; long?: boolean }) {
  const [open, setOpen] = useState(false);
  const quoteId = useId();
  const name = item.name || item.author;
  const photo = getPhotoUrl(item.avatarUrl);
  const rating = item.rating || 5;
  const muted = dark ? 'text-slate-400' : 'text-brand-slate';
  const accent = dark ? 'text-amber-400' : 'text-amber-700';

  return (
    <figure
      className={`m-0 h-full rounded-[28px] border flex flex-col gap-5 p-6 sm:p-7 ${long ? 'lg:p-9' : ''} ${
        dark ? 'bg-brand-ink-2 border-white/[0.08] text-white' : 'bg-white border-brand-border text-brand-navy'
      }`}
    >
      <div role="img" className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
        ))}
      </div>

      <div className="flex flex-col items-start gap-2">
        <blockquote
          id={quoteId}
          className={`m-0 whitespace-pre-line leading-relaxed ${long ? 'text-[17px]' : 'text-base'} ${long && !open ? 'line-clamp-6' : ''}`}
        >
          {/* Run paragraphs together while cut short, so the preview isn't spent on blank lines. */}
          {long && !open ? item.quote.trim().replace(/\s+/g, ' ') : item.quote.trim()}
        </blockquote>
        {long && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={quoteId}
            onClick={() => setOpen(!open)}
            className={`motion-underline inline-flex items-center min-h-[44px] font-semibold cursor-pointer ${accent}`}
          >
            {open ? 'Show less' : 'Read full review'}
            <span className="sr-only"> from {name}</span>
          </button>
        )}
      </div>

      <figcaption className={`mt-auto pt-5 border-t flex items-center gap-3.5 ${dark ? 'border-white/10' : 'border-brand-border'}`}>
        <span className="relative h-12 w-12 rounded-full overflow-hidden shrink-0 grid place-items-center bg-amber-500 text-brand-ink font-extrabold">
          {photo ? (
            <Image src={photo} alt="" fill className="object-cover" sizes="48px" unoptimized />
          ) : (
            <span aria-hidden="true">{name?.charAt(0) || 'C'}</span>
          )}
        </span>
        <span className="min-w-0 flex flex-col">
          <strong className="font-extrabold">{name}</strong>
          <span className={`text-sm leading-snug ${muted}`}>
            {item.role}
            {item.role && item.company ? ', ' : ''}
            {item.companyUrl ? (
              <a href={item.companyUrl} target="_blank" rel="noreferrer" className={`motion-underline font-semibold ${accent}`}>
                {item.company} <ExternalLink className="inline h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              item.company
            )}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Client reviews: detailed ones side by side, short ones in a grid below (a swipeable row on phones). */
export function TestimonialsSection({
  testimonials: initialTestimonials,
  badge = 'Client Feedback & Proof',
  title = 'Client Testimonials & Proven Results',
  subtitle = 'Trusted by agency partners, business owners, and tech leaders to deliver high-quality engineering.',
  dark = false,
  showHeading = true,
  className = '',
}: TestimonialsSectionProps) {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(initialTestimonials || []);
  const [loading, setLoading] = useState(!initialTestimonials || initialTestimonials.length === 0);

  useEffect(() => {
    if (initialTestimonials && initialTestimonials.length > 0) {
      setTestimonials(initialTestimonials);
      setLoading(false);
      return;
    }

    async function loadTestimonials() {
      try {
        const res = await fetch('/api/testimonials');
        if (res.ok) {
          const data = await res.json();
          const rawList = Array.isArray(data.testimonials) ? data.testimonials : (Array.isArray(data) ? data : []);
          const activeList = rawList.filter((t: any) => t.active !== false);
          setTestimonials(activeList);
        }
      } catch (e) {
        console.error('Failed to load testimonials:', e);
      } finally {
        setLoading(false);
      }
    }
    loadTestimonials();
  }, [initialTestimonials]);

  if (!loading && testimonials.length === 0) return null;

  const long = testimonials.filter((t) => t.quote.length > LONG_QUOTE);
  const short = testimonials.filter((t) => t.quote.length <= LONG_QUOTE);
  const muted = dark ? 'text-slate-400' : 'text-brand-slate';

  return (
    <section className={`px-4 sm:px-6 lg:px-10 py-24 lg:py-40 ${dark ? 'bg-brand-ink text-white' : 'text-brand-navy'} ${className}`}>
      <div className="mx-auto max-w-[1360px] flex flex-col gap-14 lg:gap-16">
        {showHeading && (
          <div className="motion-reveal flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-5 max-w-[860px]">
              <p className={`m-0 font-mono text-[13px] tracking-[0.08em] uppercase ${muted}`}>{badge}</p>
              <h2 className="m-0 font-extrabold tracking-[-0.045em] leading-[0.98] text-[clamp(40px,5.2vw,84px)]">{title}</h2>
            </div>
            {subtitle && <p className={`m-0 max-w-[420px] text-[17px] leading-relaxed ${muted}`}>{subtitle}</p>}
          </div>
        )}

        {loading ? (
          <div className={`rounded-[28px] min-h-[420px] flex items-center justify-center ${dark ? 'bg-brand-ink-2' : 'bg-brand-cream'}`}>
            <div className="h-3 w-3 rounded-full bg-amber-500 animate-ping" />
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {long.length > 0 && (
              <ul className={`m-0 p-0 list-none grid items-start gap-5 ${long.length > 1 ? 'lg:grid-cols-2' : ''}`}>
                {long.map((t, i) => (
                  <li key={t.id ?? i} className="motion-reveal">
                    <TestimonialCard item={t} dark={dark} long />
                  </li>
                ))}
              </ul>
            )}
            {short.length > 0 && (
              <ul
                aria-label="More reviews"
                className={`m-0 list-none flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-3 sm:mx-0 sm:p-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible ${
                  short.length === 2 || short.length === 4 ? '' : 'lg:grid-cols-3'
                }`}
              >
                {short.map((t, i) => (
                  <li key={t.id ?? i} className="snap-start shrink-0 w-[84%] sm:w-auto">
                    <TestimonialCard item={t} dark={dark} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
