const express = require('express');
const path = require('path');
const fs = require('fs');
const store = require('./lib/store');
const app = express();
const PORT = process.env.PORT || 3000;

const products = store.collection('products');
const SEED = [
  { name: 'Latte Classic', price: 250, description: 'Classic Italian espresso drink', category: 'coffee' },
  { name: 'Mocha Midnight', price: 280, description: 'Dark chocolate twist on a classic', category: 'coffee' },
  { name: 'Sourdough Croissant', price: 350, description: 'Buttery, flaky layers', category: 'pastries' }
];

const orders = store.collection('orders');
const SEED_ORDERS = [
  { customerName: 'Grace Mwangi', phone: '0712345678', items: 'Latte Classic', total: 250, status: 'placed' },
  { customerName: 'James Kariuki', phone: '0723456789', items: 'Mocha Midnight', total: 280, status: 'brewing' },
  { customerName: 'Faith Nyambura', phone: '0734567890', items: 'Sourdough Croissant', total: 350, status: 'ready' }
];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

async function start() {
  await products.init(SEED);
  await orders.init(SEED_ORDERS);

  app.get('/api/health', (req, res) => {
    try {
      res.json({ ok: true });
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const list = await products.list();
      res.json(list);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const item = await products.get(Number(req.params.id));
      if (!item) {
        res.status(404).json({ error: 'Not Found' });
        return;
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/products', async (req, res) => {
    try {
      const data = req.body;
      const item = await products.create(data);
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/products/:id', async (req, res) => {
    try {
      const item = await products.update(Number(req.params.id), req.body);
      if (!item) {
        res.status(404).json({ error: 'Not Found' });
        return;
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/products/:id', async (req, res) => {
    try {
      const removed = await products.remove(Number(req.params.id));
      if (!removed) {
        res.status(404).json({ error: 'Not Found' });
        return;
      }
      res.status(204).end();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/orders', async (req, res) => {
    try {
      const list = await orders.list();
      res.json(list);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/orders/:id', async (req, res) => {
    try {
      const item = await orders.get(Number(req.params.id));
      if (!item) {
        res.status(404).json({ error: 'Not Found' });
        return;
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/orders', async (req, res) => {
    try {
      const data = req.body;
      const item = await orders.create(data);
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/orders/:id', async (req, res) => {
    try {
      const item = await orders.update(Number(req.params.id), req.body);
      if (!item) {
        res.status(404).json({ error: 'Not Found' });
        return;
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/orders/:id', async (req, res) => {
    try {
      const removed = await orders.remove(Number(req.params.id));
      if (!removed) {
        res.status(404).json({ error: 'Not Found' });
        return;
      }
      res.status(204).end();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
  });

  app.use((err, req, res, next) => {
    res.status(500).json({ error: 'internal error' });
  });

  app.listen(PORT, () => {
    console.log(`Kahawa House app listening on port ${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
