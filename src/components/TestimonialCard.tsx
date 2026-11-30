import { Testimonial } from '../data/testimonials';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-espresso/12 bg-ivory p-7 sm:p-9">
      <div>
        <div className="flex items-center justify-between border-b border-espresso/10 pb-4">
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-olive">
            {testimonial.treatment}
          </span>
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold">
            {testimonial.visitType}
          </span>
        </div>

        <blockquote className="mt-6 font-serif text-xl font-normal italic leading-relaxed text-espresso sm:text-[1.4rem]">
          “{testimonial.quote}”
        </blockquote>
      </div>

      <figcaption className="mt-8 border-t border-espresso/10 pt-4">
        <p className="font-sans text-sm font-medium text-espresso">{testimonial.author}</p>
        <p className="mt-0.5 font-sans text-xs font-light text-espresso-muted">{testimonial.role}</p>
      </figcaption>
    </figure>
  );
}
