import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { Treatment } from '../data/treatments';
import { Button } from './Button';

interface TreatmentCardProps {
  treatment: Treatment;
  compact?: boolean;
}

export function TreatmentCard({ treatment, compact = false }: TreatmentCardProps) {
  return (
    <article className="group flex h-full flex-col border border-espresso/12 bg-ivory transition-colors duration-500 hover:border-gold/70">
      <Link
        to={`/services/${treatment.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-cream"
      >
        <img
          src={treatment.image}
          alt={treatment.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40"
        />
        <span className="absolute left-4 top-4 border border-ivory/35 bg-espresso/65 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.22em] text-ivory backdrop-blur-xs">
          {treatment.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-olive">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold" strokeWidth={1.5} />
              {treatment.durationSummary}
            </span>
            <span className="text-espresso font-medium">From {treatment.startingPriceFormatted}</span>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-espresso sm:text-[1.7rem]">
            <Link
              to={`/services/${treatment.slug}`}
              className="transition-colors duration-300 hover:text-gold"
            >
              {treatment.name}
            </Link>
          </h3>

          <p className="mt-2.5 font-sans text-sm font-light leading-relaxed text-espresso-muted">
            {treatment.shortDescription}
          </p>

          {!compact && (
            <div className="mt-4 border-t border-espresso/10 pt-3.5 text-xs text-espresso-muted space-y-1">
              <p>
                <span className="uppercase tracking-[0.16em] text-espresso/75">Options:</span>{' '}
                {treatment.durations.map((d) => `${d.minutes}m (${d.priceFormatted})`).join(' · ')}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <Button to={`/services/${treatment.slug}`} variant="secondary" size="sm" className="flex-1">
            Learn More
          </Button>
          <Button
            to={`/booking?treatment=${treatment.slug}`}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            Book Now
          </Button>
        </div>
      </div>
    </article>
  );
}
