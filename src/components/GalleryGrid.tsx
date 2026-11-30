import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../data/gallery';

const categories: GalleryCategory[] = [
  'All',
  'Spa Interiors',
  'Treatment Rooms',
  'Therapist Work',
  'Oils & Botanicals',
  'Relaxation Areas',
];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter gallery by space or detail"
        className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-espresso/12 pb-6"
      >
        {categories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`border px-4 py-2 font-sans text-[11px] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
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

      {/* Responsive Masonry Columns */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {filtered.map((item, idx) => (
          <motion.figure
            key={item.id}
            layout={!prefersReduced}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.25) }}
            className="break-inside-avoid border border-espresso/12 bg-ivory p-3 transition-colors duration-300 hover:border-gold"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title} fullscreen`}
              className="group relative block w-full overflow-hidden bg-cream text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={`${item.title} — ${item.caption}`}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-espresso/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-ivory">
                  Expand Image
                </span>
                <Maximize2 className="h-4 w-4 text-ivory" strokeWidth={1.5} />
              </div>
            </button>
            <figcaption className="px-2 pb-2 pt-4">
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                {item.category}
              </p>
              <h3 className="mt-1 font-serif text-xl font-normal text-espresso">{item.title}</h3>
              <p className="mt-1 font-sans text-xs font-light leading-relaxed text-espresso-muted">
                {item.caption}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-espresso/95 p-4 text-ivory backdrop-blur-sm sm:p-8"
          >
            <div className="flex items-center justify-between">
              <div className="font-sans text-[11px] uppercase tracking-[0.24em] text-beige">
                {lightboxIndex + 1} / {filtered.length} · {currentItem.category}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen image"
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div
              className="relative mx-auto flex max-h-[74vh] max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="max-h-[72vh] w-auto max-w-full border border-ivory/15 object-contain shadow-2xl"
              />
            </div>

            <div
              className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-4 sm:flex-row sm:items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="font-serif text-2xl font-light text-ivory">{currentItem.title}</h4>
                <p className="mt-1 font-sans text-xs font-light text-cream/75">
                  {currentItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
