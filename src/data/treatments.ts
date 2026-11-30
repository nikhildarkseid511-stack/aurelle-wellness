export interface DurationOption {
  minutes: number;
  price: number;
  priceFormatted: string;
  label: string;
}

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: 'Relaxation' | 'Therapeutic' | 'Botanical & Thermal' | 'Focused' | 'Couples';
  tagline: string;
  shortDescription: string;
  editorialDescription: string;
  image: string;
  heroImage: string;
  durations: DurationOption[];
  startingPriceFormatted: string;
  durationSummary: string;
  pressureLevel: 'Gentle to Medium' | 'Medium to Firm' | 'Firm & Targeted' | 'Customizable';
  focusArea: string;
  oilBlend: string;
  benefits: string[];
  whatToExpect: {
    step: string;
    title: string;
    detail: string;
  }[];
  suitableFor: string[];
  considerations: string[];
  preparation: string[];
  faqs: TreatmentFAQ[];
  relatedSlugs: string[];
}

import { spaImages } from '../assets';

export const treatments: Treatment[] = [
  {
    id: 'swedish-massage',
    slug: 'swedish-massage',
    name: 'Swedish Relaxation Massage',
    category: 'Relaxation',
    tagline: 'Unwind the nervous system through unhurried, rhythmic touch.',
    shortDescription:
      'A gentle full-body massage designed to encourage relaxation and reduce everyday tension.',
    editorialDescription:
      'Rooted in classical European bodywork, our signature Swedish Relaxation Massage pairs long, sweeping effleurage strokes with gentle kneading to soften superficial muscle tension, encourage lymphatic flow, and guide your breathing into an unhurried rhythm.',
    image: spaImages.swedishMassage,
    heroImage: spaImages.swedishMassage,
    durations: [
      { minutes: 60, price: 2499, priceFormatted: '₹2,499', label: '60 Minutes · Classic Restoration' },
      { minutes: 90, price: 3499, priceFormatted: '₹3,499', label: '90 Minutes · Extended Stillness' },
    ],
    startingPriceFormatted: '₹2,499',
    durationSummary: '60 / 90 min',
    pressureLevel: 'Gentle to Medium',
    focusArea: 'Full Body & Nervous System',
    oilBlend: 'Warm Sweet Almond & Roman Chamomile',
    benefits: [
      'Quiets everyday mental fatigue and lowers stress-related muscle guarding',
      'Gently encourages peripheral circulation and lymphatic drainage',
      'Improves sleep depth and restores a sense of physical lightness',
      'Ideal introduction to holistic bodywork for first-time spa guests',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Arrival & Sensory Consultation',
        detail:
          'Your therapist greets you with warm hibiscus-ginger tea to discuss sleep quality, pressure preference, and areas holding subtle fatigue.',
      },
      {
        step: '02',
        title: 'Warm Linen Draping & Breathwork',
        detail:
          'Settle onto a heated walnut table dressed in organic Belgian linen while three guided diaphragmatic breaths anchor your transition.',
      },
      {
        step: '03',
        title: 'Flowing Effleurage & Petrissage',
        detail:
          'Continuous, long-stroke movements with warmed sweet almond and chamomile oil melt away surface stiffness from shoulders to calves.',
      },
      {
        step: '04',
        title: 'Quiet Awakening',
        detail:
          'A warm lavender-infused compress over the feet and palms gently signals completion before you linger in our sunlit tea lounge.',
      },
    ],
    suitableFor: [
      'Professionals seeking relief from screen fatigue and restless sleep',
      'First-time spa visitors preferring gentle-to-moderate pressure',
      'Travelers recovering from flights or extended commuting',
    ],
    considerations: [
      'Please inform your therapist of recent surgeries, acute skin inflammation, fever, or pregnancy so strokes and bolsters can be adapted safely.',
      'This modality prioritizes soothing flow over deep myofascial release; choose Deep Tissue Massage for chronic knots.',
    ],
    preparation: [
      'Arrive 15 minutes before your reserved time to settle in without rushing.',
      'Avoid heavy meals or excess caffeine for 60 minutes prior to your treatment.',
      'Remove jewelry and allow your therapist to adjust room warmth and lighting.',
    ],
    faqs: [
      {
        question: 'Can I ask for slightly firmer pressure around my shoulders?',
        answer:
          'Yes. While Swedish massage uses gentle-to-medium pressure overall, your therapist can linger slightly firmer along the upper trapezius on request.',
      },
      {
        question: 'Is 60 or 90 minutes better?',
        answer:
          'Sixty minutes covers a balanced full-body sequence. Ninety minutes allows slower transitions and dedicated time on the scalp, hands, and feet.',
      },
    ],
    relatedSlugs: ['aromatherapy', 'hot-stone', 'head-neck'],
  },
  {
    id: 'deep-tissue',
    slug: 'deep-tissue',
    name: 'Deep Tissue Massage',
    category: 'Therapeutic',
    tagline: 'Slow, deliberate pressure that releases deeply held muscular strain.',
    shortDescription:
      'A focused massage using deeper pressure to address muscular tension and tightness.',
    editorialDescription:
      'Designed for bodies carrying postural strain, athletic load, or persistent knots, our Deep Tissue Massage moves deliberately across deeper fascial layers. Rather than rushing with force, our therapists work with your breath to coax dense tissue into lasting release.',
    image: spaImages.deepTissue,
    heroImage: spaImages.deepTissue,
    durations: [
      { minutes: 60, price: 2999, priceFormatted: '₹2,999', label: '60 Minutes · Targeted Recovery' },
      { minutes: 90, price: 3999, priceFormatted: '₹3,999', label: '90 Minutes · Comprehensive Release' },
    ],
    startingPriceFormatted: '₹2,999',
    durationSummary: '60 / 90 min',
    pressureLevel: 'Firm & Targeted',
    focusArea: 'Deep Fascia, Back & Hips',
    oilBlend: 'Arnica, Black Pepper & Cold-Pressed Sesame',
    benefits: [
      'Releases stubborn adhesions in the neck, lumbar spine, and shoulders',
      'Supports posture alignment and restores comfortable range of motion',
      'Aids post-training muscle recovery without rushed or harsh technique',
      'Calibrated continuously through calm therapist-guest check-ins',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Postural & Tension Mapping',
        detail:
          'A concise intake identifies specific trigger points, desk-related strain, or training tightness so the session focuses where it matters most.',
      },
      {
        step: '02',
        title: 'Thermal Muscle Preparation',
        detail:
          'Warm herbal compresses soften superficial fibers along the spine before deeper manual work begins.',
      },
      {
        step: '03',
        title: 'Slow Myofascial Release',
        detail:
          'Sustained forearm, thumb, and knuckle strokes move slowly through muscle layers in sync with your exhale.',
      },
      {
        step: '04',
        title: 'Integrating Finish & Hydration',
        detail:
          'Sweeping strokes calm the area post-release, followed by mineral-rich water and gentle stretching guidance.',
      },
    ],
    suitableFor: [
      'Athletes, runners, and active individuals managing muscular stiffness',
      'Desk-bound professionals with chronic upper back or lower lumbar tightness',
      'Guests experienced with bodywork who welcome slow, firm pressure',
    ],
    considerations: [
      'Mild, pleasant muscle tenderness may occur for 24 hours after deep work; communicate immediately if pressure ever feels sharp.',
      'Not advised over acute injuries, fresh sprains, varicose veins, or active inflammation.',
    ],
    preparation: [
      'Hydrate well throughout the day before your appointment.',
      'Share any past spinal, shoulder, or knee injuries during consultation.',
      'Plan a calm evening afterward so released muscles can rest.',
    ],
    faqs: [
      {
        question: 'Should a deep tissue massage hurt?',
        answer:
          'Never sharply. You should experience a productive, grounding sense of release ("good pressure") while breathing comfortably throughout.',
      },
      {
        question: 'Will my entire body be massaged in 60 minutes?',
        answer:
          'In 60 minutes, therapists focus deeply on two to three priority regions (typically back, neck, and hips). Choose 90 minutes for full-body deep coverage.',
      },
    ],
    relatedSlugs: ['hot-stone', 'head-neck', 'swedish-massage'],
  },
  {
    id: 'aromatherapy',
    slug: 'aromatherapy',
    name: 'Aromatherapy Massage',
    category: 'Botanical & Thermal',
    tagline: 'Bespoke botanical essences paired with tranquil sensory bodywork.',
    shortDescription:
      'A relaxing massage experience enhanced with aromatic oils.',
    editorialDescription:
      'Aurelle’s Aromatherapy Massage engages both touch and olfactory calm. Before entering your suite, you select from three small-batch botanical infusions—grounding Vetiver & Cedar, uplifting Bergamot & Neroli, or serene Chamomile & Lavender—blended fresh with cold-pressed jojoba.',
    image: spaImages.aromatherapyOils,
    heroImage: spaImages.aromatherapyOils,
    durations: [
      { minutes: 60, price: 2799, priceFormatted: '₹2,799', label: '60 Minutes · Botanical Ritual' },
      { minutes: 90, price: 3799, priceFormatted: '₹3,799', label: '90 Minutes · Extended Apothecary' },
    ],
    startingPriceFormatted: '₹2,799',
    durationSummary: '60 / 90 min',
    pressureLevel: 'Gentle to Medium',
    focusArea: 'Full Body, Lymphatic & Sensory',
    oilBlend: 'Custom Apothecary Blend in Cold-Pressed Jojoba',
    benefits: [
      'Harmonizes emotional restlessness through pure steam-distilled botanicals',
      'Nourishes dry skin with vitamin-rich cold-pressed jojoba and almond oils',
      'Combines lymphatic rhythmic strokes with subtle acupressure along meridians',
      'Leaves a delicate, natural botanical trail without synthetic fragrance',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Apothecary Scent Selection',
        detail:
          'Sample three warmed botanical oil blends on ceramic blotters to intuitively choose the mood your body is asking for.',
      },
      {
        step: '02',
        title: 'Olfactory Inhalation Ritual',
        detail:
          'Your therapist cups warmed aromatic palms near your breath to initiate slow parasympathetic relaxation.',
      },
      {
        step: '03',
        title: 'Rhythmic Botanical Bodywork',
        detail:
          'Unbroken sweeping strokes coat the skin in warm oil while subtle pressure points along the neck, feet, and temples release tension.',
      },
      {
        step: '04',
        title: 'Lingering Skin Absorption',
        detail:
          'Rather than immediately showering, allow the botanicals to absorb while resting with warm herbal infusion.',
      },
    ],
    suitableFor: [
      'Guests experiencing emotional burnout, jet lag, or sensory overload',
      'Anyone drawn to natural skincare, clean botanicals, and gentle touch',
      'Evening visitors seeking deeper, restorative sleep',
    ],
    considerations: [
      'Please alert us to botanical allergies, asthma, sensitive skin, or pregnancy so we can formulate a hypoallergenic or unscented blend.',
    ],
    preparation: [
      'Skip strong perfume or scented body lotion prior to arrival so pure essential oils remain balanced.',
      'Arrive unhurried to enjoy the apothecary consultation.',
    ],
    faqs: [
      {
        question: 'Are your essential oils synthetic or diluted cleanly?',
        answer:
          'We blend 100% pure steam-distilled essential oils at gentle therapeutic dilutions (under 2%) in cold-pressed organic carrier oils.',
      },
      {
        question: 'Should I shower immediately after the session?',
        answer:
          'We recommend letting the pure jojoba and botanical oils absorb for a few hours; soft cotton robes are provided so your clothes stay protected.',
      },
    ],
    relatedSlugs: ['swedish-massage', 'couples', 'hot-stone'],
  },
  {
    id: 'hot-stone',
    slug: 'hot-stone',
    name: 'Hot Stone Massage',
    category: 'Botanical & Thermal',
    tagline: 'Radiant basalt warmth that melts deep tension before hands even press.',
    shortDescription:
      'A soothing treatment incorporating warmed stones and massage techniques.',
    editorialDescription:
      'Hand-selected smooth volcanic basalt stones retain quiet, steady warmth. Placed along key energetic landmarks of the spine and glided with warm botanical oil, the thermal energy softens tight muscle fibers effortlessly, making this our most deeply enveloping cold-weather or stress-recovery ritual.',
    image: spaImages.hotStone,
    heroImage: spaImages.hotStone,
    durations: [
      { minutes: 75, price: 3499, priceFormatted: '₹3,499', label: '75 Minutes · Basalt Thermal' },
      { minutes: 90, price: 4499, priceFormatted: '₹4,499', label: '90 Minutes · Full Stone Sanctuary' },
    ],
    startingPriceFormatted: '₹3,499',
    durationSummary: '75 / 90 min',
    pressureLevel: 'Medium to Firm',
    focusArea: 'Spine, Shoulders & Lower Back',
    oilBlend: 'Warm Frankincense, Cedarwood & Sesame',
    benefits: [
      'Radiant heat penetrates deeper muscle fibers with minimal discomfort',
      'Calms restless muscles and eases cold-induced joint stiffness',
      'Balances deep thermal stillness with skilled manual kneading',
      'Promotes profound stillness for overstimulated minds',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Thermal Calibration',
        detail:
          'Stones are warmed in sanitized water to a comforting 48–52°C and tested with your feedback before touching bare skin.',
      },
      {
        step: '02',
        title: 'Spinal Stone Placement',
        detail:
          'Smooth basalt stones rest over draped linen along your back and palms to invite immediate muscular surrender.',
      },
      {
        step: '03',
        title: 'Gliding Stone & Hand Sequence',
        detail:
          'Your therapist alternates oiled stones as an extension of their palms with slow manual strokes along shoulders, legs, and neck.',
      },
      {
        step: '04',
        title: 'Grounding Cool-Down',
        detail:
          'A tranquil scalp hold brings gentle closure before you transition to warm ginger-tulsi tea.',
      },
    ],
    suitableFor: [
      'Guests who find traditional deep tissue intense yet crave deep muscle release',
      'Individuals experiencing chronic chill, shoulder rigidity, or nervous exhaustion',
      'Anyone seeking a deeply cocooning 75- or 90-minute ritual',
    ],
    considerations: [
      'Not suitable for guests with heat sensitivity, uncontrolled hypertension, diabetes-related neuropathy, pregnancy, or fragile skin.',
    ],
    preparation: [
      'Drink extra water before and after thermal treatments.',
      'Let your therapist know immediately if any stone feels warmer than soothing.',
    ],
    faqs: [
      {
        question: 'Are the stones sanitized between every guest?',
        answer:
          'Yes. Every basalt stone set undergoes hospital-grade cleansing and thermal sanitization between sessions.',
      },
      {
        question: 'Are the stones placed directly on bare skin?',
        answer:
          'Resting stones sit over a thin layer of warm linen, while active gliding stones move smoothly with warm oil over bare skin.',
      },
    ],
    relatedSlugs: ['deep-tissue', 'aromatherapy', 'couples'],
  },
  {
    id: 'head-neck',
    slug: 'head-neck',
    name: 'Head, Neck & Shoulder Therapy',
    category: 'Focused',
    tagline: 'Concentrated upper-body clarity for screen-weary minds and necks.',
    shortDescription:
      'A focused treatment designed for tension in the upper body.',
    editorialDescription:
      'Created for modern schedules when time is brief yet tension feels acute. This targeted ritual concentrates entirely on the suboccipital muscles, jaw, temples, cervical spine, and upper trapezius—releasing the physical weight of long workdays in 30 or 45 restorative minutes.',
    image: spaImages.headNeckShoulder,
    heroImage: spaImages.headNeckShoulder,
    durations: [
      { minutes: 30, price: 1499, priceFormatted: '₹1,499', label: '30 Minutes · Express Clarity' },
      { minutes: 45, price: 1999, priceFormatted: '₹1,999', label: '45 Minutes · Extended Upper Release' },
    ],
    startingPriceFormatted: '₹1,499',
    durationSummary: '30 / 45 min',
    pressureLevel: 'Customizable',
    focusArea: 'Scalp, Jaw, Neck & Upper Back',
    oilBlend: 'Lightweight Rosemary, Peppermint & Marula',
    benefits: [
      'Relieves tension headaches, jaw clenching, and tech-neck stiffness',
      'Clears mental fog during midday breaks or after travel',
      'Can be performed with warm scalp oil or completely oil-free hair care',
      'Easily paired with another full-body ritual or enjoyed solo',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Oil Preference Choice',
        detail:
          'Choose soothing rosemary-marula nourishment for the scalp or an oil-free dry sequence if returning directly to meetings.',
      },
      {
        step: '02',
        title: 'Upper Trapezius & Scapula Unwinding',
        detail:
          'Focused thumb and forearm work releases tight knots across the shoulder blades and collarbones.',
      },
      {
        step: '03',
        title: 'Cervical & Cranial Hold',
        detail:
          'Gentle traction along the base of the skull and slow temple acupressure quiet ocular and mental strain.',
      },
      {
        step: '04',
        title: 'Refreshed Return',
        detail:
          'A warm eucalyptus towel over the neck brings crisp alertness and calm focus.',
      },
    ],
    suitableFor: [
      'Busy professionals with limited midday availability',
      'Guests prone to tension headaches, TMJ tightness, or neck stiffness',
      'Travelers seeking quick decompression without full disrobing',
    ],
    considerations: [
      'Advise your therapist of migraines in acute phase, recent dental work, or cervical disc conditions.',
    ],
    preparation: [
      'Remove earrings and hairpins prior to lying back.',
      'Let us know if you prefer oil-free hair styling preservation.',
    ],
    faqs: [
      {
        question: 'Will my hair get oily?',
        answer:
          'Only if you choose our nourishing scalp oil option. We happily perform the entire 30- or 45-minute sequence dry on the scalp while using light oil only on the neck and shoulders.',
      },
    ],
    relatedSlugs: ['swedish-massage', 'deep-tissue', 'aromatherapy'],
  },
  {
    id: 'couples',
    slug: 'couples',
    name: "Couple's Wellness Experience",
    category: 'Couples',
    tagline: 'Shared stillness in a candlelit private suite designed for two.',
    shortDescription:
      'A shared relaxation experience in a private couples treatment room.',
    editorialDescription:
      'Step away from daily noise together inside our private Travertine Couples Suite. Two dedicated therapists work in calm synchrony, tailoring each guest’s pressure and oil blend individually—whether one prefers Swedish flow and the other Deep Tissue—followed by private unhurried tea beside flickering beeswax candlelight.',
    image: spaImages.couplesSuite,
    heroImage: spaImages.couplesSuite,
    durations: [
      { minutes: 60, price: 5499, priceFormatted: '₹5,499', label: '60 Minutes · For Two Guests' },
      { minutes: 90, price: 7499, priceFormatted: '₹7,499', label: '90 Minutes · Extended Sanctuary for Two' },
    ],
    startingPriceFormatted: '₹5,499',
    durationSummary: '60 / 90 min',
    pressureLevel: 'Customizable',
    focusArea: 'Private Dual Full-Body Suite',
    oilBlend: 'Individualized Signature Blends for Each Guest',
    benefits: [
      'Two bespoke treatments tailored independently for each partner’s needs',
      'Private sound-insulated suite with twin oak tables and beeswax candlelight',
      'Includes 20 minutes of quiet post-treatment tea service inside the suite',
      'Thoughtful occasion setup for anniversaries, milestones, or calm weekends',
    ],
    whatToExpect: [
      {
        step: '01',
        title: 'Private Suite Welcome',
        detail:
          'Arrive together to a softly lit travertine suite where two therapists consult individually with each guest on pressure and scent.',
      },
      {
        step: '02',
        title: 'Synchronized Bodywork',
        detail:
          'Enjoy 60 or 90 minutes of uninterrupted side-by-side massage calibrated to each person’s chosen modality.',
      },
      {
        step: '03',
        title: 'Warm Compress Ritual',
        detail:
          'Simultaneous chamomile foot wraps and gentle scalp holds close the treatment in quiet harmony.',
      },
      {
        step: '04',
        title: 'Unhurried Tea & Stillness',
        detail:
          'Your therapists quietly step out, leaving artisanal herbal infusions and dark cacao dates for private reflection.',
      },
    ],
    suitableFor: [
      'Partners, close friends, or family members celebrating meaningful milestones',
      'Couples seeking calm quality time free from phones and schedules',
    ],
    considerations: [
      'Each guest completes an individual health intake so pressure, bolstering, and botanicals remain personalized and safe.',
    ],
    preparation: [
      'Arrive 20 minutes early so you can relax in robes together before entering the suite.',
      'Mention any celebratory note or scent sensitivities when booking.',
    ],
    faqs: [
      {
        question: 'Can my partner and I choose different massage pressures?',
        answer:
          'Yes. Each guest has a dedicated therapist and selects their own pressure level and essential oil blend independently.',
      },
      {
        question: 'Is the price listed for both guests combined?',
        answer:
          'Yes—₹5,499 (60 minutes) and ₹7,499 (90 minutes) cover both guests, two therapists, and private suite access.',
      },
    ],
    relatedSlugs: ['aromatherapy', 'hot-stone', 'swedish-massage'],
  },
];

export function getTreatmentBySlug(slug: string | undefined): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
