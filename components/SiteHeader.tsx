import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Container } from './Container';
import { NavLink } from './NavLink';
import { CALENDLY_URL } from '../data/site';

const links: [string, string][] = [
  ['/#work', 'Work'],
  ['/#services', 'Services'],
  ['/#about', 'About'],
  ['/case-studies/', 'Case studies'],
];

const bookClass =
  'inline-flex items-center gap-2 rounded-full bg-stone-900 font-semibold text-white shadow hover:bg-black';

export const SiteHeader: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/70 bg-cream/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-semibold tracking-tight">
          Ferhan Sahin
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map(([href, label]) => (
            <NavLink key={href} href={href} label={label} />
          ))}
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className={`${bookClass} px-4 py-2 text-sm`}>
            Book a call <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
        {/* Mobile: the booking button stays visible next to the menu */}
        <div className="flex items-center gap-3 md:hidden">
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className={`${bookClass} px-3 py-1.5 text-xs`}>
            Book a call
          </a>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>
      {open && (
        <div className="border-t border-stone-200 bg-white md:hidden">
          <Container className="flex flex-col gap-4 py-4">
            {links.map(([href, label]) => (
              <NavLink key={href} href={href} label={label} onClick={() => setOpen(false)} />
            ))}
          </Container>
        </div>
      )}
    </header>
  );
};
