import React from 'react';
import Head from 'next/head';
import { Container } from '../components/Container';
import { Eyebrow } from '../components/Eyebrow';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from '../data/site';

// DRAFT privacy text, written from what the site actually loads today.
// [TO CONFIRM] Ferhan to check before this goes live, especially the Grona line.
const TITLE = 'Privacy | Ferhan Sahin';
const DESCRIPTION = 'What this website collects, and how to get in touch about your data.';
const URL = `${SITE_URL}/privacy/`;

export default function Privacy() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:site_name" content="Ferhan Sahin" />
        <meta property="og:locale" content="en_GB" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />
      </Head>
      <div className="min-h-screen bg-white text-gray-900">
        <SiteHeader />
        <main>
          <Container className="pt-14 pb-16 sm:pt-20 sm:pb-24">
            <Eyebrow>Privacy</Eyebrow>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Privacy</h1>
            <div className="mt-8 max-w-3xl space-y-8 leading-relaxed text-gray-700">
              <p className="text-sm text-gray-600">Last updated: [TO CONFIRM: date]</p>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Who runs this site</h2>
                <p className="mt-2">
                  Ferhan Sahin, a growth marketer based in Lisbon. You can reach me at{' '}
                  <a className="font-semibold text-indigo-700 underline" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">What this site collects</h2>
                <p className="mt-2">This site has no forms and no accounts.</p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="font-semibold text-gray-900">Hosting:</strong> the site is hosted on Cloudflare,
                    which processes technical data such as your IP address to deliver and protect the site.
                  </li>
                  <li>
                    <strong className="font-semibold text-gray-900">Grona:</strong> the site loads a script from
                    Grona. [TO CONFIRM: what Grona collects and why]
                  </li>
                  <li>
                    <strong className="font-semibold text-gray-900">Booking a call:</strong> the &ldquo;Book a
                    call&rdquo; buttons open Calendly, where Calendly&apos;s own privacy policy applies.
                  </li>
                  <li>
                    <strong className="font-semibold text-gray-900">Email:</strong> if you email me, I use your
                    details only to reply.
                  </li>
                </ul>
              </section>
              <section>
                <h2 className="text-xl font-bold text-gray-900">Your rights</h2>
                <p className="mt-2">
                  You can ask to see, correct or delete any personal data I hold about you. Email me and I&apos;ll
                  reply as soon as I can.
                </p>
              </section>
            </div>
          </Container>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
