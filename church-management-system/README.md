This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Static demo deployment

The standalone frontend demo lives in [`static/index.html`](./static/index.html). It uses sample data in the browser and does not connect to the app's API or database. Demo edits are temporary and reset when the page is refreshed.

To deploy only this demo from the repository on Vercel, create a **separate Vercel project** and configure it as follows:

- **Root Directory:** `church-management-system/static`
- **Framework Preset:** Other
- **Build Command:** leave empty (no build is needed)
- **Output Directory:** `.`

This keeps the existing Next.js app and database setup unchanged; the separate project serves only the static demo directory. Do not use the repository's root Vercel project configuration for this demo deployment.

For local preview, open `static/index.html` in a browser or serve the `static` directory with any static file server.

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
