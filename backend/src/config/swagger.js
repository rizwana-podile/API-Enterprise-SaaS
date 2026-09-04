const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'NexusAPI Marketplace SaaS Platform API',
      version: '1.0.0',
      description:
        'Comprehensive REST API documentation for the NexusAPI Marketplace platform, including Auth, Marketplace, Providers, Consumers, Gateways, Subscriptions, and Admin Moderation.',
      contact: {
        name: 'NexusAPI Platform Team',
        email: 'api-support@nexusapi.io',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local Development Server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
        },
      },
    },
  },
  apis: ['./src/routes/*.js', './src/server.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
