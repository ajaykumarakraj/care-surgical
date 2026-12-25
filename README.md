# CareSurgical integrated project

This repository keeps the customer website, admin dashboard and Express API separate.

## Folder layout
- `website/` React + Vite customer website (http://localhost:5173)
- `admin/` React + Vite admin panel (http://localhost:5174/login)
- `backend/` Node.js + Express API (http://localhost:5000/api)

## 1. Backend setup
1. Start MySQL from XAMPP.
2. In `backend/`, copy `.env.example` to `.env`.
3. Keep `DB_USER=root` and `DB_PASSWORD=` blank if your XAMPP root has no password.
4. Generate a secret using `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` and paste it into `JWT_SECRET`.
5. Run `npm install`.
6. Run `npm run db:init` (safe to rerun; it creates tables and inserts the starter catalogue if missing).
7. Run `npm run admin:create` only if you have not already created an admin.
8. Run `npm run dev`.

## 2. Website
Open a new terminal:
```bash
cd website
npm install
npm run dev
```
Open http://localhost:5173

The Products and Request Quote pages use the API. Quote requests are saved in MySQL.

## 3. Admin
Open another terminal:
```bash
cd admin
npm install
npm run dev
```
Open http://localhost:5174/login and sign in with the admin account created by `npm run admin:create`.

The admin panel uses the API for login, product/stock management, enquiries, customers and dashboard counts.

## Important
- Do not share or commit `.env`. This package intentionally contains only `.env.example`.
- The API allows localhost ports 5173 and 5174. If you change Vite ports, update `CLIENT_ORIGINS` in `backend/.env`.
- `VITE_API_URL` can override the default API URL (`http://localhost:5000/api`) by creating `.env` files in each frontend.
- Product image upload and sales/orders reporting are not included. `image_url` can be set through the API, but the current admin form does not upload images.
- The admin cookie is suitable for local development. Before public production deployment, add CSRF protection, HTTPS, strict validation, password reset and backups.


## Product image upload
- Admin > Products > Add Product lets an admin choose a JPG, PNG, WEBP or GIF image (up to 5 MB), enter a customer-facing description, category, price and stock.
- The API stores uploaded images in `backend/uploads/` and saves the image path in MySQL. The website reads the image, name, category, description and price from `GET /api/products`.
- Keep `backend/uploads/` backed up. For production hosting, configure persistent storage or object storage and HTTPS. Set `IMAGE_ORIGINS` in `backend/.env` to your API image origin (for example `https://api.example.com`) when deploying.
- After updating the backend package, run `npm install` inside `backend`.
