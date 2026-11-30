import { useState } from 'react';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import {
  PageTransition,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';
import { FAQItem, faqs } from '../data/faqs';

type FAQFilter = 'All' | FAQItem['category'];

const faqCategories: FAQFilter[] = [
  'All',
  'Booking & Arrival',
  'During Your Session',
  'Policies & Care',
];

export function FAQ() {
  useDocumentMeta(
    'Frequently Asked Questions — Aurelle Wellness',
    'Answers on booking massages, arrival timing, dress code, therapist requests, rescheduling, couples sessions, and payment options.'
  );

  const [selectedCategory, setSelectedCategory] = useState<FAQFilter>('All');

  const visibleFaqs =
    selectedCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === selectedCategory);

  return (
    <PageTransition>
      <section className="border-b border-espresso/10 bg-cream/40 pb-12 pt-32 sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <Reveal>
            <SectionKicker>Guest Etiquette & Care</SectionKicker>
            <h1 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
              Everything you need to know before stepping inside the sanctuary—from arrival grace periods to treatment preparation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div
            role="tablist"
            aria-label="Filter questions by topic"
            className="mb-10 flex flex-wrap gap-2"
          >
            {faqCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`border px-4 py-2 font-sans text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? 'border-espresso bg-espresso text-ivory'
                      : 'border-espresso/20 bg-transparent text-espresso-muted hover:border-espresso hover:text-espresso'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <Accordion items={visibleFaqs} />

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-espresso/15 bg-cream/45 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl text-espresso">Still Have a Question?</h2>
              <p className="mt-1 font-sans text-sm font-light text-espresso-muted">
                Our concierge team is happy to advise before you reserve.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/contact" variant="secondary" size="md">
                Ask Concierge
              </Button>
              <Button to="/booking" variant="primary" size="md" withArrow>
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
