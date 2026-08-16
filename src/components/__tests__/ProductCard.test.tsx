import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProductCard from '../ProductCard';
import { CartProvider } from '@/store/CartContext';
import { WishlistProvider } from '@/store/WishlistContext';
import { ToastProvider } from '@/store/ToastContext';

const sampleProduct = {
  id: 1,
  name: 'Banana Chips',
  malayalamName: 'തള്ളിപ്പുള്ളി',
  category: 'snacks',
  origin: 'Palakkad',
  districtId: 'palakkad',
  price: 199,
  rating: 4.6,
  reviews: 12,
  weights: ['200g'],
  description: 'Crispy banana chips',
  ingredients: 'Banana, oil, salt',
  storage: 'Keep in a cool dry place',
  image: '/img/banana.jpg',
  gallery: [],
  featured: false,
  veg: true,
  stock: 10,
  moods: [],
} as any;

test('renders product card with name and price', () => {
  render(
    <MemoryRouter>
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>
            <ProductCard product={sampleProduct} />
          </CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </MemoryRouter>
  );

  expect(screen.getByText(/Banana Chips/i)).toBeTruthy();
  expect(screen.getByText(/₹199/)).toBeTruthy();
});
