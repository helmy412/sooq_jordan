'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef } from 'react';

export function NavbarFilter({ label, parameter, allLabel, options }: {
  label: string;
  parameter: 'category' | 'governorate';
  allLabel: string;
  options: { slug: string; nameAr: string }[];
}) {
  const router = useRouter();
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const close = () => {
    if (menu.current) menu.current.open = false;
  };
  return (
    <details ref={menu} className="group relative"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={event => {
        if (event.key === 'Escape' && menu.current?.open) {
          close();
          summary.current?.focus();
        }
      }}
    >
      <summary ref={summary} className="flex cursor-pointer list-none items-center gap-1.5 whitespace-nowrap hover:text-white [&::-webkit-details-marker]:hidden">
        {label}
        <span aria-hidden="true" className="size-1.5 rotate-45 border-b border-r border-current group-open:-rotate-[135deg]" />
      </summary>
      <ul className="absolute start-0 top-full z-10 mt-2 min-w-36 max-h-[55vh] overflow-auto rounded-xl border border-line bg-surface p-1 text-xs text-content shadow-lg">
        {[{ slug: '', nameAr: allLabel }, ...options].map(option => (
          <li key={option.slug}>
            <Link
              href={option.slug ? `/?${parameter}=${encodeURIComponent(option.slug)}#vehicles` : '/#vehicles'}
              prefetch={false}
              onClick={event => {
                close();
                if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
                  window.location.pathname !== '/') return;
                event.preventDefault();
                const query = new URLSearchParams(window.location.search);
                if (option.slug) query.set(parameter, option.slug);
                else query.delete(parameter);
                const search = query.toString();
                router.push(`/${search ? `?${search}` : ''}#vehicles`);
              }}
              className="block whitespace-nowrap rounded-lg px-3 py-2 hover:bg-brand-50 focus-visible:bg-brand-50"
            >{option.nameAr}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
