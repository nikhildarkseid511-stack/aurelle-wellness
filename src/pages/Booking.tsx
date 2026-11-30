import { BookingForm } from '../components/BookingForm';
import {
  PageTransition,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';

export function Booking() {
  useDocumentMeta(
    'Book Your Session — Aurelle Wellness',
    'Reserve your luxury massage or couples wellness ritual online. Select treatment, duration, preferred date, and open suite slot.'
  );

  return (
    <PageTransition>
      <section className="border-b border-espresso/10 bg-cream/40 pb-12 pt-32 sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal>
            <SectionKicker>Suite Reservations</SectionKicker>
            <h1 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl lg:text-6xl">
              Reserve Your Moment of Calm
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
              Choose your preferred treatment, duration, and suite time below. Every reservation includes 15 minutes of unhurried arrival consultation and post-session herbal tea.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <BookingForm />
        </div>
      </section>
    </PageTransition>
  );
}
