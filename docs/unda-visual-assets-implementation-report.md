# unda.pro Visual Assets Implementation Report

## Changed files

- Added canonical brand assets under `public/brand/logo`, `public/brand/icons`, `public/brand/og`, and `public/brand/social`.
- Added brand configuration and metadata helpers in `src/brand/brand-config.ts` and `src/brand/metadata.ts`.
- Added dynamic OG infrastructure in `src/brand/og/create-og-image.tsx` and `src/brand/og/og-types.ts`.
- Added App Router manifest support in `src/app/manifest.ts`.
- Replaced the previous locale OG/icon overrides with product-synced static metadata files under `src/app/[locale]`.
- Added `scripts/sync-brand-assets.mjs` and wired it to `prebuild`.
- Updated `src/app/[locale]/layout.tsx` and `src/app/[locale]/page.tsx` to use shared brand metadata and validated site URLs.
- Added tests for brand config, invalid environment values, OG text clamping, and asset syncing.

## Assumptions

- The project uses localized homepage routes (`/en` and `/ka`), so default OG and Twitter image files are colocated in `src/app/[locale]` instead of the app root. This keeps Next.js 16 metadata resolution attached to the locale layout's `metadataBase` and preserves the existing locale-specific `<html lang>`.
- `core` is the default product when `NEXT_PUBLIC_UNDA_PRODUCT` is not set.
- Production builds must set `NEXT_PUBLIC_SITE_URL`; missing or invalid values fail the build.

## Commands run

- `node scripts/sync-brand-assets.mjs`
- `npm.cmd test`
- `npm.cmd run typecheck`
- `npm.cmd run lint`
- `NEXT_PUBLIC_UNDA_PRODUCT=core NEXT_PUBLIC_SITE_URL=https://unda.pro npm.cmd run build`
- `NEXT_PUBLIC_UNDA_PRODUCT=social NEXT_PUBLIC_SITE_URL=https://social.unda.pro npm.cmd run build`
- `NEXT_PUBLIC_UNDA_PRODUCT=finance NEXT_PUBLIC_SITE_URL=https://finance.unda.pro npm.cmd run build`
- `NEXT_PUBLIC_UNDA_PRODUCT=custom NEXT_PUBLIC_SITE_URL=https://unda.pro npm.cmd run build`

## Verification results

- Tests passed: 11/11.
- TypeScript passed with `next typegen && tsc --noEmit`.
- ESLint passed.
- Production builds passed for core, social, finance, and custom.
- Core default synced files match `public/brand/og/og-unda-default.png` by SHA-256 hash.
