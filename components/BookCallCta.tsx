import React from 'react';
import { ArrowRight, Linkedin, Mail } from 'lucide-react';
import { CALENDLY_URL, CONTACT_EMAIL, CONTACT_LINKEDIN } from '../data/site';

// The closing call to action, shared by the homepage and the case study pages.
export const BookCallCta: React.FC<{ id?: string }> = ({ id }) => (
  <section id={id} className="scroll-mt-24 rounded-3xl bg-stone-900 px-6 py-12 text-white sm:px-12 sm:py-16">
    <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
      Not sure what&apos;s working? Let&apos;s talk.
    </h2>
    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-300">
      Book a 30-minute call. I&apos;ll tell you at least one thing I&apos;d stop and one thing I&apos;d test,
      whether or not we end up working together.
    </p>
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-100"
      >
        Book a call <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="inline-flex items-center gap-2 rounded-full border border-stone-600 px-5 py-3 text-sm font-semibold text-white hover:border-stone-400"
      >
        Email me <Mail className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={CONTACT_LINKEDIN}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-stone-600 px-5 py-3 text-sm font-semibold text-white hover:border-stone-400"
      >
        LinkedIn <Linkedin className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </section>
);
