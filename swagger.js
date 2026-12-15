import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const spec = swaggerJsdoc({
  definition: { openapi: '3.0.0', info: { title: 'Order Service', version: '1.0.0' } },
  apis: ['app.js', './orders.routes.js'],
});

export { swaggerUi, spec };
