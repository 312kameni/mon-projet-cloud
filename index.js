const express = require('express');
const app = express();

// PORT injecté par env (Facteur III 12-Factor)
// Default 8080 si env vide (Cloud Run injecte PORT=8080)
const port = process.env.PORT || 8080;

// Middleware
app.use(express.json());

// Logger simple stdout (Facteur XI 12-Factor)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Route santé (healthcheck Cloud Run)
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Pizza-Tech API v1.0',
    timestamp: new Date().toISOString()
  });
});

// Menu endpoint
app.get('/menu', (req, res) => {
  const menu = [
    { id: 1, name: 'Margherita', price: 12.99 },
    { id: 2, name: 'Pepperoni', price: 14.99 },
    { id: 3, name: 'Veggie', price: 13.99 },
    { id: 4, name: 'Quattro Formaggi', price: 15.99 }
  ];
  res.json(menu);
});

// Commande endpoint
app.post('/order', (req, res) => {
  const { pizzaId, quantity, address } = req.body;
  
  // Validation simple (Facteur VIII)
  if (!pizzaId || !quantity || !address) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  
  // Simulation traitement
  const orderId = Math.random().toString(36).substring(7);
  res.json({
    orderId: orderId,
    status: 'confirmed',
    estimatedDelivery: '30 minutes'
  });
});

// Gestion erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Démarrage serveur
app.listen(port, () => {
  console.log(`[STARTUP] Pizza-Tech API listening on port ${port}`);
  console.log(`[STARTUP] Health check: GET http://localhost:${port}/`);
});

// Graceful shutdown (Facteur IX 12-Factor)
process.on('SIGTERM', () => {
  console.log('[SHUTDOWN] SIGTERM received, closing gracefully...');
  process.exit(0);
});
