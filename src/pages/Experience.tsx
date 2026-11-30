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

const journeyStages = [
  {
    step: '01',
    title: 'Welcome & Consultation',
    subtitle: 'Leaving the street behind',
    description:
      'Step across travertine thresholds into warm limewash silence. You are welcomed with a chilled towel and warm hibiscus-ginger infusion while sharing sleep patterns, stress points, and comfort preferences.',
    image: spaImages.spaReception,
    imageAlt: 'Sunlit Aurelle Wellness reception passage with sheer linen curtains',
  },
  {
    step: '02',
    title: 'Personalized Treatment Selection',
    subtitle: 'Botanicals & pressure mapped to today',
    description:
      'Sample three small-batch cold-pressed oil blends on ceramic scent stones and confirm your ideal pressure gradient—whether steady myofascial work or featherlight lymphatic calm.',
    image: spaImages.botanicalDroplet,
    imageAlt: 'Golden essential oil droplet falling into amber botanical bottle',
  },
  {
    step: '03',
    title: 'Private Treatment Environment',
    subtitle: 'Your own sound-insulated suite',
    description:
      'Enter an acoustically hushed room warmed to your preference, dressed in breathable organic Belgian linen, flickering beeswax candlelight, and zero ambient distractions.',
    image: spaImages.candleSanctuary,
    imageAlt: 'Private candlelit suite with travertine plinths and oak cabinetry',
  },
  {
    step: '04',
    title: 'The Treatment Experience',
    subtitle: 'Breath-paced restorative bodywork',
    description:
      'Your therapist guides three slow breaths before beginning unbroken, intentional bodywork. Every stroke adapts silently to muscle tone without intrusive chatter.',
    image: spaImages.swedishMassage,
    imageAlt: 'Therapist performing unhurried therapeutic back massage on draped guest',
  },
  {
    step: '05',
    title: 'Post-Treatment Relaxation',
    subtitle: 'Zero rush back to reality',
    description:
      'When your session concludes, linger quietly on our cushioned relaxation daybeds with artisanal herbal tea, warm roasted almonds, and muted natural daylight.',
    image: spaImages.relaxationLounge,
    imageAlt: 'Serene linen-draped lounge bathed in soft afternoon sunlight',
  },
  {
    step: '06',
    title: 'Personalized Aftercare Suggestions',
    subtitle: 'Carrying stillness home',
    description:
      'Leave with simple hydration rituals, desk posture stretches, or evening essential-oil notes tailored to the tension patterns your therapist observed.',
    image: spaImages.naturalTextures,
    imageAlt: 'Travertine stone tray with fresh olive botanicals and organic linen',
  },
];

export function Experience() {
  useDocumentMeta(
    'The Experience — Aurelle Wellness',
    'Walk through all six stages of an Aurelle Wellness visit—from herbal consultation and botanical matching to post-treatment lounge stillness.'
  );

  return (
    <PageTransition>
      <Hero
        kicker="The Guest Journey"
        headline="Six Quiet Movements From Arrival to Renewal"
        subtitle="Every minute inside Aurelle is choreographed so your body releases tension smoothly—without rush, noise, or friction."
        image={spaImages.relaxationLounge}
        imageAlt="Softly lit linen sanctuary room with warm oak and beeswax glow"
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="space-y-24 sm:space-y-32">
            {journeyStages.map((stage, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={stage.step}>
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                      <ParallaxFrame
                        src={stage.image}
                        alt={stage.imageAlt}
                        className="aspect-[4/3] w-full border border-espresso/12"
                        sunlightShimmer={idx % 2 === 0}
                      />
                    </div>

                    <div className={`lg:col-span-6 ${reversed ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                      <div className="flex items-center gap-4">
                        <span className="font-serif text-4xl font-light text-gold">
                          {stage.step}
                        </span>
                        <span className="h-px flex-1 bg-espresso/15" aria-hidden="true" />
                        <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-olive">
                          {stage.subtitle}
                        </span>
                      </div>

                      <h2 className="mt-5 font-serif text-3xl font-light text-espresso sm:text-4xl">
                        {stage.title}
                      </h2>
                      <p className="mt-4 font-sans text-base font-light leading-relaxed text-espresso-muted">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-espresso/10 bg-cream/45 py-20 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <div className="flex justify-center">
            <SectionKicker>Begin Your Visit</SectionKicker>
          </div>
          <h2 className="mt-4 font-serif text-4xl font-light text-espresso sm:text-5xl">
            Step Inside the Sanctuary
          </h2>
          <p className="mt-4 font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
            Explore our six signature treatments or reserve an upcoming suite directly online.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/booking" variant="primary" size="lg" withArrow>
              Book Your Session
            </Button>
            <Button to="/treatments" variant="secondary" size="lg">
              Explore Treatments
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
