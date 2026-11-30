import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Sparkles,
} from 'lucide-react';
import { DurationOption, Treatment, treatments } from '../data/treatments';
import { Button } from './Button';

interface TimeSlot {
  time: string;
  period: 'Morning' | 'Afternoon' | 'Evening';
  available: boolean;
}

const STEPS = [
  { number: 1, label: 'Treatment' },
  { number: 2, label: 'Duration' },
  { number: 3, label: 'Date' },
  { number: 4, label: 'Time' },
  { number: 5, label: 'Details' },
  { number: 6, label: 'Review' },
  { number: 7, label: 'Confirmed' },
];

function toLocalIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getUpcomingDates(count = 14): { iso: string; dayShort: string; dateNum: string; monthShort: string; fullLabel: string }[] {
  const result = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = toLocalIsoDate(d);
    result.push({
      iso,
      dayShort: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      dateNum: d.toLocaleDateString('en-US', { day: '2-digit' }),
      monthShort: d.toLocaleDateString('en-US', { month: 'short' }),
      fullLabel: d.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    });
  }
  return result;
}

function getTimeSlotsForDate(dateIso: string, treatmentId: string): TimeSlot[] {
  const baseTimes: { time: string; period: 'Morning' | 'Afternoon' | 'Evening' }[] = [
    { time: '09:30 AM', period: 'Morning' },
    { time: '11:00 AM', period: 'Morning' },
    { time: '12:30 PM', period: 'Afternoon' },
    { time: '02:00 PM', period: 'Afternoon' },
    { time: '03:30 PM', period: 'Afternoon' },
    { time: '05:00 PM', period: 'Evening' },
    { time: '06:30 PM', period: 'Evening' },
    { time: '07:45 PM', period: 'Evening' },
  ];

  // Deterministic availability simulation per date + treatment so realistic slots appear reserved
  const seed = dateIso.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + treatmentId.length;
  return baseTimes.map((slot, idx) => {
    const isReserved = (seed + idx * 3) % 4 === 0 || (treatmentId === 'couples' && idx === 1);
    return {
      ...slot,
      available: !isReserved,
    };
  });
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

export function BookingForm() {
  const [searchParams] = useSearchParams();
  const prefersReduced = useReducedMotion();
  const upcomingDates = useMemo(() => getUpcomingDates(14), []);

  const initialTreatmentSlug = searchParams.get('treatment');
  const initialDurationParam = Number(searchParams.get('duration'));

  const initialTreatment =
    treatments.find((t) => t.slug === initialTreatmentSlug) ?? treatments[0];
  const initialDuration =
    initialTreatment.durations.find((d) => d.minutes === initialDurationParam) ??
    initialTreatment.durations[0];

  const [step, setStep] = useState<number>(initialTreatmentSlug ? 2 : 1);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment>(initialTreatment);
  const [selectedDuration, setSelectedDuration] = useState<DurationOption>(initialDuration);
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDates[1]?.iso ?? upcomingDates[0].iso);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [bookingRef, setBookingRef] = useState('');

  const timeSlots = useMemo(
    () => getTimeSlotsForDate(selectedDate, selectedTreatment.id),
    [selectedDate, selectedTreatment.id]
  );

  // Reset selectedTime if the slot becomes unavailable on date/treatment change
  useEffect(() => {
    if (selectedTime) {
      const stillOpen = timeSlots.find((s) => s.time === selectedTime && s.available);
      if (!stillOpen) {
        setSelectedTime('');
      }
    }
  }, [timeSlots, selectedTime]);

  const handleSelectTreatment = (treatment: Treatment) => {
    setSelectedTreatment(treatment);
    setSelectedDuration(treatment.durations[0]);
  };

  const validateDetails = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 8–15 digit phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (step === 4 && !selectedTime) return;
    if (step === 5 && !validateDetails()) return;
    setStep((s) => Math.min(7, s + 1));
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const goBack = () => {
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const confirmDemoBooking = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setBookingRef(`AUR-${new Date().getFullYear()}-${randomCode}`);
    setStep(7);
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedTime('');
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrors({});
    setBookingRef('');
  };

  const formattedSelectedDate = useMemo(() => {
    const match = upcomingDates.find((d) => d.iso === selectedDate);
    if (match) return match.fullLabel;
    const parsed = new Date(`${selectedDate}T00:00:00`);
    return isNaN(parsed.getTime())
      ? selectedDate
      : parsed.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
  }, [selectedDate, upcomingDates]);

  const minDateIso = upcomingDates[0].iso;

  return (
    <div className="space-y-10">
      {/* Stepper Progress Bar */}
      <nav aria-label="Booking progress" className="border-b border-espresso/12 pb-6">
        <ol className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {STEPS.map((item) => {
            const isActive = step === item.number;
            const isCompleted = step > item.number;
            const canJump = item.number < step && step < 7;

            return (
              <li key={item.number}>
                <button
                  type="button"
                  disabled={!canJump}
                  onClick={() => canJump && setStep(item.number)}
                  className={`flex w-full flex-col items-start border-t-2 pt-2.5 text-left transition-colors ${
                    isActive
                      ? 'border-espresso text-espresso'
                      : isCompleted
                      ? 'border-gold text-espresso cursor-pointer hover:text-gold'
                      : 'border-espresso/15 text-espresso-muted/60 cursor-default'
                  }`}
                >
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em]">
                    0{item.number}
                  </span>
                  <span className="mt-0.5 font-sans text-xs font-medium truncate w-full">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Main Step Area */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                    Step 1 of 6
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Select Your Treatment
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {treatments.map((t) => {
                    const isSelected = t.id === selectedTreatment.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleSelectTreatment(t)}
                        className={`group flex flex-col border text-left transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'border-espresso bg-cream/65 shadow-sm'
                            : 'border-espresso/15 bg-ivory hover:border-gold'
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
                          <img
                            src={t.image}
                            alt={t.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          {isSelected && (
                            <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center bg-espresso text-ivory">
                              <Check className="h-4 w-4" />
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                              {t.category}
                            </p>
                            <h3 className="mt-1 font-serif text-2xl font-normal text-espresso">
                              {t.name}
                            </h3>
                            <p className="mt-1.5 font-sans text-xs font-light leading-relaxed text-espresso-muted">
                              {t.shortDescription}
                            </p>
                          </div>
                          <div className="mt-4 flex items-center justify-between border-t border-espresso/10 pt-3 font-sans text-xs">
                            <span className="text-espresso-muted">{t.durationSummary}</span>
                            <span className="font-medium text-espresso">
                              From {t.startingPriceFormatted}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={goNext} variant="primary" size="lg" withArrow>
                    Continue to Duration
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                    Step 2 of 6
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Choose Session Duration
                  </h2>
                  <p className="mt-2 font-sans text-sm font-light text-espresso-muted">
                    Tailor how long you wish to remain inside your private suite for{' '}
                    <span className="font-normal text-espresso">{selectedTreatment.name}</span>.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {selectedTreatment.durations.map((dur) => {
                    const active = dur.minutes === selectedDuration.minutes;
                    return (
                      <button
                        key={dur.minutes}
                        type="button"
                        onClick={() => setSelectedDuration(dur)}
                        className={`flex flex-col justify-between border p-6 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-espresso bg-cream/70'
                            : 'border-espresso/15 bg-ivory hover:border-gold'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.2em] text-olive">
                              <Clock className="h-3.5 w-3.5 text-gold" />
                              {dur.minutes} Minutes
                            </span>
                            <h3 className="mt-2 font-serif text-2xl font-normal text-espresso">
                              {dur.label}
                            </h3>
                          </div>
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center border ${
                              active
                                ? 'border-espresso bg-espresso text-ivory'
                                : 'border-espresso/25 text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <div className="mt-6 border-t border-espresso/10 pt-4 flex items-baseline justify-between">
                          <span className="font-sans text-xs text-espresso-muted">
                            Includes tea ritual & consultation
                          </span>
                          <span className="font-serif text-2xl text-espresso">
                            {dur.priceFormatted}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <Button onClick={goBack} variant="secondary" size="md">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button onClick={goNext} variant="primary" size="lg" withArrow>
                    Select Date
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                    Step 3 of 6
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Select a Date
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-7">
                  {upcomingDates.map((d) => {
                    const active = selectedDate === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(d.iso)}
                        className={`flex flex-col items-center border px-3 py-4 text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-espresso bg-espresso text-ivory'
                            : 'border-espresso/15 bg-ivory text-espresso hover:border-gold'
                        }`}
                      >
                        <span
                          className={`font-sans text-[10px] uppercase tracking-[0.2em] ${
                            active ? 'text-beige' : 'text-olive'
                          }`}
                        >
                          {d.dayShort}
                        </span>
                        <span className="mt-1 font-serif text-2xl font-normal">{d.dateNum}</span>
                        <span className="font-sans text-[11px] opacity-80">{d.monthShort}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="border border-espresso/12 bg-cream/45 p-5">
                  <label
                    htmlFor="booking-custom-date"
                    className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                  >
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    Or pick another future date
                  </label>
                  <input
                    id="booking-custom-date"
                    type="date"
                    min={minDateIso}
                    value={selectedDate}
                    onChange={(e) => {
                      if (e.target.value) setSelectedDate(e.target.value);
                    }}
                    className="mt-3 w-full max-w-xs border border-espresso/25 bg-ivory px-4 py-2.5 font-sans text-sm text-espresso focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-4">
                  <Button onClick={goBack} variant="secondary" size="md">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button onClick={goNext} variant="primary" size="lg" withArrow>
                    View Open Time Slots
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                    Step 4 of 6
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Select Available Time
                  </h2>
                  <p className="mt-2 font-sans text-sm font-light text-espresso-muted">
                    Showing suite openings for{' '}
                    <span className="font-normal text-espresso">{formattedSelectedDate}</span>. Reserved slots are disabled.
                  </p>
                </div>

                {(['Morning', 'Afternoon', 'Evening'] as const).map((period) => {
                  const slots = timeSlots.filter((s) => s.period === period);
                  return (
                    <div key={period} className="space-y-3">
                      <h3 className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                        {period}
                      </h3>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {slots.map((slot) => {
                          const active = selectedTime === slot.time;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => slot.available && setSelectedTime(slot.time)}
                              className={`flex flex-col items-start border px-4 py-3.5 text-left transition-colors ${
                                !slot.available
                                  ? 'border-espresso/10 bg-cream/50 text-espresso-muted/45 line-through cursor-not-allowed'
                                  : active
                                  ? 'border-espresso bg-espresso text-ivory cursor-pointer'
                                  : 'border-espresso/15 bg-ivory text-espresso hover:border-gold cursor-pointer'
                              }`}
                            >
                              <span className="font-sans text-sm font-medium">{slot.time}</span>
                              <span
                                className={`mt-0.5 font-sans text-[10px] uppercase tracking-[0.18em] ${
                                  !slot.available
                                    ? 'text-espresso-muted/60 no-underline'
                                    : active
                                    ? 'text-beige'
                                    : 'text-olive'
                                }`}
                              >
                                {slot.available ? 'Available' : 'Reserved'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {!selectedTime && (
                  <p className="font-sans text-xs text-espresso-muted">
                    Please choose an available suite time above to continue.
                  </p>
                )}

                <div className="flex items-center justify-between pt-4">
                  <Button onClick={goBack} variant="secondary" size="md">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button
                    onClick={goNext}
                    disabled={!selectedTime}
                    variant="primary"
                    size="lg"
                    withArrow
                  >
                    Enter Guest Details
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step-5"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                    Step 5 of 6
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Your Contact & Comfort Notes
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-full-name"
                      className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                    >
                      Full Name <span className="text-gold">*</span>
                    </label>
                    <input
                      id="guest-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Aarav Kapoor"
                      className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-espresso-muted/50 focus:outline-none ${
                        errors.fullName ? 'border-red-700' : 'border-espresso/20 focus:border-gold'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                    >
                      Phone Number <span className="text-gold">*</span>
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 98450 00000"
                      className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-espresso-muted/50 focus:outline-none ${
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
                      htmlFor="guest-email"
                      className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                    >
                      Email Address <span className="text-gold">*</span>
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="aarav@example.com"
                      className={`mt-2 w-full border bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-espresso-muted/50 focus:outline-none ${
                        errors.email ? 'border-red-700' : 'border-espresso/20 focus:border-gold'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-800">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-notes"
                      className="block font-sans text-xs uppercase tracking-[0.2em] text-espresso"
                    >
                      Optional Preferences & Notes
                    </label>
                    <textarea
                      id="guest-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred pressure, therapist request, allergies, or celebratory occasion..."
                      className="mt-2 w-full border border-espresso/20 bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-espresso-muted/50 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <Button onClick={goBack} variant="secondary" size="md">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button onClick={goNext} variant="primary" size="lg" withArrow>
                    Review Reservation
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step-6"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-olive">
                    Step 6 of 6
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Review Your Sanctuary Session
                  </h2>
                </div>

                <div className="border border-espresso/15 bg-cream/45 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col gap-4 border-b border-espresso/12 pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                        Selected Ritual
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-espresso">
                        {selectedTreatment.name}
                      </h3>
                      <p className="mt-0.5 font-sans text-xs text-espresso-muted">
                        {selectedDuration.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="self-start font-sans text-[11px] uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 border-b border-espresso/12 pb-5 sm:grid-cols-2">
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                        Date & Time
                      </p>
                      <p className="mt-1 font-sans text-sm text-espresso">{formattedSelectedDate}</p>
                      <p className="font-sans text-sm font-medium text-espresso">{selectedTime}</p>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline cursor-pointer"
                      >
                        Edit Slot
                      </button>
                    </div>

                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                        Guest Details
                      </p>
                      <p className="mt-1 font-sans text-sm font-medium text-espresso">{fullName}</p>
                      <p className="font-sans text-xs text-espresso-muted">{phone}</p>
                      <p className="font-sans text-xs text-espresso-muted">{email}</p>
                      <button
                        type="button"
                        onClick={() => setStep(5)}
                        className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>

                  {notes.trim() && (
                    <div className="border-b border-espresso/12 pb-5">
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                        Comfort Notes
                      </p>
                      <p className="mt-1 font-sans text-sm font-light text-espresso">{notes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-sans text-xs uppercase tracking-[0.22em] text-espresso">
                      Total Payable at Sanctuary
                    </span>
                    <span className="font-serif text-3xl text-espresso">
                      {selectedDuration.priceFormatted}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 border border-gold/45 bg-ivory p-4 text-xs font-light leading-relaxed text-espresso-muted">
                  <Info className="h-4 w-4 shrink-0 text-gold mt-0.5" />
                  <p>
                    <strong className="font-medium text-espresso">Interactive Frontend Preview:</strong>{' '}
                    Submitting generates a realistic confirmation preview inside your browser. Connecting a live backend (calendar engine, guest SMS/email alerts, and payment processor) enables real suite holds.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Button onClick={goBack} variant="secondary" size="md">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </Button>
                  <Button onClick={confirmDemoBooking} variant="primary" size="lg" withArrow>
                    Preview Reservation Confirmation
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div
                key="step-7"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="border border-espresso/15 bg-ivory p-7 sm:p-10 space-y-7"
              >
                <div className="flex items-center gap-3 text-olive">
                  <span className="flex h-10 w-10 items-center justify-center border border-gold bg-cream text-espresso">
                    <Sparkles className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-olive">
                      Demo Booking Summary Ready
                    </p>
                    <p className="font-sans text-xs text-espresso-muted">
                      Reference ID: <span className="font-medium text-espresso">{bookingRef}</span>
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-3xl font-light text-espresso sm:text-4xl">
                    Your Calm Preview, {fullName.split(' ')[0]}.
                  </h2>
                  <p className="mt-2 font-sans text-sm font-light leading-relaxed text-espresso-muted">
                    Below is your complete reservation summary for{' '}
                    <span className="font-normal text-espresso">{selectedTreatment.name}</span>.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 border-y border-espresso/12 py-6 sm:grid-cols-3">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                      Date
                    </p>
                    <p className="mt-1 font-sans text-sm text-espresso">{formattedSelectedDate}</p>
                  </div>
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                      Suite Time
                    </p>
                    <p className="mt-1 font-sans text-sm text-espresso">
                      {selectedTime} ({selectedDuration.minutes} min)
                    </p>
                  </div>
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-olive">
                      Total Estimate
                    </p>
                    <p className="mt-1 font-serif text-2xl text-espresso">
                      {selectedDuration.priceFormatted}
                    </p>
                  </div>
                </div>

                <div className="border border-olive/35 bg-cream/60 p-5 space-y-2">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-espresso">
                    Prototype Notice — What Backend Integration Adds
                  </p>
                  <p className="font-sans text-xs font-light leading-relaxed text-espresso-muted">
                    This screen demonstrates the complete frontend reservation state and is not transmitted to a live spa desk. In production, this submission connects to: (1) a real-time therapist and treatment-room availability API, (2) automated WhatsApp / email confirmations to <span className="text-espresso">{email}</span>, and (3) optional UPI/card deposit checkout.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button onClick={resetBooking} variant="secondary" size="md">
                    Book Another Session
                  </Button>
                  <Link
                    to="/treatments"
                    className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-espresso hover:text-gold"
                  >
                    Explore All Treatments <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sticky Reservation Summary Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="border border-espresso/15 bg-cream/45 p-6 sm:p-7 space-y-5">
            <div className="border-b border-espresso/12 pb-4">
              <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-olive">
                Booking Summary
              </p>
              <h3 className="mt-1 font-serif text-2xl font-normal text-espresso">
                {selectedTreatment.name}
              </h3>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden bg-cream">
              <img
                src={selectedTreatment.image}
                alt={selectedTreatment.name}
                className="h-full w-full object-cover"
              />
            </div>

            <dl className="space-y-3 border-b border-espresso/12 pb-5 font-sans text-xs">
              <div className="flex justify-between gap-4">
                <dt className="uppercase tracking-[0.18em] text-espresso-muted">Duration</dt>
                <dd className="font-medium text-espresso">{selectedDuration.minutes} Minutes</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="uppercase tracking-[0.18em] text-espresso-muted">Date</dt>
                <dd className="text-right text-espresso">{formattedSelectedDate}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="uppercase tracking-[0.18em] text-espresso-muted">Time</dt>
                <dd className="text-espresso">{selectedTime || 'Pending selection'}</dd>
              </div>
              {fullName && (
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.18em] text-espresso-muted">Guest</dt>
                  <dd className="text-espresso">{fullName}</dd>
                </div>
              )}
            </dl>

            <div className="flex items-baseline justify-between">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-olive">
                Session Total
              </span>
              <span className="font-serif text-3xl text-espresso">
                {selectedDuration.priceFormatted}
              </span>
            </div>

            <p className="font-sans text-[11px] font-light leading-relaxed text-espresso-muted">
              Includes pre-session herbal infusion, private suite preparation, and organic linen robes.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
