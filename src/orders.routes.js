import express from 'express';
import { orders } from './data.js';

const ordersRoutes = express.Router();

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     tags: [Orders]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter by order status
 *     responses:
 *       200:
 *         description: List of orders
 */
ordersRoutes.get('/', (req, res) => {
  const { status } = req.query;

  if (status) {
    const filtered = orders.filter(
      (order) => order.status.toLowerCase() === status.toLowerCase()
    );
    return res.status(200).json({ count: filtered.length, data: filtered });
  }

  res.status(200).json({ count: orders.length, data: orders });
});

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order found
 *       404:
 *         description: Order not found
 */
ordersRoutes.get('/:id', (req, res) => {
  const order = orders.find(
    (o) => o.id.toLowerCase() === req.params.id.toLowerCase()
  );

  if (!order) {
    return res.status(404).json({ error: `Order ${req.params.id} not found` });
  }

  res.status(200).json({ data: order });
});

export default ordersRoutes;
