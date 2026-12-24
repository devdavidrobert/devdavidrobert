# David Robert · Portfolio

A Next.js portfolio for David Robert, a software developer and data analyst based in Nairobi, Kenya. It showcases web projects, case studies, professional experience, practical skills, and short engineering notes.

## Getting started

Use Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Contact form

The contact form sends messages through `app/api/contact/route.ts` using Resend. Set `RESEND_API_KEY` in `.env.local` for local use and in your deployment environment. Visitors can also email [devdavidrobert@gmail.com](mailto:devdavidrobert@gmail.com) directly.

## Project structure

```text
app/                    Next.js routes, layout, styles, sitemap, and contact API
assets/images/          Portrait and project screenshots
components/             Page sections and shared interface components
context/                Light/dark theme state
lib/                    Project data, case studies, notes, and email helper
```

## Commands

```bash
npm run dev        # Development server
npm run build      # Production build
npm run start      # Serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Deployment

Deploy on [Vercel](https://vercel.com) with the Next.js preset. The canonical URL is [www.devdavidrobert.com](https://www.devdavidrobert.com).
