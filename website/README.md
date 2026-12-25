# CareSurgical Website

Responsive React + TypeScript website starter for CareSurgical.

## Setup

1. Install Node.js (LTS).
2. Open a terminal in this project folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite, usually http://localhost:5173.

## Build

```bash
npm run build
```

## Important before publishing

- In `src/pages/RequestQuote.tsx`, replace `YOUR_EMAIL@example.com` with the official CareSurgical email address.
- In `src/components/layout/Footer.tsx` and `src/pages/Contact.tsx`, replace placeholder phone/email details.
- Product photos are demo images from Unsplash. Replace them with genuine product photos and ensure you have permission to use them.
- Product descriptions are illustrative. Confirm product specifications, certifications, packaging and availability with suppliers before publishing.
- The enquiry form currently opens the visitor's email app. It does not save enquiries. A backend/API can be connected later.
- Online payment and checkout are intentionally not included.

## Pages

- `/` Home
- `/products` Product catalogue with search and category filters
- `/about` About CareSurgical
- `/contact` Contact details
- `/request-quote` Bulk enquiry form


## Admin dashboard (separate React app)

The `admin/` folder is a separate Vite + React + TypeScript application.

```bash
cd admin
npm install
npm run dev
```

Open the Vite URL and navigate to `/admin`.

Admin pages: Dashboard, Products, Enquiries, Customers, Reports and Settings.
This is a frontend UI prototype using sample data. Authentication, database persistence,
live enquiries, inventory APIs and role permissions must be implemented in the backend
before using it in production.
