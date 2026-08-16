import React from 'react';
import { render, screen } from '@testing-library/react';
import { CartProvider, useCart } from '@/store/CartContext';

function TestComponent() {
  const { add, count, subtotal } = useCart();
  React.useEffect(() => {
    add({ id: 2, name: 'Test', image: '', price: 100, weight: '100g' }, 2);
  }, [add]);
  return (
    <div>
      <span>count:{count}</span>
      <span>subtotal:{subtotal}</span>
    </div>
  );
}

test('CartProvider adds items and computes subtotal', async () => {
  render(
    <CartProvider>
      <TestComponent />
    </CartProvider>
  );

  expect(await screen.findByText(/count:2/)).toBeTruthy();
  expect(await screen.findByText(/subtotal:200/)).toBeTruthy();
});
