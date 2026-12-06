import React from 'react';
import Link from 'next/link';
import { Container } from './Container';
import { CONTACT_EMAIL, CONTACT_LINKEDIN } from '../data/site';

export const SiteFooter: React.FC = () => (
  <footer className="border-t border-stone-200 bg-cream">
    <Container className="flex flex-col items-center justify-between gap-4 py-8 text-sm text-stone-600 sm:flex-row">
      <p>© {new Date().getFullYear()} Ferhan Sahin · Lisbon</p>
      <div className="flex items-center gap-5">
        <Link href="/privacy/" className="hover:text-stone-900">Privacy</Link>
        <a href={CONTACT_LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-stone-900">LinkedIn</a>
        <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-stone-900">Email</a>
      </div>
    </Container>
  </footer>
);
