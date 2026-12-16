export const orders = [
  {
    id: 'ORD-1001',
    customerName: 'Sarah Jenkins',
    status: 'shipped',
    currency: 'AUD',
    totalAmount: 149.50,
    createdAt: '2026-12-01T09:15:00Z',
    items: [
      { productId: 'PROD-01', name: 'Wireless Mechanical Keyboard', quantity: 1, price: 149.50 }
    ]
  },
  {
    id: 'ORD-1002',
    customerName: 'Liam O\'Connor',
    status: 'processing',
    currency: 'AUD',
    totalAmount: 65.00,
    createdAt: '2026-12-02T11:30:00Z',
    items: [
      { productId: 'PROD-04', name: 'USB-C Hub', quantity: 1, price: 45.00 },
      { productId: 'PROD-09', name: 'Braided Cable', quantity: 1, price: 20.00 }
    ]
  }
];
