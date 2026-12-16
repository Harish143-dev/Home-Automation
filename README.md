# AT Smart Living

Next.js marketing website for Anusha Technovision, with an Express API and a PostgreSQL database for inquiries, careers and content management. The committed project catalog and four original articles render independently of the database.

## Local development

Run `npm ci` at the repository root, then run `npm ci` in `backend`. Copy `backend/.env.example` to `backend/.env`, set `NODE_ENV=development`, and supply the connection string for your PostgreSQL instance. From `backend`, run `npx prisma generate`, `npx prisma migrate deploy`, then `npm run dev`. From the repository root, run `npm run dev` and open `http://localhost:3000`.

The Next.js server forwards browser requests under `/api` to `http://127.0.0.1:5000/api` during development. Set `INTERNAL_API_URL` in the frontend environment if the backend listens elsewhere. Check `/api/health/` through the frontend to verify the route and database connection. `ADMIN_EMAIL` and `ADMIN_PASSWORD` on the backend optionally initialize an admin account.

## Production

The frontend uses the Next.js standalone server. Run `npm run build` and use the Dockerfile or a Next.js-compatible host such as Vercel. On Vercel, set `INTERNAL_API_URL` to the publicly reachable HTTPS base URL of the Express service, including `/api`, and set `NEXT_PUBLIC_SITE_URL` to the public frontend origin. The frontend uses that origin for canonical links, robots.txt, and the sitemap.

For the full stack, follow [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md). Express needs PostgreSQL, a strong `JWT_SECRET`, and persistent storage for its uploads and private résumés. Serve the database privately. If Express is behind Nginx, use the trusted proxy hop count for your deployment. Set the backend SMTP variables to enable inquiry and career notifications.

The frontend-only preview can show the included articles and projects while the API is unavailable. Forms and admin features require a reachable backend. Form submissions against an unavailable API show a retryable error. `NEXT_PUBLIC_GA_ID` optionally enables Google Analytics and records conversion events after accepted submissions.

## Verification

Run `npm run lint`, `npm run build`, and `npm --prefix backend run build`. With a test database, verify public content, inquiries, newsletter signup, brochure downloads, job applications, and authenticated résumé downloads.
