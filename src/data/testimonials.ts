export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  treatment: string;
  visitType: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'From the moment the linen curtains closed out the city traffic, time seemed to slow down. My therapist checked pressure softly once and then delivered the quietest, most restorative ninety minutes I have experienced all year.',
    author: 'Rhea Deshmukh',
    role: 'Architect · Bengaluru (Sample Guest)',
    treatment: '90-Min Swedish Relaxation Massage',
    visitType: 'Demo Reflection',
  },
  {
    id: 't2',
    quote:
      'Most deep tissue sessions feel rushed or clinical. At Aurelle, the warm compresses and unhurried breathing cues allowed my shoulders to actually let go. Even the herbal tea afterward felt intentional.',
    author: 'Vikramaditya Nair',
    role: 'Product Lead · Indiranagar (Sample Guest)',
    treatment: '60-Min Deep Tissue Massage',
    visitType: 'Demo Reflection',
  },
  {
    id: 't3',
    quote:
      'We booked the Couple’s Wellness Experience for our anniversary morning. Two separate blends, synchronized therapists, beeswax candlelight, and zero forced small talk—it felt like checking into a serene boutique hotel for three hours.',
    author: 'Nandini & Kabir Mehta',
    role: 'Couples Suite Guests (Sample Guest)',
    treatment: "90-Min Couple's Wellness Experience",
    visitType: 'Demo Reflection',
  },
];
