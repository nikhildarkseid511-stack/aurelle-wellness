import { Link } from 'react-router-dom';
import { Award, Droplets, HeartHandshake, ShieldCheck, Sparkles, Wind } from 'lucide-react';
import { spaImages } from '../assets';
import { Button } from '../components/Button';
import { Hero } from '../components/Hero';
import {
  PageTransition,
  ParallaxFrame,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';
import { TestimonialCard } from '../components/TestimonialCard';
import { TreatmentCard } from '../components/TreatmentCard';
import { testimonials } from '../data/testimonials';
import { treatments } from '../data/treatments';

const signatureTreatments = treatments.slice(0, 4);

const pillars = [
  {
    icon: Award,
    title: 'Certified & Experienced Therapists',
    description:
      'Every practitioner brings over 1,200 hours of clinical and holistic bodywork training with quiet intuitive precision.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Treatments',
    description:
      'Pressure, thermal warmth, bolsters, and botanical aromas are tailored before your hands-on session begins.',
  },
  {
    icon: Droplets,
    title: 'Premium Natural Oils',
    description:
      'Small-batch cold-pressed jojoba, sweet almond, and steam-distilled essential oils free from synthetic fragrance.',
  },
  {
    icon: Wind,
    title: 'Calm Private Rooms',
    description:
      'Acoustically hushed suites finished in honed travertine, raw Belgian linen, and warm architectural oak.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Environment',
    description:
      'Freshly laundered organic linens, sanitized volcanic basalt stones, and calm clinical-grade suite turnover.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized Wellness Experience',
    description:
      'Unhurried 15-minute buffers between guests mean your arrival, herbal tea, and awakening never feel rushed.',
  },
];

export function Home() {
  useDocumentMeta(
    'AURELLE WELLNESS — Restore Your Body. Quiet Your Mind.',
    'A luxury boutique massage and wellness sanctuary offering Swedish relaxation, deep tissue therapy, aromatherapy, and hot stone rituals.'
  );

  return (
    <PageTransition>
      {/* 1. HERO */}
      <Hero
        height="full"
        kicker="Aurelle Wellness Sanctuary"
        headline="Find Your Balance. Feel Renewed."
        subtitle="An architectural sanctuary for unhurried therapeutic massage, cold-pressed botanicals, and quiet nervous-system restoration."
        image={spaImages.heroSanctuary}
        imageAlt="Sunlit Aurelle Wellness luxury spa atrium with travertine stone, sheer cream linen curtains, and indoor reflection pool"
        primaryCta={{ label: 'Explore Treatments', to: '/treatments' }}
        secondaryCta={{ label: 'Book Your Experience', to: '/booking' }}
        showScrollCue
      />

      {/* 2. INTRODUCTION */}
      <section id="sanctuary-intro" className="scroll-mt-20 border-b border-espresso/10 bg-ivory py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <ParallaxFrame
                src={spaImages.reflectionPool}
                alt="Handcrafted ceramic vase with olive branches beside Aurelle Wellness reflection basin"
                className="aspect-[4/3] w-full border border-espresso/10"
                sunlightShimmer
              />
              <div className="mt-4 flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.22em] text-espresso-muted">
                <span>Travertine & Still Water</span>
                <span>01 / Philosophy</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 lg:pl-6">
            <SectionKicker>Mindful Restoration</SectionKicker>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.1] text-espresso sm:text-5xl">
              A space to reconnect with yourself.
            </h2>
            <p className="mt-6 font-sans text-base font-light leading-relaxed text-espresso-muted">
              Modern life moves at a pace your nervous system was never designed to sustain. Aurelle Wellness bridges boutique architectural calm with evidence-informed therapeutic bodywork—creating an unhurried pause between city demands.
            </p>
            <p className="mt-4 font-sans text-base font-light leading-relaxed text-espresso-muted">
              From warm herbal infusions on arrival to slow, breath-paced massage strokes inside private sound-insulated suites, every detail exists to soften tension and restore physical clarity.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button to="/about" variant="secondary" withArrow>
                Our Story & Philosophy
              </Button>
              <Link
                to="/experience"
                className="font-sans text-xs uppercase tracking-[0.2em] text-espresso underline-offset-8 hover:text-gold hover:underline"
              >
                Walk Through the Journey
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SIGNATURE TREATMENTS */}
      <section className="border-b border-espresso/10 bg-cream/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionKicker>Curated Menu</SectionKicker>
              <h2 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl">
                Signature Treatments
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="font-sans text-sm font-light leading-relaxed text-espresso-muted">
                Thoughtfully paced 60- to 90-minute bodywork rituals designed around stillness, muscular release, and botanical nourishment.
              </p>
              <Link
                to="/treatments"
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.22em] text-espresso transition-colors hover:text-gold"
              >
                View All Six Treatments →
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {signatureTreatments.map((treatment, idx) => (
              <Reveal key={treatment.id} delay={idx * 0.08}>
                <TreatmentCard treatment={treatment} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH EXPERIENCE SECTION */}
      <section className="relative overflow-hidden bg-espresso text-ivory">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[380px] lg:col-span-7 lg:min-h-[600px]">
            <ParallaxFrame
              src={spaImages.couplesSuite}
              alt="Candlelit private wellness suite with twin oak tables, organic linen, and warm beeswax candlelight"
              className="h-full w-full"
              ambientMotion
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-espresso/60 hidden lg:block"
            />
          </div>

          <Reveal className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:col-span-5 lg:px-14 lg:py-24">
            <SectionKicker light>Sensory Architecture</SectionKicker>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.12] text-ivory sm:text-5xl">
              Unhurried rituals shaped by light, stone, and silence.
            </h2>
            <p className="mt-6 font-sans text-sm font-light leading-relaxed text-cream/80 sm:text-base">
              Every suite is proportioned like a quiet residence rather than a clinical corridor. Warm limewash plaster absorbs harsh echoes, beeswax candles cast a low amber glow, and organic linen softens the boundary between posture and rest.
            </p>
            <ul className="mt-7 space-y-3 border-t border-ivory/15 pt-6 font-sans text-xs uppercase tracking-[0.2em] text-beige">
              <li>01 · Warm Herbal Arrival Consultation</li>
              <li>02 · Bespoke Botanical Oil & Pressure Matching</li>
              <li>03 · Private Tea Lounge Post-Treatment Stillness</li>
            </ul>
            <div className="mt-9">
              <Button to="/experience" variant="ivory" size="lg" withArrow>
                Discover The Experience
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="border-b border-espresso/10 bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <SectionKicker>The Aurelle Standard</SectionKicker>
              <h2 className="font-serif text-4xl font-light leading-[1.1] text-espresso sm:text-5xl">
                Quiet excellence in every touch and detail.
              </h2>
              <p className="font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
                True luxury is felt in what is absent: no rushed turnovers, no synthetic scents, no cold clinical rooms. Only considered care.
              </p>
              <div className="pt-2">
                <ParallaxFrame
                  src={spaImages.naturalTextures}
                  alt="Travertine tray, raw Belgian linen, and olive botanicals in morning light"
                  className="aspect-[4/3] w-full border border-espresso/12"
                />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={idx * 0.06}>
                    <div className="flex h-full flex-col justify-between border border-espresso/12 bg-cream/30 p-7 transition-colors duration-300 hover:border-gold">
                      <div>
                        <span className="inline-flex h-10 w-10 items-center justify-center border border-espresso/15 bg-ivory text-gold">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <h3 className="mt-5 font-serif text-2xl font-normal text-espresso">
                          {pillar.title}
                        </h3>
                        <p className="mt-2.5 font-sans text-sm font-light leading-relaxed text-espresso-muted">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="border-b border-espresso/10 bg-cream/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionKicker>Guest Reflections</SectionKicker>
              <h2 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl">
                Words After Stillness
              </h2>
            </div>
            <p className="font-sans text-xs font-light text-espresso-muted">
              Sample demonstration testimonials — structured for easy replacement with verified client reviews.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {testimonials.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 0.08}>
                <TestimonialCard testimonial={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="relative overflow-hidden bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
          <Reveal>
            <div className="flex justify-center">
              <SectionKicker>Reserve Stillness</SectionKicker>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-light leading-[1.1] text-espresso sm:text-6xl">
              Your moment of calm begins here.
            </h2>
            <p className="mx-auto mt-5 max-w-xl font-sans text-base font-light leading-relaxed text-espresso-muted">
              Select your preferred treatment, duration, and suite time online—or connect with our concierge for tailored recommendations.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button to="/booking" variant="primary" size="lg" withArrow>
                Book Your Session
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Speak With Concierge
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
