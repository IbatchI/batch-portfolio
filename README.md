# batch-portfolio

Terminal-styled personal portfolio for Lucas Hernandez. Built with Next.js, Tailwind CSS, and bilingual content (ES/EN).

## Stack

- Next.js App Router (`app/[locale]`)
- Feature layout under `src/features/portfolio` and `src/features/shared`
- Dictionaries in `src/features/shared/lib/locales/{es,en}/common.json`
- Structured content in `src/features/shared/lib/portfolio-data.ts`

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Locale is detected from `Accept-Language` and rewritten to `/es` or `/en`.

## Scripts

- `pnpm dev` - development server
- `pnpm build` - production build
- `pnpm start` - run production build
- `pnpm lint` - ESLint
- `pnpm test:e2e` - builds the site and checks header, console, and archive navigation in the installed Google Chrome (desktop and mobile)
