# David Robert · Portfolio

A Next.js portfolio for David Robert, a software developer and data analyst based in Nairobi, Kenya. The site presents selected web projects, professional experience, practical skills, short notes and music.

## Getting started

Use Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Contact form

The contact form sends messages through the Next.js contact route using Resend. Set `RESEND_API_KEY` in `.env.local` for local use and in the Vercel project environment for deployment. Visitors can also email [devdavidrobert@gmail.com](mailto:devdavidrobert@gmail.com) directly.

## Project structure

```text
app/                    Next.js routes, layout, styles and sitemap
  api/contact/          Contact endpoint
  notes/                Notes index and individual articles
assets/images/          Project screenshots and logo
components/             Page sections and shared interface components
context/                Theme, navigation and music state
lib/                    Project data, case studies, notes and utilities
public/                 Images, audio and other static files
types/                  TypeScript declarations
```

Edit project details in `lib/data.ts` and `lib/case-studies.ts`. Notes live in `lib/notes.ts`. Global styles are in `app/globals.css`.

## Commands

```bash
npm run dev        # Development server
npm run build      # Production build
npm run start      # Serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Deployment

Connect the repository to [Vercel](https://vercel.com), configure the contact form environment variable and deploy with the Next.js preset. The canonical URL is [www.devdavidrobert.com](https://www.devdavidrobert.com). The application redirects the configured Vercel hostname and the apex domain to the canonical host. Configure the same domains in the Vercel project for those redirects to receive traffic. Enable Vercel Web Analytics to collect page views and the homepage section events.

## Contact

- [Website](https://www.devdavidrobert.com)
- [Email](mailto:devdavidrobert@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/david-robert-ny/)
