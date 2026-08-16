export interface Maker {
  id: string;
  name: string;
  place: string;
  story: string;
  years: number;
  image: string;
  specialty: string;
}

export const makers: Maker[] = [
  {
    id: 'lakshmi',
    name: 'Lakshmi Amma',
    place: 'Palakkad',
    story:
      'Making traditional banana chips for over 18 years, fried in coconut oil from her own press. Every batch is sliced by hand.',
    years: 18,
    image:
      'https://images.pexels.com/photos/37330104/pexels-photo-37330104.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    specialty: 'Banana Chips',
  },
  {
    id: 'fathima',
    name: "Fathima's Kitchen",
    place: 'Kozhikode',
    story:
      'Small-batch Malabar snacks made from family recipes passed down three generations. Her halwa is legendary in the lane.',
    years: 12,
    image:
      'https://images.pexels.com/photos/29784226/pexels-photo-29784226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    specialty: 'Halwa & Mixture',
  },
  {
    id: 'mariamma',
    name: 'Mariamma Thomas',
    place: 'Alappuzha',
    story:
      'Cures pickles the old way — sun, salt and patience. Her mango pickle ferments on the backwater-facing terrace every summer.',
    years: 22,
    image:
      'https://images.pexels.com/photos/36082977/pexels-photo-36082977.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    specialty: 'Homemade Pickles',
  },
  {
    id: 'george',
    name: 'George Joseph',
    place: 'Wayanad',
    story:
      'Third-generation coffee farmer from the Wayanad slopes. Hand-picks, sun-dries and small-batch roasts every bean himself.',
    years: 15,
    image:
      'https://images.pexels.com/photos/29784226/pexels-photo-29784226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    specialty: 'Filter Coffee',
  },
];
