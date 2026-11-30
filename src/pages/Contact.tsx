import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Button } from '../components/Button';
import {
  PageTransition,
  Reveal,
  SectionKicker,
  useDocumentMeta,
} from '../components/MotionPrimitives';
import { siteConfig } from '../data/site';
import { treatments } from '../data/treatments';

interface ContactErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function Contact() {
  useDocumentMeta(
    'Contact & Location — Aurelle Wellness',
    'Reach Aurelle Wellness concierge for tailored treatment recommendations, private bookings, studio hours, and directions.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTreatment, setPreferredTreatment] = useState(treatments[0].name);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    'Hello Aurelle Wellness concierge, I would like assistance planning a massage session.'
  )}`;

  return (
    <PageTransition>
      <section className="border-b border-espresso/10 bg-cream/40 pb-12 pt-32 sm:pb-16 sm:pt-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal>
            <SectionKicker>Concierge Desk</SectionKicker>
            <h1 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl lg:text-6xl">
              Connect With Our Sanctuary
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-espresso-muted sm:text-base">
              Whether inquiring about private couples suites, accessibility, or tailored session pairing, our desk responds with calm care.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-espresso/10 bg-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="border border-espresso/15 bg-ivory p-7 sm:p-10">
              <h2 className="font-serif text-3xl font-light text-espresso">Send a Note</h2>
              <p className="mt-2 font-sans text-xs font-light text-espresso-muted">
                Share your preferred treatment or question and our team will reply promptly.
              </p>

              {submitted ? (
                <div className="mt-8 space-y-5 border border-gold/50 bg-cream/50 p-7">
                  <div className="flex items-center gap-3 text-espresso">
                    <span className="flex h-9 w-9 items-center justify-center bg-espresso text-ivory">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-olive">
                        Inquiry Preview Logged
                      </p>
                      <h3 className="font-serif text-2xl">Thank you, {name}.</h3>
                    </div>
                  </div>
                  <p className="font-sans text-sm font-light leading-relaxed text-espresso-muted">
                    Your inquiry regarding <span className="text-espresso">{preferredTreatment}</span> has been validated in this frontend demo. Connect a form handler or CRM endpoint in production to dispatch notifications to your concierge inbox.
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                  >
                    Send Another Note
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                      >
                        Name <span className="text-gold">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your full name"
                        className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso focus:outline-none ${
                          errors.name ? 'border-red-700' : 'border-espresso/20 focus:border-gold'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                      >
                        Email <span className="text-gold">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso focus:outline-none ${
                          errors.email ? 'border-red-700' : 'border-espresso/20 focus:border-gold'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                      >
                        Phone <span className="text-gold">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98450 00000"
                        className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso focus:outline-none ${
                          errors.phone ? 'border-red-700' : 'border-espresso/20 focus:border-gold'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-treatment"
                        className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                      >
                        Preferred Treatment
                      </label>
                      <select
                        id="contact-treatment"
                        value={preferredTreatment}
                        onChange={(e) => setPreferredTreatment(e.target.value)}
                        className="mt-2 w-full border border-espresso/20 bg-ivory px-4 py-3 text-sm text-espresso focus:border-gold focus:outline-none"
                      >
                        {treatments.map((t) => (
                          <option key={t.id} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                        <option value="General Consultation">General Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                    >
                      Message <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Share preferred timing, questions, or special comfort requests..."
                      className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso focus:outline-none ${
                        errors.message ? 'border-red-700' : 'border-espresso/20 focus:border-gold'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <Button type="submit" variant="primary" size="lg" withArrow>
                    Send Inquiry
                  </Button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Sanctuary Details & WhatsApp CTA */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="border border-espresso/15 bg-cream/45 p-7 sm:p-8 space-y-6">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-olive">
                  Sanctuary Details (Demo Placeholders)
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light text-espresso">
                  Visit Aurelle Wellness
                </h2>
              </div>

              <div className="space-y-4 font-sans text-sm font-light text-espresso-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="font-normal text-espresso">{siteConfig.address.line1}</p>
                    <p>{siteConfig.address.line2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-espresso">
                    {siteConfig.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-espresso">
                    {siteConfig.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div className="space-y-1">
                    {siteConfig.hours.map((h) => (
                      <p key={h.days}>
                        <span className="text-espresso">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-espresso/12 pt-5 space-y-3">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Message Concierge on WhatsApp
                </Button>

                <div className="flex items-center justify-between pt-2 font-sans text-xs text-espresso-muted">
                  <span>Follow our studio</span>
                  <div className="flex gap-4">
                    {siteConfig.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="underline-offset-4 hover:text-espresso hover:underline"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 border border-espresso/12 bg-ivory p-4 text-xs font-light leading-relaxed text-espresso-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <p>{siteConfig.demoNotice}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Architectural Courtyard Map Section */}
      <section className="bg-cream/35 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionKicker>Location Guide</SectionKicker>
              <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                Courtyard Access & Arrival
              </h2>
            </div>
            <p className="font-sans text-xs font-light text-espresso-muted">
              Complimentary valet courtyard entry · Demo architectural map
            </p>
          </Reveal>

          <div className="overflow-hidden border border-espresso/15 bg-ivory p-4 sm:p-6">
            <svg
              viewBox="0 0 960 360"
              className="h-auto w-full bg-ivory"
              role="img"
              aria-label="Architectural street guide to 14 Lavelle Courtyard, Bengaluru"
            >
              <rect width="960" height="360" fill="#F5F1E9" />
              {/* Subtle city blocks */}
              <rect x="40" y="36" width="240" height="110" fill="#E9E1D5" />
              <rect x="330" y="36" width="260" height="110" fill="#E9E1D5" />
              <rect x="640" y="36" width="280" height="110" fill="#E9E1D5" />
              <rect x="40" y="200" width="240" height="120" fill="#E9E1D5" />
              <rect x="330" y="200" width="260" height="120" fill="#E9E1D5" />
              <rect x="640" y="200" width="280" height="120" fill="#E9E1D5" />

              {/* Roads */}
              <line x1="0" y1="173" x2="960" y2="173" stroke="#D3C2AC" strokeWidth="14" />
              <line x1="305" y1="0" x2="305" y2="360" stroke="#D3C2AC" strokeWidth="12" />
              <line x1="615" y1="0" x2="615" y2="360" stroke="#D3C2AC" strokeWidth="10" />

              {/* Courtyard Sanctuary Pin */}
              <rect x="405" y="198" width="120" height="72" fill="#29241F" />
              <circle cx="465" cy="173" r="14" fill="#B49A73" stroke="#F5F1E9" strokeWidth="3" />
              <circle cx="465" cy="173" r="4.5" fill="#29241F" />

              <text
                x="465"
                y="231"
                textAnchor="middle"
                fill="#F5F1E9"
                fontFamily="Cormorant Garamond, serif"
                fontSize="16"
                letterSpacing="2"
              >
                AURELLE
              </text>
              <text
                x="465"
                y="251"
                textAnchor="middle"
                fill="#D3C2AC"
                fontFamily="DM Sans, sans-serif"
                fontSize="9"
                letterSpacing="2"
              >
                14 LAVELLE COURTYARD
              </text>

              {/* Street Labels */}
              <text
                x="140"
                y="177"
                textAnchor="middle"
                fill="#5A5248"
                fontFamily="DM Sans, sans-serif"
                fontSize="10"
                letterSpacing="3"
              >
                LAVELLE ROAD
              </text>
              <text
                x="780"
                y="177"
                textAnchor="middle"
                fill="#5A5248"
                fontFamily="DM Sans, sans-serif"
                fontSize="10"
                letterSpacing="3"
              >
                VITTAL MALLYA RD
              </text>
              <text
                x="160"
                y="95"
                textAnchor="middle"
                fill="#777B65"
                fontFamily="DM Sans, sans-serif"
                fontSize="10"
                letterSpacing="2"
              >
                CUBBON PARK GARDENS
              </text>
            </svg>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
