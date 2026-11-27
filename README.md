# Kahawa House — an artisan coffee house in Karen, Nairobi. Th

Built with Agent Bera on BERAHOST from the prompt:

> Kahawa House — an artisan coffee house in Karen, Nairobi. The app has two parts. (1) Menu items: each has a name, a short description, a price in KSh, and a category (coffee, pastries, or brunch). Staff can list menu items, add a new one, view one, update one, and delete one. (2) Customer orders: each has a customer name, phone number, the items ordered, a total in KSh, and a status that moves from placed to brewing to ready to collected. Staff can list orders, create an order, view one order, update an order's status, and delete an order. Design the page like an elegant coffee house: deep espresso brown and cream colours, a hero section with the shop name and the tagline 'Brewed slow, served warm', the menu shown as beautiful cards grouped by category, a simple order form, and a live orders board with clear status badges. Fully responsive so it looks great on a phone.

## API

- `GET /api/health`
- `GET /api/products`
- `POST /api/products`
- `GET /api/products/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
