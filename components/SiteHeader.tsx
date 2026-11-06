import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Container } from './Container';
import { NavLink } from './NavLink';
import { CALENDLY_URL } from '../data/site';

const links: [string, string][] = [
  ['/#work', 'Work'],
  ['/#services', 'Services'],
  ['/#method', 'Method'],
  ['/#about', 'About'],
  ['/#contact', 'Contact'],
];

export const SiteHeader: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200/70 bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Image
            src="/og-image.jpg"
            alt="Ferhan Sahin"
            width={24}
            height={24}
            className="h-6 w-6 rounded-lg object-cover"
          />
          <span>Ferhan Sahin</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([href, label]) => (
            <NavLink key={href} href={href} label={label} />
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-black"
          >
            Book a Call <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
        <button
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>
      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <Container className="flex flex-col gap-4 py-4">
            {links.map(([href, label]) => (
              <NavLink key={href} href={href} label={label} onClick={() => setOpen(false)} />
            ))}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-black"
              onClick={() => setOpen(false)}
            >
              Book a Call <ArrowRight className="h-4 w-4" />
            </a>
          </Container>
        </div>
      )}
    </header>
  );
};
