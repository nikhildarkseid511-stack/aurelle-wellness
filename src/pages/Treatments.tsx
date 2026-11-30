import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { spaImages } from '../assets';
import { Hero } from '../components/Hero';
import {
  PageTransition,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';
import { TreatmentCard } from '../components/TreatmentCard';
import { Treatment, treatments } from '../data/treatments';

type FilterCategory = 'All' | Treatment['category'];

const categories: FilterCategory[] = [
  'All',
  'Relaxation',
  'Therapeutic',
  'Botanical & Thermal',
  'Focused',
  'Couples',
];

const moodSelections = [
  {
    id: 'mental-fatigue',
    prompt: 'Overwhelmed & seeking deep calm',
    recommendationSlug: 'aromatherapy',
    note: 'Pure botanical essential oils + sweeping lymphatic strokes quiet mental chatter.',
  },
  {
    id: 'muscle-knots',
    prompt: 'Carrying shoulder, neck, or back knots',
    recommendationSlug: 'deep-tissue',
    note: 'Slow myofascial release targets deeply held postural tension.',
  },
  {
    id: 'express-reset',
    prompt: 'Short on time between meetings',
    recommendationSlug: 'head-neck',
    note: '30 or 45 minutes focused purely on scalp, jaw, neck, and upper trapezius.',
  },
  {
    id: 'shared-escape',
    prompt: 'Celebrating or resting together',
    recommendationSlug: 'couples',
    note: 'Private candlelit suite for two with individualized oils and tea.',
  },
];

export function Treatments() {
  useDocumentMeta(
    'Treatments — Aurelle Wellness',
    'Explore Swedish relaxation, deep tissue therapy, aromatherapy, hot stone rituals, upper-body focus, and couples wellness experiences.'
  );

  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [activeMoodId, setActiveMoodId] = useState<string>(moodSelections[0].id);

  const filteredTreatments =
    selectedCategory === 'All'
      ? treatments
      : treatments.filter((t) => t.category === selectedCategory);

  const activeMood = moodSelections.find((m) => m.id === activeMoodId) ?? moodSelections[0];
  const recommendedTreatment = treatments.find((t) => t.slug === activeMood.recommendationSlug);

  return (
    <PageTransition>
      <Hero
        kicker="Treatment Menu"
        headline="Treatments Designed Around You"
        subtitle="Six signature bodywork rituals crafted for physical recovery, thermal stillness, and sensory restoration."
        image={spaImages.spaReception}
        imageAlt="Minimalist sunlit sanctuary corridor with stone basin and sheer linen drapes"
      />

      {/* Filter & Treatment Grid */}
      <section className="border-b border-espresso/10 bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <SectionKicker>Six Curated Rituals</SectionKicker>
              <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                Filter by Intention
              </h2>
            </div>

            <div role="tablist" aria-label="Filter treatments by category" className="flex flex-wrap gap-2">
              {categories.map((cat) => {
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
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredTreatments.map((treatment, idx) => (
              <Reveal key={treatment.id} delay={idx * 0.06}>
                <TreatmentCard treatment={treatment} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Treatment Selector + Comparison Table */}
      <section className="bg-cream/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 space-y-16">
          {/* Guided Selector */}
          <Reveal className="grid grid-cols-1 gap-10 border border-espresso/12 bg-ivory p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionKicker>Personal Guidance</SectionKicker>
              <h2 className="font-serif text-3xl font-light text-espresso sm:text-4xl">
                Unsure Which Ritual Fits Today?
              </h2>
              <p className="font-sans text-sm font-light leading-relaxed text-espresso-muted">
                Choose how your body feels right now and see the treatment our lead therapists recommend first.
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 pt-2">
                {moodSelections.map((m) => {
                  const active = m.id === activeMoodId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMoodId(m.id)}
                      className={`border p-3.5 text-left font-sans text-xs leading-snug transition-colors cursor-pointer ${
                        active
                          ? 'border-espresso bg-espresso text-ivory'
                          : 'border-espresso/20 bg-ivory text-espresso hover:border-gold'
                      }`}
                    >
                      {m.prompt}
                    </button>
                  );
                })}
              </div>
            </div>

            {recommendedTreatment && (
              <div className="lg:col-span-6 border border-espresso/12 bg-cream/40 p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.24em] text-olive">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  Recommended Match
                </div>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <img
                    src={recommendedTreatment.image}
                    alt={recommendedTreatment.name}
                    className="h-28 w-full object-cover sm:w-36 shrink-0"
                  />
                  <div>
                    <h3 className="font-serif text-2xl text-espresso">
                      {recommendedTreatment.name}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs font-light leading-relaxed text-espresso-muted">
                      {activeMood.note}
                    </p>
                    <p className="mt-2 font-sans text-xs font-medium text-espresso">
                      {recommendedTreatment.durationSummary} · From{' '}
                      {recommendedTreatment.startingPriceFormatted}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 border-t border-espresso/10 pt-4">
                  <Link
                    to={`/services/${recommendedTreatment.slug}`}
                    className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-espresso hover:text-gold"
                  >
                    Read Ritual Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/booking?treatment=${recommendedTreatment.slug}`}
                    className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-gold hover:text-espresso"
                  >
                    Reserve This Session →
                  </Link>
                </div>
              </div>
            )}
          </Reveal>

          {/* Architectural Comparison Matrix */}
          <Reveal>
            <div className="mb-8">
              <SectionKicker>At a Glance</SectionKicker>
              <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                Treatment Comparison
              </h2>
            </div>

            <div className="overflow-x-auto border border-espresso/12 bg-ivory">
              <table className="w-full min-w-[720px] text-left font-sans text-sm">
                <thead className="border-b border-espresso/12 bg-cream/60 text-[11px] uppercase tracking-[0.2em] text-olive">
                  <tr>
                    <th className="px-6 py-4 font-medium">Treatment</th>
                    <th className="px-6 py-4 font-medium">Pressure</th>
                    <th className="px-6 py-4 font-medium">Primary Focus</th>
                    <th className="px-6 py-4 font-medium">Duration</th>
                    <th className="px-6 py-4 font-medium">Tariff</th>
                    <th className="px-6 py-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/10">
                  {treatments.map((t) => (
                    <tr key={t.id} className="transition-colors hover:bg-cream/30">
                      <td className="px-6 py-4 font-serif text-lg text-espresso">
                        <Link to={`/services/${t.slug}`} className="hover:text-gold">
                          {t.name}
                        </Link>
                      </td>
                      <td className="px-6 py-4 text-xs text-espresso-muted">{t.pressureLevel}</td>
                      <td className="px-6 py-4 text-xs text-espresso-muted">{t.focusArea}</td>
                      <td className="px-6 py-4 text-xs text-espresso">{t.durationSummary}</td>
                      <td className="px-6 py-4 text-xs font-medium text-espresso">
                        {t.durations.map((d) => d.priceFormatted).join(' / ')}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/booking?treatment=${t.slug}`}
                          className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold hover:text-espresso"
                        >
                          Book →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
