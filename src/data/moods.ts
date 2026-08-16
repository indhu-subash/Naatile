export interface Mood {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  accent: string;
}

export const moods: Mood[] = [
  {
    id: 'chaaya',
    emoji: '☕',
    title: 'Chaaya Time',
    subtitle: 'Perfect snacks for your evening tea.',
    accent: 'from-amber-100 to-gold-100',
  },
  {
    id: 'spicy',
    emoji: '🔥',
    title: 'Something Spicy',
    subtitle: 'Mixture, murukku and fiery Kerala favourites.',
    accent: 'from-red-100 to-orange-100',
  },
  {
    id: 'sweet',
    emoji: '🍯',
    title: 'Sweet Tooth',
    subtitle: 'Halwa, achappam and traditional sweets.',
    accent: 'from-rose-100 to-pink-100',
  },
  {
    id: 'missing-home',
    emoji: '🏡',
    title: 'Missing Home',
    subtitle: 'Comfort food that tastes like Kerala.',
    accent: 'from-emerald-100 to-forest-100',
  },
  {
    id: 'sending-love',
    emoji: '🎁',
    title: 'Sending Love',
    subtitle: 'Curated Kerala gift boxes.',
    accent: 'from-violet-100 to-fuchsia-100',
  },
];
