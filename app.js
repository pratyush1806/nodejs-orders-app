import express from 'express';
import { swaggerUi, spec } from './swagger.js';
import orderRoutes from './orders.routes.js';

const app = express();
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));

app.use(express.json());

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Application is healthy
 */
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// Mount order routes
app.use('/api/orders', orderRoutes);

export default app;
