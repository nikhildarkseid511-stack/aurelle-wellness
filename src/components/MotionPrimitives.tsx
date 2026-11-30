import { ReactNode, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

export function PageTransition({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({ children, delay = 0, className = '', y = 24 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ambientMotion?: boolean;
  sunlightShimmer?: boolean;
  eager?: boolean;
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  ambientMotion = false,
  sunlightShimmer = false,
  eager = false,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-cream ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        style={{ y }}
        className={`h-[112%] w-full object-cover ${ambientMotion && !prefersReduced ? 'animate-ken-burns' : ''} ${imgClassName}`}
      />
      {sunlightShimmer && !prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-sunlight-drift bg-[radial-gradient(ellipse_at_70%_25%,rgba(245,241,233,0.28),transparent_62%)]"
        />
      )}
    </div>
  );
}

export function SectionKicker({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] ${
        light ? 'text-beige' : 'text-olive'
      }`}
    >
      <span className="h-px w-6 bg-gold/80" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
