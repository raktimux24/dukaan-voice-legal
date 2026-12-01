'use client';

import { useEffect, useState } from 'react';

type Entry = { id: string; text: string };

/**
 * The contents rail beside a guide. It reads the article's own section headings,
 * so the same component serves hand-written and translated guides, and marks the
 * section being read.
 */
export function GuideToc({ label }: { label: string }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const headings = [...document.querySelectorAll<HTMLElement>('[data-guide-body] > section:not(.gd-cta):not(.gd-more) > h2')];
    headings.forEach((heading, index) => {
      heading.parentElement!.id ||= `section-${index + 1}`;
    });
    setEntries(headings.map((heading) => ({ id: heading.parentElement!.id, text: heading.textContent ?? '' })));
    if (!headings.length) return;
    setActive(headings[0].parentElement!.id);
    const observer = new IntersectionObserver((seen) => {
      const top = seen.filter((item) => item.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (top) setActive(top.target.id);
    }, { rootMargin: '-96px 0px -60% 0px' });
    headings.forEach((heading) => observer.observe(heading.parentElement!));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="gd-toc" aria-label={label}>
      <ol>
        {entries.map(({ id, text }) => <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{text}</a></li>)}
      </ol>
    </nav>
  );
}
