# NestJS Products CRUD

Run the app in watch mode with `npm run start:dev` (server listens on `http://localhost:3000`).

- `GET /products`: Lists all products, with optional combinable query filters (`category`, `inStock`, `minPrice`, `maxPrice`).
- `GET /products/category/:category`: Lists all products in a given category (declared before `:id` because Nest matches routes top-to-bottom, so parameterized `:id` would otherwise swallow `category` as an ID).
- `GET /products/:id`: Returns a single product by numeric ID (400 if non-numeric, 404 if not found).
- `POST /products`: Creates a new product from the validated request body and returns `201`.
- `PATCH /products/:id`: Partially updates an existing product (only the fields sent) and returns `404` if missing.
- `DELETE /products/:id`: Deletes a product by ID and returns `204`.
