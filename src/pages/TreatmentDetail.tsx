import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Clock, Droplets, Info, Sparkles } from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { Button } from '../components/Button';
import { Hero } from '../components/Hero';
import {
  PageTransition,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';
import { TreatmentCard } from '../components/TreatmentCard';
import { getTreatmentBySlug, treatments } from '../data/treatments';

export function TreatmentDetail() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = getTreatmentBySlug(slug);
  const [selectedMinutes, setSelectedMinutes] = useState<number>(
    treatment?.durations[0].minutes ?? 60
  );

  useEffect(() => {
    if (treatment) {
      setSelectedMinutes(treatment.durations[0].minutes);
    }
  }, [treatment]);

  useDocumentMeta(
    treatment ? `${treatment.name} — Aurelle Wellness` : 'Treatment Not Found — Aurelle Wellness',
    treatment
      ? treatment.shortDescription
      : 'Explore our signature massage and wellness rituals at Aurelle Wellness.'
  );

  if (!treatment) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-3xl px-6 pb-28 pt-40 text-center">
          <SectionKicker>Ritual Directory</SectionKicker>
          <h1 className="mt-4 font-serif text-4xl font-light text-espresso sm:text-5xl">
            Treatment Not Found
          </h1>
          <p className="mt-4 font-sans text-base font-light text-espresso-muted">
            The treatment page you requested could not be found. Browse our complete signature menu below.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/treatments" variant="primary" withArrow>
              View All Treatments
            </Button>
          </div>
        </section>
      </PageTransition>
    );
  }

  const activeDuration =
    treatment.durations.find((d) => d.minutes === selectedMinutes) ?? treatment.durations[0];

  const related = treatments.filter((t) => treatment.relatedSlugs.includes(t.slug));

  return (
    <PageTransition>
      <Hero
        kicker={treatment.category}
        headline={treatment.name}
        subtitle={treatment.tagline}
        image={treatment.heroImage}
        imageAlt={treatment.name}
      >
        <div className="mt-7 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.22em] text-beige">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold" />
            {treatment.durations.map((d) => `${d.minutes} min`).join(' / ')}
          </span>
          <span className="inline-flex items-center gap-2">
            <Droplets className="h-3.5 w-3.5 text-gold" />
            {treatment.oilBlend}
          </span>
        </div>
      </Hero>

      {/* Overview & Interactive Duration Selector */}
      <section className="border-b border-espresso/10 bg-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <Reveal className="lg:col-span-7 space-y-8">
            <div>
              <SectionKicker>The Ritual</SectionKicker>
              <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                Sensory Intention & Approach
              </h2>
              <p className="mt-5 font-sans text-base font-light leading-relaxed text-espresso-muted">
                {treatment.editorialDescription}
              </p>
            </div>

            <div className="border-t border-espresso/12 pt-8">
              <h3 className="font-serif text-2xl font-normal text-espresso">Key Benefits</h3>
              <ul className="mt-4 space-y-3">
                {treatment.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 font-sans text-sm font-light text-espresso-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Sticky Booking Card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border border-espresso/15 bg-cream/45 p-7 sm:p-9 lg:sticky lg:top-28 space-y-6">
              <div className="border-b border-espresso/12 pb-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-olive">
                  Select Session Length
                </p>
                <div className="mt-1 flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl text-espresso">{treatment.name}</h3>
                  <span className="font-serif text-3xl text-espresso">
                    {activeDuration.priceFormatted}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {treatment.durations.map((dur) => {
                  const active = dur.minutes === activeDuration.minutes;
                  return (
                    <button
                      key={dur.minutes}
                      type="button"
                      onClick={() => setSelectedMinutes(dur.minutes)}
                      className={`border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-espresso bg-espresso text-ivory'
                          : 'border-espresso/20 bg-ivory text-espresso hover:border-gold'
                      }`}
                    >
                      <span className="block font-sans text-xs font-medium uppercase tracking-[0.18em]">
                        {dur.minutes} Minutes
                      </span>
                      <span
                        className={`mt-1 block font-serif text-xl ${
                          active ? 'text-beige' : 'text-espresso'
                        }`}
                      >
                        {dur.priceFormatted}
                      </span>
                    </button>
                  );
                })}
              </div>

              <dl className="space-y-2.5 border-t border-espresso/12 pt-4 font-sans text-xs">
                <div className="flex justify-between">
                  <dt className="uppercase tracking-[0.18em] text-espresso-muted">Pressure</dt>
                  <dd className="text-espresso">{treatment.pressureLevel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="uppercase tracking-[0.18em] text-espresso-muted">Focus Area</dt>
                  <dd className="text-right text-espresso">{treatment.focusArea}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="uppercase tracking-[0.18em] text-espresso-muted">Infusion</dt>
                  <dd className="text-right text-espresso">{treatment.oilBlend}</dd>
                </div>
              </dl>

              <Button
                to={`/booking?treatment=${treatment.slug}&duration=${activeDuration.minutes}`}
                variant="primary"
                size="lg"
                withArrow
                className="w-full"
              >
                Book This Treatment
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What to Expect */}
      <section className="border-b border-espresso/10 bg-cream/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal>
            <SectionKicker>Session Flow</SectionKicker>
            <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
              What to Expect Inside Your Suite
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {treatment.whatToExpect.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="flex h-full flex-col border border-espresso/12 bg-ivory p-6">
                  <span className="font-serif text-3xl font-light text-gold">{item.step}</span>
                  <h3 className="mt-4 font-serif text-xl text-espresso">{item.title}</h3>
                  <p className="mt-2 font-sans text-xs font-light leading-relaxed text-espresso-muted">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Suitability, Considerations & Preparation */}
      <section className="border-b border-espresso/10 bg-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-3 lg:px-14">
          <Reveal className="border border-espresso/12 bg-cream/25 p-7 space-y-4">
            <div className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-olive">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Who It Suits
            </div>
            <h3 className="font-serif text-2xl text-espresso">Ideal For</h3>
            <ul className="space-y-2.5 font-sans text-sm font-light leading-relaxed text-espresso-muted">
              {treatment.suitableFor.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="border border-espresso/12 bg-cream/25 p-7 space-y-4">
            <div className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-olive">
              <Info className="h-3.5 w-3.5 text-gold" />
              Safety & Care
            </div>
            <h3 className="font-serif text-2xl text-espresso">Important Considerations</h3>
            <ul className="space-y-2.5 font-sans text-sm font-light leading-relaxed text-espresso-muted">
              {treatment.considerations.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16} className="border border-espresso/12 bg-cream/25 p-7 space-y-4">
            <div className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-olive">
              <Clock className="h-3.5 w-3.5 text-gold" />
              Before Arrival
            </div>
            <h3 className="font-serif text-2xl text-espresso">Preparation Guide</h3>
            <ul className="space-y-2.5 font-sans text-sm font-light leading-relaxed text-espresso-muted">
              {treatment.preparation.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Treatment FAQs */}
      <section className="border-b border-espresso/10 bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <Reveal>
            <SectionKicker>Clarifications</SectionKicker>
            <h2 className="mt-3 mb-8 font-serif text-3xl font-light text-espresso sm:text-4xl">
              Questions About {treatment.name}
            </h2>
            <Accordion items={treatment.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related Treatments */}
      <section className="bg-cream/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionKicker>Continue Exploring</SectionKicker>
              <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                Complementary Rituals
              </h2>
            </div>
            <Link
              to="/treatments"
              className="font-sans text-xs uppercase tracking-[0.2em] text-espresso hover:text-gold"
            >
              View Complete Menu →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((item) => (
              <TreatmentCard key={item.id} treatment={item} compact />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
