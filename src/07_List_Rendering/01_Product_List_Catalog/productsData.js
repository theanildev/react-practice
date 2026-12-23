export const PRODUCTS = [
  { id: 101, name: 'Mechanical Keyboard', category: 'Electronics', price: 89.99, stock: 14, rating: 4.8 },
  { id: 102, name: 'Ceramic Coffee Mug', category: 'Kitchen', price: 14.5, stock: 32, rating: 4.5 },
  { id: 103, name: 'LED Desk Lamp', category: 'Lighting', price: 39.95, stock: 6, rating: 4.6 },
  { id: 104, name: 'Ergonomic Footrest', category: 'Office', price: 45.0, stock: 0, rating: 4.3 },
  { id: 105, name: 'Noise-Canceling Headset', category: 'Electronics', price: 149.0, stock: 9, rating: 4.9 },
  { id: 106, name: 'Stainless Water Bottle', category: 'Kitchen', price: 24.99, stock: 0, rating: 4.7 },
  { id: 107, name: 'Standing Desk Mat', category: 'Office', price: 54.0, stock: 18, rating: 4.4 },
  { id: 108, name: 'Smart Color Bulb', category: 'Lighting', price: 19.99, stock: 25, rating: 4.2 },
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

export const CATEGORY_BADGE_CLASS = {
  Electronics: 'demo-badge',
  Kitchen: 'demo-badge demo-badge-amber',
  Lighting: 'demo-badge demo-badge-slate',
  Office: 'demo-badge demo-badge-green',
};
