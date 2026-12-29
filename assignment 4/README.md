# Summer Daisies – Assignment 4

## Technologies

- HTML, CSS, Bootstrap and JavaScript frontend
- Node.js and Express backend
- MongoDB with Mongoose
- bcryptjs for password hashing
- JSON Web Token (JWT) for authentication

## Setup

1. Make sure MongoDB is running locally.
2. Open terminal and run `cd "assignment 4/server"`.
3. Install dependencies with `npm install`.
4. Create a file named `.env` inside `server` and add:

```
MONGO_URI=mongodb://127.0.0.1:27017/summer_daisies
JWT_SECRET=write_a_long_random_secret_here
PORT=3000
```

5. Start backend using `npm run dev`.
6. Open the frontend using VS Code Live Server (start from `index.html`). Keep backend running.

The MongoDB database must contain the eight products from the original `products.json`. If already inserted, do not insert them again. If the collection is empty, use the JSON records from `products.json` and insert them into the `products` collection in the `summer_daisies` database.

## API endpoints

| Method | Endpoint                | Purpose                                                |
| ------ | ----------------------- | ------------------------------------------------------ |
| GET    | `/api/products`         | Get all products                                       |
| GET    | `/api/products/:id`     | Get one product by numeric product ID                  |
| POST   | `/api/auth/register`    | Register a customer; password is hashed                |
| POST   | `/api/auth/login`       | Login and receive a JWT                                |
| POST   | `/api/orders`           | Create an order; requires Bearer token                 |
| GET    | `/api/orders/my-orders` | Get logged-in customer's orders; requires Bearer token |

## Order request body

The checkout sends customer details and `items`, each with `productId` and `quantity`. The server looks up product prices in MongoDB and calculates the total itself.
