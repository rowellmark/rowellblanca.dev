'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { heroChipClass } from '@/components/ui/page-hero';

interface Screenshot {
    id: string;
    tab: string;
    title: string;
    badge: string;
    description: string;
    src: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
}

const SCREENSHOTS: Screenshot[] = [
    {
        "id": "serp-preview",
        "tab": "Search previews",
        "title": "Write metadata and preview your search result",
        "badge": "Search & social previews",
        "description": "Edit SEO titles, descriptions, and focus keywords with desktop, mobile, and social card previews. The pixel meter estimates title width; search engines may display different snippets.",
        "src": "/images/plugins/buildforuser-seo/screenshot-1.png",
        "highlights": [
            "Google desktop and mobile previews",
            "Facebook and Twitter / X cards",
            "Title width and character gauges",
            "Primary keyword and related phrase checks"
        ],
        "metrics": [
            {
                "label": "Related phrases",
                "value": "Up to 5"
            },
            {
                "label": "Preview",
                "value": "Demo content"
            },
            {
                "label": "API key",
                "value": "Not required"
            }
        ]
    },
    {
        "id": "content-audit",
        "tab": "Content checks",
        "title": "Review headings, readability, and internal links",
        "badge": "On-page content audit",
        "description": "Inspect your article with heading structure, keyword placement, readability indicators, and internal link checks. Scores are editing guidance rather than ranking predictions.",
        "src": "/images/plugins/buildforuser-seo/screenshot-2.png",
        "highlights": [
            "Heading hierarchy from H1 to H6",
            "Primary keyword placement checks",
            "Reading ease and sentence indicators",
            "Image alt text and internal link checks"
        ],
        "metrics": [
            {
                "label": "Headings",
                "value": "H1–H6"
            },
            {
                "label": "Content",
                "value": "Fictional demo"
            },
            {
                "label": "Analysis",
                "value": "Local"
            }
        ]
    },
    {
        "id": "appearance",
        "tab": "Search appearance",
        "title": "Set consistent title and description templates",
        "badge": "Sitewide defaults",
        "description": "Configure reusable metadata patterns for posts, pages, and archives, with individual page overrides when you need them.",
        "src": "/images/plugins/buildforuser-seo/screenshot-3.png",
        "highlights": [
            "Dynamic title and description variables",
            "Custom title separator",
            "Post and page templates",
            "Archive indexing preferences"
        ],
        "metrics": [
            {
                "label": "Templates",
                "value": "Dynamic"
            },
            {
                "label": "Overrides",
                "value": "Per page"
            },
            {
                "label": "API key",
                "value": "Not required"
            }
        ]
    },
    {
        "id": "sitemaps-config",
        "tab": "XML sitemaps",
        "title": "Publish a sitemap index for your content",
        "badge": "Indexing tools",
        "description": "Configure dynamic XML sitemaps for your published content, with optional image, news, and video settings. Search engines decide what to crawl and index.",
        "src": "/images/plugins/buildforuser-seo/screenshot-4.png",
        "highlights": [
            "Dynamic /sitemap.xml index",
            "Post, page, and taxonomy support",
            "Custom post type configuration",
            "Optional image, news, and video settings"
        ],
        "metrics": [
            {
                "label": "Endpoint",
                "value": "/sitemap.xml"
            },
            {
                "label": "Updates",
                "value": "Dynamic"
            },
            {
                "label": "Options",
                "value": "Configurable"
            }
        ]
    },
    {
        "id": "byok-ai",
        "tab": "BYOK AI",
        "title": "Choose your AI provider and bring your own key",
        "badge": "Optional AI generation",
        "description": "Generate suggested titles, descriptions, keywords, and social copy using your chosen provider. No API key is connected in this demo. Provider charges and limits apply.",
        "src": "/images/plugins/buildforuser-seo/screenshot-5.png",
        "highlights": [
            "OpenAI, Gemini, Claude, or OpenRouter",
            "Metadata and keyword suggestions",
            "Optional generation on publish",
            "Review generated copy before use"
        ],
        "metrics": [
            {
                "label": "Providers",
                "value": "4 options"
            },
            {
                "label": "API key",
                "value": "Your own"
            },
            {
                "label": "Billing",
                "value": "By provider"
            }
        ]
    },
    {
        "id": "llms-feeds",
        "tab": "llms.txt feeds",
        "title": "Offer clean Markdown feeds for compatible tools",
        "badge": "Optional content feeds",
        "description": "Select content for llms.txt and full-content Markdown feeds. These feeds do not guarantee AI crawling, indexing, or citations.",
        "src": "/images/plugins/buildforuser-seo/screenshot-6.png",
        "highlights": [
            "/llms.txt manifest",
            "/llms-full.txt content feed",
            "Post type selection and entry limits",
            "Per-post feed exclusions"
        ],
        "metrics": [
            {
                "label": "Format",
                "value": "Markdown"
            },
            {
                "label": "Content",
                "value": "You select"
            },
            {
                "label": "Citations",
                "value": "Not guaranteed"
            }
        ]
    },
    {
        "id": "bulk-editor",
        "tab": "Bulk editing",
        "title": "Edit metadata across posts and pages",
        "badge": "Bulk metadata editor",
        "description": "Review titles, descriptions, focus keywords, and noindex settings in one table. Every item shown here is fictional Field Notes demo content.",
        "src": "/images/plugins/buildforuser-seo/screenshot-7.png",
        "highlights": [
            "Titles and meta descriptions",
            "Focus keywords",
            "Noindex settings",
            "Multiple posts and pages in one view"
        ],
        "metrics": [
            {
                "label": "Editing",
                "value": "In one table"
            },
            {
                "label": "Content",
                "value": "Demo only"
            },
            {
                "label": "API key",
                "value": "Not required"
            }
        ]
    }
];

