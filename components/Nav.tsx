'use client';

import { useEffect, useRef, useState } from 'react';
import { contact } from '@/content/site';

const links = [
  ['#services', 'Services'],
  ['#approach', 'How he works'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="wordmark" href="#top">Jayanath Jinadasa</a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="btn btn-small" href={contact.whatsapp} target="_blank" rel="noopener">Message on WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}
