'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconChevronDown } from '@tabler/icons-react';
import { HEADER_NAV } from '@/lib/site-nav';

// Long enough to cross the gap between a menu label and its panel.
const CLOSE_DELAY = 180;

/** Desktop links. Grouped ones open a full-width panel on mouse hover, or on click for touch and keyboard. */
export function DesktopNav() {
    const [open, setOpen] = useState<string | null>(null);
    const root = useRef<HTMLUListElement>(null);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const pathname = usePathname();

    const show = (label: string | null) => {
        clearTimeout(timer.current);
        setOpen(label);
    };
    const hideSoon = () => {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(null), CLOSE_DELAY);
    };

    useEffect(() => () => clearTimeout(timer.current), []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            const group = document.activeElement?.closest('[data-nav-group]');
            if (group && root.current?.contains(group)) group.querySelector('button')?.focus();
            setOpen(null);
        };
        const onPointer = (e: PointerEvent) => {
            if (!root.current?.contains(e.target as Node)) setOpen(null);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    const linkClass = 'whitespace-nowrap text-[15px] font-medium text-slate-300 hover:text-white transition-colors';

    return (
        <ul ref={root} className="m-0 p-0 list-none flex items-center gap-4 xl:gap-6">
            {HEADER_NAV.map((nav) => {
                if (!('items' in nav)) {
                    return (
                        <li key={nav.label}>
                            <Link href={nav.href} aria-current={pathname === nav.href ? 'page' : undefined} className={`motion-underline aria-[current=page]:text-white ${linkClass}`}>
                                {nav.label}
                            </Link>
                        </li>
                    );
                }
                const isOpen = open === nav.label;
                const id = `nav-${nav.label.toLowerCase()}`;
                return (
                    <li
                        key={nav.label}
                        data-nav-group
                        onPointerEnter={(e) => e.pointerType === 'mouse' && show(nav.label)}
                        onPointerLeave={(e) => e.pointerType === 'mouse' && hideSoon()}
                        onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && show(null)}
                    >
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={id}
                            // Hover has already opened the menu for a mouse, so only touch and keyboard toggle it.
                            onClick={(e) => show(isOpen && (e.nativeEvent as PointerEvent).pointerType !== 'mouse' ? null : nav.label)}
                            className={`inline-flex items-center gap-1 min-h-[44px] aria-expanded:text-white cursor-pointer ${linkClass}`}
                        >
                            {nav.label}
                            <IconChevronDown size={15} aria-hidden="true" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Positioned against the fixed <header>, so it spans the full width. */}
                        <div id={id} hidden={!isOpen} className="absolute inset-x-0 top-full bg-brand-ink-2 border-b border-white/10 shadow-2xl shadow-black/40">
                            <div className="mx-auto max-w-[1360px] px-10 py-8 grid grid-cols-[minmax(0,1fr)_320px] gap-10">
                                <ul className="m-0 p-0 list-none grid grid-cols-2 gap-2 content-start">
                                    {nav.items.map(({ href, label, description, icon: Icon }) => (
                                        <li key={href}>
                                            <Link
                                                href={href}
                                                onClick={() => show(null)}
                                                className="group h-full flex gap-4 rounded-2xl p-4 hover:bg-white/[0.06] focus-visible:bg-white/[0.06] transition-colors"
                                            >
                                                <span className="h-11 w-11 shrink-0 rounded-xl bg-amber-500/15 text-amber-400 group-hover:bg-amber-500 group-hover:text-brand-ink flex items-center justify-center transition-colors">
                                                    <Icon size={22} aria-hidden="true" />
                                                </span>
                                                <span>
                                                    <span className="block font-bold text-white">{label}</span>
                                                    <span className="block mt-1 text-sm leading-snug text-slate-400">{description}</span>
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                                <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-6 flex flex-col items-start gap-3">
                                    <p className="m-0 text-lg font-extrabold tracking-[-0.02em] leading-snug text-white">{nav.aside.title}</p>
                                    <p className="m-0 text-sm leading-relaxed text-slate-300">{nav.aside.text}</p>
                                    <div className="mt-auto pt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                                        <Link href={nav.aside.cta.href} onClick={() => show(null)} className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-amber-500 hover:bg-amber-400 text-brand-ink text-sm font-bold transition-colors">
                                            {nav.aside.cta.label}
                                        </Link>
                                        <Link href={nav.aside.link.href} onClick={() => show(null)} className="motion-underline inline-flex items-center min-h-[44px] text-sm font-semibold text-white">
                                            {nav.aside.link.label}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}