export function SeoScreenshotTour() {
    const [active, setActive] = useState(SCREENSHOTS[0]);
    const [zoomed, setZoomed] = useState(false);

    useEffect(() => {
        if (!zoomed) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoomed(false);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener('keydown', onKey);
        };
    }, [zoomed]);

    return (
        <div className="flex flex-col gap-8">
            <div role="tablist" aria-label="Plugin screens" className="flex gap-2.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
                {SCREENSHOTS.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={active.id === s.id}
                        onClick={() => setActive(s)}
                        className={`${heroChipClass(active.id === s.id)} shrink-0 whitespace-nowrap`}
                    >
                        {s.tab}
                    </button>
                ))}
            </div>

            <div className="rounded-[28px] bg-brand-ink-2 border border-white/[0.08] overflow-hidden">
                {/* Window bar */}
                <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <span className="flex gap-1.5 shrink-0" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                        </span>
                        <span className="truncate font-mono text-xs text-slate-400">
                            wp-admin / <span className="text-slate-200">admin.php?page=buildforuser-seo</span>
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setZoomed(true)}
                        className="shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-white/15 hover:border-white/40 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer transition-colors"
                    >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /> Zoom
                    </button>
                </div>

                <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label={`Enlarge screenshot: ${active.title}`}
                    className="group relative block w-full aspect-[1376/768] bg-black overflow-hidden cursor-zoom-in"
                >
                    <Image
                        key={active.id}
                        src={active.src}
                        alt={active.title}
                        fill
                        priority={active.id === SCREENSHOTS[0].id}
                        sizes="(max-width: 1400px) 100vw, 1360px"
                        className="object-cover object-top motion-fade transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                    />
                </button>

                <div className="p-6 sm:p-10 border-t border-white/10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                    <div className="flex flex-col gap-4">
                        <span className="font-mono text-xs uppercase tracking-[0.08em] text-amber-400">{active.badge}</span>
                        <h3 className="m-0 text-[clamp(26px,2.6vw,38px)] font-extrabold tracking-[-0.04em] leading-[1.05]">{active.title}</h3>
                        <p className="m-0 text-slate-300 text-[17px] leading-relaxed">{active.description}</p>
                        <dl className="m-0 mt-2 grid grid-cols-3 border-t border-white/10">
                            {active.metrics.map((m) => (
                                <div key={m.label} className="flex flex-col-reverse gap-1 pt-4 pr-3">
                                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-500">{m.label}</dt>
                                    <dd className="m-0 font-extrabold text-white text-[15px] sm:text-lg leading-tight">{m.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <ul className="m-0 p-0 list-none flex flex-col border-t border-white/10 self-start">
                        {active.highlights.map((h) => (
                            <li key={h} className="flex gap-3.5 py-3.5 border-b border-white/10 text-[15px] leading-snug text-slate-300">
                                <span aria-hidden="true" className="text-amber-500">—</span>
                                {h}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {zoomed && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={active.title}
                    data-lenis-prevent
                    onClick={() => setZoomed(false)}
                    className="fixed inset-0 z-[100000] bg-brand-ink/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-8"
                >
                    <div className="relative w-full max-w-[1376px]" onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            onClick={() => setZoomed(false)}
                            aria-label="Close"
                            className="absolute -top-12 right-0 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                        >
                            <X className="h-5 w-5" />
                        </button>
                        <div className="relative w-full aspect-[1376/768] rounded-2xl overflow-hidden bg-black">
                            <Image src={active.src} alt={active.title} fill sizes="100vw" className="object-contain" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
