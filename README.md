# Product CRUD (MERN / Express + MongoDB)

This project is the original query-params example converted from **users** to **products**. It keeps the same basic Express, Mongoose, routes, controllers, and query-parameter approach.

## 1. Install packages

Open this project folder in the terminal and run:

```bash
npm install
```

## 2. Connect MongoDB

Create a file named `.env` in the project root. Copy the content from `.env.example` into it and set your MongoDB connection string:

```env
MONGO_URI=mongodb://127.0.0.1:27017/product-crud
```

You can use your own MongoDB Atlas connection string instead. Do not share your actual connection string publicly.

## 3. Run the server

```bash
npm run dev
```

The server runs at `http://localhost:5500`.

## Product API routes

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/products` | Add a product |
| GET | `/api/products` | Get all products |
| GET | `/api/products?limit=5&page=1&sort=1` | Get products with pagination and sorting |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

### Example product data

Send this JSON body when creating or updating a product:

```json
{
  "productName": "Keyboard",
  "price": 2500,
  "category": "Accessories",
  "quantity": 10,
  "description": "USB keyboard"
}
```

For sorting, use `sort=1` for the default ascending order, `sort=price` to sort by price ascending, or `sort=-price` to sort by price descending.

The `frontend` folder contains the same simple browser fetch example, now calling the products API.
