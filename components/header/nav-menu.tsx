'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconChevronDown } from '@tabler/icons-react';
import type { NavItem } from '@/lib/site-nav';

/** Desktop header dropdown: opens on mouse hover, or on click for touch and keyboard. */
export function NavMenu({ label, items }: { label: string; items: Required<NavItem>[] }) {
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const button = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();
    const id = `nav-${label.toLowerCase()}`;

    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            if (root.current?.contains(document.activeElement)) button.current?.focus();
            setOpen(false);
        };
        const onPointer = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    return (
        <div
            ref={root}
            className="relative"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
            onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
        >
            <button
                ref={button}
                type="button"
                aria-expanded={open}
                aria-controls={id}
                // A mouse click follows a hover that already opened the menu, so only keyboard/touch toggles.
                onClick={(e) => setOpen((o) => ((e.nativeEvent as PointerEvent).pointerType === 'mouse' ? true : !o))}
                className="inline-flex items-center gap-1 min-h-[44px] whitespace-nowrap text-[15px] font-medium text-slate-300 hover:text-white aria-expanded:text-white transition-colors cursor-pointer"
            >
                {label}
                <IconChevronDown size={15} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            {/* pt-3 bridges the gap so the pointer can travel to the panel. */}
            <div id={id} hidden={!open} className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                <ul className="m-0 p-2 list-none w-[340px] rounded-2xl bg-brand-ink-2 border border-white/10 shadow-2xl shadow-black/40">
                    {items.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="block rounded-xl px-4 py-3 hover:bg-white/[0.07] focus-visible:bg-white/[0.07] transition-colors"
                            >
                                <span className="block font-bold text-white text-[15px]">{item.label}</span>
                                <span className="block mt-0.5 text-sm leading-snug text-slate-400">{item.description}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
