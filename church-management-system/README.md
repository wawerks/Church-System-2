This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Read-only React demo

The Next.js app supports a database-free preview using sample data. Set `DEMO_MODE=true` to bypass login, serve sample records through an in-memory read-only Prisma substitute, and show a demo notice. Mutations are rejected and no database connection is created. Leave this variable unset or set it to `false` for the regular database-backed application.

To run the preview locally in PowerShell:

```powershell
$env:DEMO_MODE = "true"
npm run dev
```

For a separate Vercel demo deployment, configure:

- **Root Directory:** `church-management-system`
- **Framework Preset:** Next.js
- **Build Command:** `npm run build`
- **Output Directory:** leave the default
- **Environment Variable:** `DEMO_MODE=true`

The project generates the Prisma client during install, which is required for Next.js to compile the existing server-rendered app. Vercel deploys this as a Next.js app, not as a plain static site, but demo mode does not require `DATABASE_URL` or a database service.

The standalone visual mockup at [`static/index.html`](./static/index.html) remains available for simple static hosting, but it is a separate interface and is not the React app.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
