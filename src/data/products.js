export const PRODUCTS_POOL = [
  {
    id: 1,
    title: 'Wireless Headphones',
    description: 'Premium noise-canceling headphones with 30-hour battery life',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    title: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor and GPS',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    title: 'Laptop Backpack',
    description: 'Water-resistant backpack with USB charging port',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    title: 'Mechanical Keyboard',
    description: 'RGB backlit gaming keyboard with blue switches',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    title: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision sensor',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    title: 'Phone Stand',
    description: 'Adjustable aluminum phone stand for desk',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop'
  },
  {
    id: 7,
    title: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI and SD card reader',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop'
  },
  {
    id: 8,
    title: 'Bluetooth Speaker',
    description: 'Portable waterproof speaker with 360° sound',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop'
  }
];

export const getRandomProduct = () => {
  return PRODUCTS_POOL[Math.floor(Math.random() * PRODUCTS_POOL.length)];
};