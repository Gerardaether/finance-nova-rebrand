# Finance Nova Rebrand

Marketing site for Finance Nova built with Next.js 15, React 19, Tailwind CSS 4, and Bun.

## Stack

- Next.js App Router in `src/app`
- Shared UI and sections in `src/components`
- Localized copy in `src/lib/i18n`
- Contact form endpoint in `src/app/api/contacto/route.ts`

## Development

```bash
bun install
bun run dev
```

The local dev server runs at `http://localhost:3000`.

## Scripts

- `bun run dev` — start the development server
- `bun run lint` — run ESLint
- `bun run build` — create a production build
- `bun run start` — serve the production build

## Environment

Create `.env.local` with the variables required by the contact form:

```bash
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_GA_ID=G-MGXDHQ7CJQ
```

## Project Notes

- Main landing page: `src/app/page.tsx`
- Platform page: `src/app/plataforma/page.tsx`
- AgentNova page: `src/app/agentnova/page.tsx`
- Legal pages live in `src/app/*`

## Validation

```bash
bun run lint
bunx tsc --noEmit
bun run build
```


## Analytics

- Google Analytics 4 only loads after the user accepts analytics cookies.
- If consent is revoked, analytics storage is denied and existing GA cookies are cleared in the browser.
