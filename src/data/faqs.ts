export interface FAQItem {
  id: string;
  category: 'Booking & Arrival' | 'During Your Session' | 'Policies & Care';
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: 'book-massage',
    category: 'Booking & Arrival',
    question: 'How do I book a massage?',
    answer:
      'You can reserve your session online through our interactive Booking page by selecting your treatment, duration, preferred date, and open suite slot. For bespoke requests or same-day availability, you may also message our concierge desk directly via phone or WhatsApp.',
  },
  {
    id: 'what-to-wear',
    category: 'During Your Session',
    question: 'What should I wear?',
    answer:
      'Arrive in whatever feels comfortable. Inside your private suite, we provide plush organic cotton robes, disposable spa briefs, and slippers. During full-body massages, you undress to your level of comfort and remain thoughtfully draped with warm Belgian linen at all times, exposing only the area being treated.',
  },
  {
    id: 'how-early',
    category: 'Booking & Arrival',
    question: 'How early should I arrive?',
    answer:
      'We encourage arriving 15 minutes before your scheduled session (20 minutes for Couples suites). This gives you unhurried time to enjoy warm botanical tea, complete your comfort intake, and settle into the quiet rhythm of the sanctuary without shaving minutes off your bodywork.',
  },
  {
    id: 'which-treatment',
    category: 'During Your Session',
    question: 'Which treatment should I choose?',
    answer:
      'Choose Swedish Relaxation or Aromatherapy if your priority is nervous-system calm, gentle touch, and better sleep. Opt for Deep Tissue or Hot Stone if you carry chronic shoulder, back, or athletic stiffness. Short on time? Our 30- or 45-minute Head, Neck & Shoulder Therapy targets screen fatigue directly.',
  },
  {
    id: 'specific-therapist',
    category: 'Booking & Arrival',
    question: 'Can I request a specific therapist?',
    answer:
      'Yes. You may note a preferred therapist or therapist gender preference in the booking notes field, and our concierge will match your reservation whenever schedules align.',
  },
  {
    id: 'reschedule',
    category: 'Policies & Care',
    question: 'What if I need to reschedule?',
    answer:
      'Plans shift—please let us know at least 6 hours prior to your reserved time so we can move your appointment seamlessly at no charge. Late cancellations inside 6 hours may incur a studio hold fee.',
  },
  {
    id: 'suitable-everyone',
    category: 'Policies & Care',
    question: 'Are massage treatments suitable for everyone?',
    answer:
      'Most guests benefit from therapeutic touch, though certain conditions require tailored care or medical clearance. Please inform us before booking if you are pregnant, recovering from recent surgery, managing high fever, acute inflammation, thrombosis, or severe skin sensitivity.',
  },
  {
    id: 'tell-therapist',
    category: 'During Your Session',
    question: 'What should I tell the therapist before my treatment?',
    answer:
      'Share areas of discomfort, recent injuries, fragrance sensitivities, temperature preferences, and whether you prefer complete silence or occasional pressure check-ins. Your session is paced entirely around your feedback.',
  },
  {
    id: 'couples-treatments',
    category: 'During Your Session',
    question: 'Do you offer couples treatments?',
    answer:
      'Yes. Our dedicated Couple’s Wellness Experience takes place in a serene private suite with twin walnut tables, two synchronized therapists, customized oil blends for each guest, and private post-treatment herbal tea.',
  },
  {
    id: 'payment-methods',
    category: 'Policies & Care',
    question: 'What payment methods are accepted?',
    answer:
      'At our physical sanctuary, we welcome UPI, major credit and debit cards, contactless payments, and Aurelle Wellness gift cards. Notice: our current website booking flow operates as an interactive studio preview without live payment processing.',
  },
];
