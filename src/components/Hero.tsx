import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from './Button';
import { SectionKicker } from './MotionPrimitives';

interface HeroProps {
  kicker?: string;
  headline: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  height?: 'full' | 'editorial';
  showScrollCue?: boolean;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export function Hero({
  kicker,
  headline,
  subtitle,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
  height = 'editorial',
  showScrollCue = false,
  align = 'left',
  children,
}: HeroProps) {
  const prefersReduced = useReducedMotion();
  const heightClass = height === 'full' ? 'min-h-[92vh] sm:min-h-screen' : 'min-h-[62vh] sm:min-h-[68vh]';

  return (
    <section
      className={`relative flex w-full items-end overflow-hidden bg-espresso text-ivory ${heightClass}`}
    >
      {/* Ambient cinematic motion layer (AI-generated still with smooth Ken Burns + sunlight drift) */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          className={`h-full w-full object-cover ${prefersReduced ? '' : 'animate-ken-burns'}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            prefersReduced ? '' : 'animate-sunlight-drift'
          } bg-[radial-gradient(circle_at_75%_25%,rgba(245,241,233,0.18),transparent_55%)]`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/40 to-espresso/30"
        />
      </div>

      <div
        className={`relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 sm:px-10 lg:px-14 lg:pb-24 ${
          align === 'center' ? 'text-center' : 'text-left'
        }`}
      >
        <div className={align === 'center' ? 'mx-auto max-w-3xl' : 'max-w-3xl'}>
          {kicker && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={`mb-5 ${align === 'center' ? 'flex justify-center' : ''}`}
            >
              <SectionKicker light>{kicker}</SectionKicker>
            </motion.div>
          )}

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl font-light leading-[1.06] tracking-tight text-ivory sm:text-6xl lg:text-[4.5rem]"
          >
            {headline}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`mt-6 max-w-xl font-sans text-base font-light leading-relaxed text-cream/90 sm:text-lg ${
                align === 'center' ? 'mx-auto' : ''
              }`}
            >
              {subtitle}
            </motion.p>
          )}

          {(primaryCta || secondaryCta) && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className={`mt-9 flex flex-wrap items-center gap-4 ${
                align === 'center' ? 'justify-center' : ''
              }`}
            >
              {primaryCta && (
                <Button to={primaryCta.to} variant="ivory" size="lg" withArrow>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button to={secondaryCta.to} variant="ivory-outline" size="lg">
                  {secondaryCta.label}
                </Button>
              )}
            </motion.div>
          )}

          {children}
        </div>
      </div>

      {showScrollCue && (
        <motion.a
          href="#sanctuary-intro"
          aria-label="Scroll to introduction"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute bottom-7 right-6 z-10 hidden items-center gap-2 font-sans text-[10px] uppercase tracking-[0.28em] text-cream/80 transition-colors hover:text-ivory sm:flex lg:right-14"
        >
          <span>Scroll</span>
          <ChevronDown
            className={`h-4 w-4 ${prefersReduced ? '' : 'animate-bounce'}`}
            strokeWidth={1.25}
          />
        </motion.a>
      )}
    </section>
  );
}
