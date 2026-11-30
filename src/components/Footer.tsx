import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/site';

type LegalDoc = 'privacy' | 'terms' | null;

export function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="border-t border-espresso/12 bg-espresso text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Brand & Newsletter */}
            <div className="lg:col-span-5 space-y-6">
              <BrandLogo variant="light" size="md" />
              <p className="max-w-sm font-serif text-xl italic text-beige">
                “{siteConfig.tagline}”
              </p>
              <p className="max-w-md font-sans text-sm font-light leading-relaxed text-cream/75">
                A boutique architectural sanctuary dedicated to unhurried bodywork, natural botanicals, and restorative stillness.
              </p>

              <div className="pt-2">
                <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-beige">
                  Seasonal Notes & Quiet Openings
                </p>
                {subscribed ? (
                  <div className="mt-3 flex items-center gap-2.5 border border-gold/40 bg-ivory/5 px-4 py-3 text-xs text-cream">
                    <Check className="h-4 w-4 text-gold shrink-0" />
                    <span>
                      Subscribed (demo preview). In production, this connects to your newsletter service.
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} noValidate className="mt-3 flex flex-col sm:flex-row gap-2.5 max-w-md">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address for Aurelle Journal
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="your@email.com"
                      className="w-full border border-ivory/20 bg-ivory/5 px-4 py-2.5 text-sm text-ivory placeholder:text-cream/45 focus:border-gold focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 border border-gold bg-gold px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-espresso transition-colors hover:bg-beige cursor-pointer"
                    >
                      Join
                    </button>
                  </form>
                )}
                {newsletterError && (
                  <p className="mt-2 text-xs text-beige" role="alert">
                    {newsletterError}
                  </p>
                )}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-sans text-[11px] uppercase tracking-[0.24em] text-gold">
                Sanctuary
              </h2>
              <ul className="space-y-2.5 font-sans text-sm font-light text-cream/80">
                <li>
                  <Link to="/" className="transition-colors hover:text-ivory">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/treatments" className="transition-colors hover:text-ivory">
                    Treatments
                  </Link>
                </li>
                <li>
                  <Link to="/experience" className="transition-colors hover:text-ivory">
                    The Experience
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-ivory">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="transition-colors hover:text-ivory">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="transition-colors hover:text-ivory">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Hours */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-sans text-[11px] uppercase tracking-[0.24em] text-gold">
                Visit & Hours
              </h2>
              <div className="space-y-3 font-sans text-sm font-light text-cream/80">
                <p>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </p>
                <p>
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-ivory transition-colors">
                    {siteConfig.phone}
                  </a>
                  <br />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-ivory transition-colors">
                    {siteConfig.email}
                  </a>
                </p>
                <div className="pt-1 text-xs text-cream/65 space-y-1">
                  {siteConfig.hours.map((h) => (
                    <p key={h.days}>
                      <span className="text-cream/90">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Connect & Reserve */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-sans text-[11px] uppercase tracking-[0.24em] text-gold">
                Reserve
              </h2>
              <ul className="space-y-2.5 font-sans text-sm font-light text-cream/80">
                <li>
                  <Link to="/booking" className="transition-colors hover:text-ivory">
                    Book a Session
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-ivory">
                    Concierge Contact
                  </Link>
                </li>
                {siteConfig.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-ivory"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Demo Disclosure */}
          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-ivory/12 pt-8 text-xs text-cream/60 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Aurelle Wellness. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="underline-offset-4 hover:text-ivory hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="underline-offset-4 hover:text-ivory hover:underline cursor-pointer"
              >
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/70 p-6 backdrop-blur-xs"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="max-h-[80vh] w-full max-w-xl overflow-y-auto border border-beige bg-ivory p-8 text-espresso shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-espresso/12 pb-4">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-olive">
                  Aurelle Sanctuary Governance
                </p>
                <h3 className="mt-1 font-serif text-3xl font-light">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal dialog"
                className="border border-espresso/20 p-2 text-espresso hover:bg-cream cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {legalDoc === 'privacy' ? (
              <div className="mt-5 space-y-4 font-sans text-sm font-light leading-relaxed text-espresso-muted">
                <p>
                  Aurelle Wellness respects your privacy and tranquility. Consultation notes, comfort preferences, and contact information collected during reservations are used strictly to tailor your treatment and communicate appointment updates.
                </p>
                <p>
                  In this interactive website demonstration, form inputs (booking details, newsletter signups, and inquiries) remain solely inside your browser session and are not transmitted to external servers.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 font-sans text-sm font-light leading-relaxed text-espresso-muted">
                <p>
                  Appointments may be rescheduled or cancelled without charge up to 6 hours prior to your reserved time. Please arrive 15 minutes early to preserve your full treatment duration.
                </p>
                <p>
                  All massage modalities offered are non-medical wellness therapies designed for relaxation and muscular ease. Please share any medical conditions prior to treatment. Booking confirmations displayed in this prototype are for demonstration purposes.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
