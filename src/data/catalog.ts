import type { Category, District } from '@/types';

export const categories: Category[] = [
  {
    slug: 'snacks',
    name: 'Snacks',
    malayalamName: 'പലഹാരം',
    tagline: 'Crispy, crunchy Kerala favourites',
    image:
      'https://images.pexels.com/photos/30622220/pexels-photo-30622220.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'sweets',
    name: 'Sweets',
    malayalamName: 'മധുരം',
    tagline: 'Traditional sweets & halwa',
    image:
      'https://images.pexels.com/photos/37219215/pexels-photo-37219215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'pickles',
    name: 'Pickles',
    malayalamName: 'അച്ചാർ',
    tagline: 'Homemade, small-batch pickles',
    image:
      'https://images.pexels.com/photos/7812134/pexels-photo-7812134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'spices',
    name: 'Spice Powders',
    malayalamName: 'സുഗന്ധവ്യഞ്ജനം',
    tagline: 'Fresh-ground Kerala masalas',
    image:
      'https://images.pexels.com/photos/31280796/pexels-photo-31280796.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'drinks',
    name: 'Tea & Coffee',
    malayalamName: 'ചായ & കാപ്പി',
    tagline: 'From the hills of Wayanad & Munnar',
    image:
      'https://images.pexels.com/photos/9452278/pexels-photo-9452278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'gift-boxes',
    name: 'Gift Boxes',
    malayalamName: 'സമ്മാനപ്പെട്ടി',
    tagline: 'Curated Kerala gift hampers',
    image:
      'https://images.pexels.com/photos/28769885/pexels-photo-28769885.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const districts: District[] = [
  {
    id: 'palakkad',
    name: 'Palakkad',
    tagline: 'The gateway to Kerala',
    specialty: 'Banana Chips',
    products: [1, 9, 14],
  },
  {
    id: 'kozhikode',
    name: 'Kozhikode',
    tagline: 'City of spices & sweets',
    specialty: 'Halwa & Mixture',
    products: [3, 5, 11],
  },
  {
    id: 'idukki',
    name: 'Idukki',
    tagline: 'Spice hills of the West',
    specialty: 'Spices & Masalas',
    products: [13, 14, 15],
  },
  {
    id: 'alappuzha',
    name: 'Alappuzha',
    tagline: 'Backwater country',
    specialty: 'Homemade Pickles',
    products: [4, 10],
  },
  {
    id: 'wayanad',
    name: 'Wayanad',
    tagline: 'Coffee & wild honey',
    specialty: 'Coffee',
    products: [15, 8],
  },
  {
    id: 'thrissur',
    name: 'Thrissur',
    tagline: 'Cultural capital',
    specialty: 'Traditional sweets',
    products: [7, 12, 2],
  },
];
