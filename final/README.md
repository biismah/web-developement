# Summer Daisies — Web Technologies Lab Final

## Student and parameter values
- Name: Bismah Akhtar
- Registration number: FA24-BCS-028
- N = 28
- P = (28 mod 5) + 8 = 11 products
- Q = (28 mod 5) + 3 = 6 maximum quantity per product
- T = 28 x 100 = PKR 2,800 free-shipping threshold
- Shipping fee below threshold: PKR 200
- Reference site: same Summer Daisies reference site/design as Assignment 2.

## Requirements implemented
1. Express server, EJS view engine, public static assets, header/footer partials, home and product detail routes.
2. Mongoose Product schema with validation, timestamps, and a seed script that inserts exactly 11 products.
3. Database-driven product listing and detail pages, styled 404 and generic 500 handling.
4. Express sessions, connect-flash, add-to-cart POST route, stock validation, maximum quantity 6, PRG redirect.
5. Cart page, one `$in` product query, line totals, subtotal, shipping and grand total calculations, free-shipping progress message.
6. Update quantity, remove item, quantity <= 0 removes item, and clear-cart route. Missing database products are removed from session cart.
7. Cart quantity badge, one-time success/error flash messages, custom request logger (method, URL, status and duration).

## Requirements / stack
- Node.js and npm
- MongoDB Community Server running locally
- Express, EJS, Mongoose, dotenv, express-session, connect-flash
- No React and no morgan.

## Setup and run
1. Open a terminal in this `final` folder.
2. Install packages: `npm install`
3. Copy `.env.example` to `.env` and set `MONGO_URI`, `PORT`, and a private `SESSION_SECRET`.
4. Make sure MongoDB is running.
5. Seed the database: `npm run seed`
6. Start the server: `npm start`
7. Open `http://localhost:3000`.

## Environment variables
- `PORT`: server port; defaults to 3000.
- `MONGO_URI`: MongoDB connection string, e.g. `mongodb://127.0.0.1:27017/summer_daisies`.
- `SESSION_SECRET`: private session signing secret. Do not commit `.env`.

## Routes
| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Home page and all products |
| GET | `/products/:id` | Product detail |
| POST | `/cart/add/:id` | Add product to session cart |
| GET | `/cart` | View cart and totals |
| POST | `/cart/update/:id` | Update quantity; zero removes |
| POST | `/cart/remove/:id` | Remove one item |
| POST | `/cart/clear` | Clear cart |
| GET | any unknown URL | Styled 404 page |

## Main files
- `app.js`: Express setup, sessions, flash, middleware and error handling.
- `config/db.js`: MongoDB connection.
- `models/Product.js`: Product schema.
- `seed.js`: inserts exactly 11 products.
- `routes/pageRoutes.js`: home and product detail routes.
- `routes/cartRoutes.js`: cart operations and calculations.
- `middleware/requestLogger.js`: request logging.
- `views/`: EJS pages and shared partials.
- `public/style.css`: original Summer Daisies styling plus cart styling.
- `public/images/`: original project images.

## AI tools used
ChatGPT was used for coding guidance, debugging support, and documentation drafting. Review, run, and understand the code before submission; disclose tools used according to the instructor's instructions.

## Submission PDF checklist
Create `FA24-BCS-028-final.pdf` inside `final/`. Include your name and registration number, then for every task include the task heading, relevant code text, and your own screenshots. Required evidence includes:
- Successful server start and MongoDB connection.
- MongoDB `products` collection showing 11 records.
- Home page with database-driven products.
- Product details page.
- Invalid product ID 404 and unknown URL 404.
- Add-to-cart success and quantity/stock validation error.
- Cart page with subtotal, shipping, grand total and free-shipping message.
- Update, remove and clear-cart results.
- Network tab evidence for successful requests where requested.

Do not fabricate screenshots. Capture them from your running local project.
