# CareSurgical Express API (ES Modules)

This backend uses ES Modules throughout (`import` / `export`). CommonJS `require()` and `module.exports` are not used in application source.

## Setup
1. Copy `.env.example` to `.env` and set your local MySQL credentials and a private JWT secret (at least 32 characters).
2. Run `npm install`.
3. Run `npm run db:init` to create the database tables and starter catalogue.
4. Run `npm run admin:create` to create the first admin account.
5. Run `npm run dev`.

API base: `http://localhost:5000/api`

Public routes: `GET /health`, `GET /products`, `GET /categories`, `POST /enquiries`. Admin routes include login/session, product/category management, image uploads, enquiries, and dashboard summary. Frontends must send requests with credentials enabled for cookie authentication.
