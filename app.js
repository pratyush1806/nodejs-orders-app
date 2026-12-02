import express from 'express';
import orderRoutes from './orders.routes.js';

const app = express();

app.use(express.json());

// Infrastructure health check at root level
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// Mount order routes
app.use('/api/orders', orderRoutes);

export default app;
