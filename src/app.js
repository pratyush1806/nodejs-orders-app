import express from 'express';
import { swaggerUi, spec } from './swagger.js';
import orderRoutes from './orders.routes.js';
import pkg from '../package.json' with { type: 'json' };

const app = express();
app.disable('x-powered-by');

app.use(express.json());

// Swagger JSON
app.get('/api-docs/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(spec);
});

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));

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
  res.status(200).json({ status: 'ok', version: pkg.version, uptime: process.uptime() });
});

// Mount order routes
app.use('/api/orders', orderRoutes);

export default app;
