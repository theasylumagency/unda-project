# unda.pro homepage

Bilingual (`/en`, `/ka`) homepage for unda.pro, implemented with Next.js 16 App Router, React 19, TypeScript, GSAP, and responsive SVG-based workflow diagrams.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route chooses a locale from the saved preference, deployment country headers, or browser language. Manual language selection is stored in the `unda_locale` cookie.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `CONTACT_WEBHOOK_URL` | Production contact flow | Server-side destination for validated inquiry submissions. |
| `CONTACT_WEBHOOK_BEARER_TOKEN` | No | Bearer token sent to the contact webhook. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site origin; defaults to `https://unda.pro`. |
| `NEXT_PUBLIC_LOGIN_URL` | No | Login destination; defaults to `https://app.unda.pro/`. |
| `NEXT_PUBLIC_FINANCE_OPERATOR_STATUS` | No | Set to `available` to enable the Finance product link; otherwise it remains `development`. |
| `NEXT_PUBLIC_FINANCE_OPERATOR_URL` | No | Finance product destination; defaults to `https://finance.unda.pro/`. |

When `CONTACT_WEBHOOK_URL` is not configured, the inquiry form intentionally returns a service error instead of claiming that a message was delivered.

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The homepage supports reduced motion, keyboard navigation, locale-specific metadata and social images, mobile document-flow fallbacks, and a progressively enhanced static layout.
