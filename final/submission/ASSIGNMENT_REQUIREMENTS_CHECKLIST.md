# Lab Final — Completion Checklist

## Task 1 — Express + EJS (6 marks)
- [ ] Express app uses `process.env.PORT || 3000`.
- [ ] `npm start` and `npm run seed` scripts exist.
- [ ] Static assets served from `public/`.
- [ ] `index.html` converted to `views/index.ejs`.
- [ ] `product.html` converted to `views/product.ejs`.
- [ ] Header/footer are reusable partials.
- [ ] GET `/` and GET `/products/:id` work.

## Task 2 — Mongoose + seed (6 marks)
- [ ] Product schema has required trimmed name.
- [ ] Price is required and >= 0.
- [ ] Category is required and enum has at least 3 categories.
- [ ] Image and description are strings.
- [ ] Stock is >= 0 and defaults to 10.
- [ ] Timestamps enabled.
- [ ] Seed deletes old products and inserts exactly P=11 products.
- [ ] Re-running seed does not create duplicates.

## Task 3 — Dynamic pages + errors (8 marks)
- [ ] Home uses `Product.find()` and EJS loop, no hardcoded cards.
- [ ] Product price uses 2 decimal places.
- [ ] Empty state says `No products available`.
- [ ] Product detail uses `findById()`.
- [ ] Missing/invalid product shows styled `Product not found` 404.
- [ ] Unknown URL has catch-all 404.
- [ ] Last middleware is four-argument error handler with generic 500.

## Task 4 — Session cart add (6 marks)
- [ ] express-session and connect-flash installed.
- [ ] Session secret loaded from `.env`.
- [ ] Cookie uses httpOnly, SameSite=Lax and one-hour maxAge.
- [ ] Product detail form POSTs to `/cart/add/:id`.
- [ ] Product exists and stock checked.
- [ ] Maximum Q=6 and stock are enforced.
- [ ] Success/error flash and redirect-after-POST implemented.

## Task 5 — Cart display and totals (8 marks)
- [ ] GET `/cart` loads cart products with one `$in` query.
- [ ] Image, name, price, quantity and line total displayed.
- [ ] Subtotal calculated server-side.
- [ ] Shipping PKR 200 below PKR 2,800; otherwise free.
- [ ] Grand total calculated server-side.
- [ ] Free-shipping remaining amount shown.
- [ ] Empty message says `Your cart is empty` with shop link.

## Task 6 — Cart update/remove (6 marks)
- [ ] Update route implemented.
- [ ] Quantity <= 0 removes item.
- [ ] Quantity > 6 or stock rejected.
- [ ] Remove route implemented.
- [ ] Clear-cart route implemented.
- [ ] Deleted products removed from session with flash message.

## Task 7 — Shared middleware/logging (5 marks)
- [ ] `res.locals.cartCount` is total quantity.
- [ ] `res.locals.flash` exposes success/error messages.
- [ ] Header shows cart badge and one-time messages.
- [ ] Custom request logger prints method, URL, status and duration.

## Submission (5 marks)
- [ ] At least six meaningful commits pushed to GitHub (follow instructor's task-by-task commit rule).
- [ ] README contains name, registration, N/P/Q/T, setup, env vars, routes, changed files, AI disclosure.
- [ ] `FA24-BCS-028-final.pdf` includes name/registration, task headings, code text and real screenshots.
- [ ] Screenshot of MongoDB products collection and both 404 cases included.
