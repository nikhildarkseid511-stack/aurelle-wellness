import { spaImages } from '../assets';

export type GalleryCategory =
  | 'All'
  | 'Treatment Rooms'
  | 'Spa Interiors'
  | 'Therapist Work'
  | 'Oils & Botanicals'
  | 'Relaxation Areas';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  aspect: 'wide' | 'portrait' | 'square';
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Sunlit Travertine Atrium',
    category: 'Spa Interiors',
    caption: 'Warm limewash plaster, filtered daylight through Belgian linen, and quiet water reflections.',
    image: spaImages.heroSanctuary,
    aspect: 'wide',
  },
  {
    id: 'g2',
    title: 'Precision Deep Tissue Care',
    category: 'Therapist Work',
    caption: 'Slow, intentional shoulder release within our espresso-slatted therapeutic suite.',
    image: spaImages.deepTissue,
    aspect: 'square',
  },
  {
    id: 'g3',
    title: 'Private Candlelit Sanctuary',
    category: 'Treatment Rooms',
    caption: 'Beeswax pillar glow on carved travertine plinths beside a draped treatment bed.',
    image: spaImages.candleSanctuary,
    aspect: 'portrait',
  },
  {
    id: 'g4',
    title: 'Small-Batch Botanical Apothecary',
    category: 'Oils & Botanicals',
    caption: 'Steam-distilled eucalyptus, Roman chamomile, and cold-pressed golden jojoba.',
    image: spaImages.aromatherapyOils,
    aspect: 'square',
  },
  {
    id: 'g5',
    title: 'Private Couples Suite',
    category: 'Treatment Rooms',
    caption: 'Twin solid oak tables dressed in raw organic linen for synchronized rituals.',
    image: spaImages.couplesSuite,
    aspect: 'wide',
  },
  {
    id: 'g6',
    title: 'Volcanic Basalt & Steam',
    category: 'Oils & Botanicals',
    caption: 'Heated smooth river stones paired with olive foliage on natural travertine.',
    image: spaImages.hotStone,
    aspect: 'square',
  },
  {
    id: 'g7',
    title: 'Cranial & Cervical Release',
    category: 'Therapist Work',
    caption: 'Warm-oiled hands cradling the temples and neck in soft morning sunlight.',
    image: spaImages.headNeckShoulder,
    aspect: 'square',
  },
  {
    id: 'g8',
    title: 'Quiet Tea Courtyard',
    category: 'Spa Interiors',
    caption: 'A serene stone basin and sunlit courtyard passage designed for unhurried arrival.',
    image: spaImages.spaReception,
    aspect: 'square',
  },
  {
    id: 'g9',
    title: 'Post-Treatment Linen Lounge',
    category: 'Relaxation Areas',
    caption: 'Sheer linen drapery and acoustic stillness where guests linger after bodywork.',
    image: spaImages.relaxationLounge,
    aspect: 'square',
  },
  {
    id: 'g10',
    title: 'Golden Droplet Distillation',
    category: 'Oils & Botanicals',
    caption: 'Freshly blended aromatic oils prepared immediately before each session.',
    image: spaImages.botanicalDroplet,
    aspect: 'portrait',
  },
  {
    id: 'g11',
    title: 'Stone, Timber & Still Water',
    category: 'Relaxation Areas',
    caption: 'Hand-carved olive ceramics resting beside the sanctuary’s quiet reflection basin.',
    image: spaImages.reflectionPool,
    aspect: 'square',
  },
  {
    id: 'g12',
    title: 'Tactile Mineral Textures',
    category: 'Oils & Botanicals',
    caption: 'Raw linen weaves, porous limestone trays, and crushed botanical leaves.',
    image: spaImages.naturalTextures,
    aspect: 'square',
  },
];
