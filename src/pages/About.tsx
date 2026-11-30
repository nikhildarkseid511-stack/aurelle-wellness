import { Award, ShieldCheck, Sparkles } from 'lucide-react';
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

const practitioners = [
  {
    name: 'Ananya Verma',
    title: 'Lead Holistic Bodywork Therapist (Sample Profile)',
    experience: '9 Years Experience · CIDESCO & Neuromuscular Certified',
    specialty:
      'Known for unhurried Swedish-to-deep transitions and restoring sleep quality for chronically overworked professionals.',
    image: spaImages.therapistAnanya,
  },
  {
    name: 'Meera Krishnan',
    title: 'Cranial, Cervical & Upper-Body Specialist (Sample Profile)',
    experience: '7 Years Experience · Myofascial & Trigger-Point Diploma',
    specialty:
      'Focuses on tension headaches, TMJ release, and gentle cervical traction using rhythmic, breath-guided touch.',
    image: spaImages.therapistMeera,
  },
  {
    name: 'Aurelle Botanical Lab',
    title: 'Small-Batch Aromatherapy Formulation',
    experience: 'Cold-Pressed Jojoba · Steam-Distilled Essential Oils',
    specialty:
      'Every infusion is blended immediately prior to your ritual from single-origin Roman chamomile, vetiver, and eucalyptus.',
    image: spaImages.botanicalDroplet,
  },
];

const standards = [
  {
    icon: Award,
    title: 'Accredited Training',
    detail:
      'Practitioners complete over 1,200 hours in anatomy, lymphatic flow, and trauma-informed tactile communication.',
  },
  {
    icon: ShieldCheck,
    title: 'Clinical Hygiene Protocols',
    detail:
      'Single-use organic linen turnovers, heated stone sanitization between sessions, and filtered fresh-air ventilation.',
  },
  {
    icon: Sparkles,
    title: 'Bespoke Pacing',
    detail:
      'A 15-minute quiet buffer surrounds every appointment so therapists prepare fresh blends without hurry.',
  },
];

export function About() {
  useDocumentMeta(
    'About Us — Aurelle Wellness',
    'Discover Aurelle Wellness’s architectural philosophy, certified therapeutic practitioners, hygiene standards, and commitment to quiet restoration.'
  );

  return (
    <PageTransition>
      <Hero
        kicker="Our Sanctuary Story"
        headline="Restorative Touch Built on Architectural Stillness"
        subtitle="Born from the belief that recovery should feel quiet, unhurried, and deeply personal—never clinical or transactional."
        image={spaImages.heroSanctuary}
        imageAlt="Aurelle Wellness sunlit atrium with travertine flooring and indoor reflection pool"
      />

      {/* Philosophy & Brand Story */}
      <section className="border-b border-espresso/10 bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:px-14">
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionKicker>Our Philosophy</SectionKicker>
            <h2 className="font-serif text-4xl font-light leading-[1.12] text-espresso sm:text-5xl">
              We treat stillness as a form of craft.
            </h2>
            <p className="font-sans text-base font-light leading-relaxed text-espresso-muted">
              Aurelle Wellness began with a simple frustration: most urban spas felt either overly commercial and rushed, or cold and clinical. We envisioned a quieter third place—shaped by natural limestone, unbleached Belgian linen, and therapeutic rigor.
            </p>
            <p className="font-sans text-base font-light leading-relaxed text-espresso-muted">
              Our approach honors both physiology and atmosphere. Soft architectural light lowers visual cortisol before your therapist even places a hand on your shoulders, allowing muscles to release naturally without bracing.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ParallaxFrame
              src={spaImages.reflectionPool}
              alt="Still indoor water feature and stoneware vessel inside Aurelle Wellness"
              className="aspect-[4/3] w-full border border-espresso/12"
              sunlightShimmer
            />
          </Reveal>
        </div>
      </section>

      {/* Meet Our Therapists & Craft */}
      <section className="border-b border-espresso/10 bg-cream/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal className="max-w-2xl">
            <SectionKicker>Practitioners & Craft</SectionKicker>
            <h2 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl">
              Guided by Experienced Hands
            </h2>
            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
              Our team pairs anatomical mastery with deep respect for quiet personal space. (Sample studio team showcase.)
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {practitioners.map((person, idx) => (
              <Reveal key={person.name} delay={idx * 0.08}>
                <article className="flex h-full flex-col border border-espresso/12 bg-ivory">
                  <div className="aspect-square w-full overflow-hidden bg-cream">
                    <img
                      src={person.image}
                      alt={person.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                        {person.experience}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl text-espresso">{person.name}</h3>
                      <p className="mt-0.5 font-sans text-xs font-medium text-gold">
                        {person.title}
                      </p>
                      <p className="mt-4 font-sans text-sm font-light leading-relaxed text-espresso-muted">
                        {person.specialty}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Treatment Environment */}
      <section className="border-b border-espresso/10 bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:px-14">
          <Reveal className="lg:col-span-5">
            <ParallaxFrame
              src={spaImages.candleSanctuary}
              alt="Private treatment room with glowing beeswax candles on travertine pedestals"
              className="aspect-[3/4] w-full border border-espresso/12"
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
            <div>
              <SectionKicker>Environment & Standards</SectionKicker>
              <h2 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl">
                Comfort, Hygiene & Quiet Personalization
              </h2>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-espresso-muted">
                Every detail—from heated oak tables to unbleached linens and pure botanical dilutions—is governed by strict sanctuary protocols.
              </p>
            </div>

            <div className="space-y-5">
              {standards.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="flex items-start gap-4 border border-espresso/12 bg-cream/30 p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-espresso/15 bg-ivory text-gold">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-espresso">{s.title}</h3>
                      <p className="mt-1 font-sans text-sm font-light leading-relaxed text-espresso-muted">
                        {s.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Button to="/booking" variant="primary" size="lg" withArrow>
                Reserve Your Visit
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
