const express = require('express');
const app = express();
const db = require('../database');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const PORT = 3000;

// Middleware pour lire le JSON
app.use(express.json());

// Configuration Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Blog INF222',
      version: '1.0.0',
      description: 'API backend pour gérer un blog simple',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      },
    ],
  },
  apis: ['./backend/articles.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Routes
const articlesRouter = require('./articles');
app.use('/api/articles', articlesRouter);

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'Serveur fonctionne avec MySQL !' });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/docs`);
});
