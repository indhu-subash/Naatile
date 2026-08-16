export interface Review {
  id: number;
  name: string;
  place: string;
  rating: number;
  text: string;
  product: string;
}

export const testimonials: Review[] = [
  {
    id: 1,
    name: 'Anjali Menon',
    place: 'Bengaluru',
    rating: 5,
    text: 'Opened the banana chips and my amma immediately asked where I bought them from. Tastes exactly like the ones from home.',
    product: 'Palakkadan Banana Chips',
  },
  {
    id: 2,
    name: 'Rahul Nair',
    place: 'Mumbai',
    rating: 5,
    text: 'Finally found proper Kozhikode-style halwa online. The black halwa is dark, chewy and exactly how I remember it.',
    product: 'Kozhikode Black Halwa',
  },
  {
    id: 3,
    name: 'Priya Krishnan',
    place: 'Pune',
    rating: 5,
    text: 'The packaging itself felt like receiving something from home. Came with a handwritten note from the maker.',
    product: 'Naatile Festive Gift Box',
  },
  {
    id: 4,
    name: 'Sreejith Pillai',
    place: 'Delhi',
    rating: 5,
    text: 'The Wayanad filter coffee is the real deal. Strong, aromatic and that perfect chicory hit. Ordering monthly now.',
    product: 'Wayanad Filter Coffee',
  },
];
