<div align="center">
  <a href="https://www.devdavidrobert.com">
    <img src="./docs/portfolio-banner.svg" alt="David Robert — Software developer and data analyst" width="100%" />
  </a>

  <h1>David Robert · Portfolio</h1>

  <p>A personal portfolio showcasing web development, data analysis, and sales operations work.</p>

  <p>
    <a href="https://www.devdavidrobert.com"><strong>Visit the website ↗</strong></a>
    &nbsp;·&nbsp;
    <a href="https://www.devdavidrobert.com/projects">Projects</a>
    &nbsp;·&nbsp;
    <a href="https://www.devdavidrobert.com/about">About</a>
    &nbsp;·&nbsp;
    <a href="https://www.devdavidrobert.com/contact">Contact</a>
  </p>

  <a href="https://github.com/devdavidrobert/devdavidrobert/actions/workflows/ci.yml">
    <img src="https://github.com/devdavidrobert/devdavidrobert/actions/workflows/ci.yml/badge.svg" alt="CI status" />
  </a>
</div>

## Overview

Built with Next.js, React, and TypeScript, the site presents David Robert’s work in Nairobi, Kenya. The interface uses a dark technology-inspired design, a procedural data visualization, responsive layouts, and an optional light theme.

### Features

- **Project showcases** with screenshots, technology stacks, and individual case studies
- **Experience and skills** covering software development, analytics, and sales operations
- **Field notes** with individual articles
- **Contact form** backed by a Next.js API route and Resend, with validation, a honeypot, and rate limiting
- **Responsive navigation** and a persistent theme preference
- **SEO support** through page metadata, a sitemap, and structured data

### Technology

| Area | Tools |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Styling | CSS, Tailwind CSS |
| Email | Resend |
| Rate limiting | Upstash Redis when configured, with an in-memory fallback |
| Quality checks | ESLint, TypeScript, GitHub Actions |
| Hosting | Vercel |

## Getting started

Use Node.js 20.9 or newer and npm. The CI workflow uses Node.js 22.

```bash
git clone https://github.com/devdavidrobert/devdavidrobert.git
cd devdavidrobert
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The portfolio runs without email credentials. Sending through the contact form requires the configuration below.

## Environment variables

Set these in `.env.local` for development or in your hosting provider’s environment settings for deployment.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for sending contact messages |
| `RESEND_FROM_EMAIL` | Sender address on a domain verified with Resend |
| `RESEND_TO_EMAIL` | Recipient for contact messages |
| `UPSTASH_REDIS_REST_URL` | Optional Upstash Redis REST URL for shared rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Optional Upstash Redis REST token |
| `TURNSTILE_SECRET_KEY` | Enables server-side Turnstile verification when set. The client must also submit a token before enabling it. |

Keep credentials out of version control. The contact API currently falls back to the portfolio’s default sender and recipient when the corresponding address variables are unset.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |

## Repository structure

```text
app/                    Routes, layouts, styles, and contact API
components/             Shared interface and page components
context/                Theme preference state
lib/                    Portfolio content and email helper
assets/                 Project images, portrait, and local fonts
public/                 Public static assets
docs/                   Repository artwork
.github/workflows/      GitHub Actions CI
```

## Deployment

Deploy the repository on [Vercel](https://vercel.com) using the Next.js preset. Add the environment variables needed for contact delivery and rate limiting in the project settings. GitHub Actions runs linting, type checking, and the production build on pushes and pull requests targeting `main`.

The production site is [www.devdavidrobert.com](https://www.devdavidrobert.com).

## Connect

[GitHub](https://github.com/devdavidrobert) · [LinkedIn](https://www.linkedin.com/in/david-robert-ny/) · [Email](mailto:devdavidrobert@gmail.com)
