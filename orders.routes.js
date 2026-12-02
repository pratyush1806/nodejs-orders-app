import express from 'express';
import { orders } from './data.js';

const router = express.Router();

// GET / - Return all orders (mounted at /api/orders)
router.get('/', (req, res) => {
  const { status } = req.query;

  if (status) {
    const filtered = orders.filter(
      (order) => order.status.toLowerCase() === status.toLowerCase()
    );
    return res.status(200).json({ count: filtered.length, data: filtered });
  }

  res.status(200).json({ count: orders.length, data: orders });
});

// GET /:id - Return a single order by ID (mounted at /api/orders/:id)
router.get('/:id', (req, res) => {
  const order = orders.find(
    (o) => o.id.toLowerCase() === req.params.id.toLowerCase()
  );

  if (!order) {
    return res.status(404).json({ error: `Order ${req.params.id} not found` });
  }

  res.status(200).json({ data: order });
});

export default router;
