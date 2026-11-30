import { spaImages } from '../assets';
import { Button } from '../components/Button';
import { GalleryGrid } from '../components/GalleryGrid';
import { Hero } from '../components/Hero';
import {
  PageTransition,
  ParallaxFrame,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';
import { galleryItems } from '../data/gallery';

const motionStudies = [
  {
    title: 'Sunlight Through Belgian Linen',
    detail: 'Slow morning glare softening over limestone corridors.',
    image: spaImages.heroSanctuary,
  },
  {
    title: 'Heated Basalt & Botanical Steam',
    detail: 'Thermal stillness prepared immediately before session arrival.',
    image: spaImages.hotStone,
  },
  {
    title: 'Candlelit Couples Suite',
    detail: 'Twin walnut tables resting in beeswax amber light.',
    image: spaImages.couplesSuite,
  },
];

export function Gallery() {
  useDocumentMeta(
    'Sanctuary Gallery — Aurelle Wellness',
    'Explore visual studies of Aurelle Wellness treatment rooms, sunlit travertine interiors, botanical oils, and therapeutic bodywork.'
  );

  return (
    <PageTransition>
      <Hero
        kicker="Visual Archive"
        headline="Inside the Aurelle Sanctuary"
        subtitle="A study of warm stone, filtered morning daylight, pure essential botanicals, and quiet private suites."
        image={spaImages.couplesSuite}
        imageAlt="Private candlelit wellness suite with twin beds and warm organic textures"
      />

      <section className="border-b border-espresso/10 bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal className="mb-10 max-w-2xl">
            <SectionKicker>Curated Photography</SectionKicker>
            <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
              Spaces, Rituals & Materials
            </h2>
            <p className="mt-3 font-sans text-sm font-light leading-relaxed text-espresso-muted">
              Select any photograph to inspect full-screen architectural and tactile details.
            </p>
          </Reveal>

          <GalleryGrid items={galleryItems} />
        </div>
      </section>

      {/* Atmospheric Motion Studies (Ken Burns / Subtle Daylight Panning) */}
      <section className="border-b border-espresso/10 bg-cream/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionKicker>Ambient Motion Studies</SectionKicker>
              <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                Quiet Movement & Natural Light
              </h2>
            </div>
            <Button to="/booking" variant="primary" size="md" withArrow>
              Experience In Person
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {motionStudies.map((study, idx) => (
              <Reveal key={study.title} delay={idx * 0.08}>
                <div className="border border-espresso/12 bg-ivory p-4">
                  <ParallaxFrame
                    src={study.image}
                    alt={study.title}
                    className="aspect-[16/10] w-full"
                    ambientMotion
                    sunlightShimmer
                  />
                  <div className="pt-4">
                    <h3 className="font-serif text-xl text-espresso">{study.title}</h3>
                    <p className="mt-1 font-sans text-xs font-light text-espresso-muted">
                      {study.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
