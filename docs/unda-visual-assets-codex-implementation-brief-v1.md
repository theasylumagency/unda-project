# unda.pro Visual Assets — Codex Implementation Brief v1

**Status:** Approved for implementation  
**Scope:** Favicon, app icons, Open Graph images, social assets, metadata, manifest, and reusable product-brand configuration  
**Target:** Next.js App Router  
**Primary brand mark:** Editorial Beam  
**Default product:** `unda.pro` / Core Platform

---

## 1. Objective

Integrate the approved unda.pro visual asset system into the production Next.js application without changing the approved logo geometry or visual direction.

The implementation must provide:

1. correct favicon and app-icon behavior;
2. static default Open Graph images for each product;
3. a reusable dynamic OG system for inner pages;
4. typed metadata configuration;
5. PWA manifest support;
6. product-aware branding for:
   - `unda.pro`
   - `social.unda.pro`
   - `finance.unda.pro`
   - Custom AI Operators;
7. a clean asset structure that can be reused by future unda.pro products.

This task is integration and infrastructure work. It is **not** a logo-redesign task.

---

## 2. Approved assets

Use the already approved production packages:

### Vector master

- `unda-editorial-beam-primary.svg`
- `unda-editorial-beam-dark.svg`
- `unda-editorial-beam-light.svg`
- corresponding PNG previews

### Favicon and app icons

- `favicon.svg`
- `favicon.ico`
- `icon-16.png`
- `icon-32.png`
- `icon-48.png`
- `apple-touch-icon.png`
- `icon-192.png`
- `icon-256.png`
- `icon-512.png`
- `icon-1024.png`
- `icon-maskable-512.png`
- `safari-pinned-tab.svg`

### Default OG images

- `og-unda-default.png`
- `og-social-default.png`
- `og-finance-default.png`
- `og-custom-default.png`

### Social assets

- core and product avatars;
- LinkedIn cover;
- X header;
- Facebook cover;
- presentation cover;
- universal wide cover.

Do not regenerate, redraw, recolor, crop, stretch, or reinterpret these assets during implementation.

---

## 3. Architecture decision

### Recommended deployment model

Use one shared codebase, but configure each public product deployment with environment variables.

Do **not** detect the product from the request hostname inside `generateMetadata()` unless the existing infrastructure absolutely requires a single multi-host deployment.

Preferred environment variables:

```env
NEXT_PUBLIC_UNDA_PRODUCT=core
NEXT_PUBLIC_SITE_URL=https://unda.pro
```

Allowed values:

```ts
type UndaProduct = "core" | "social" | "finance" | "custom"
```

Examples:

```env
# unda.pro
NEXT_PUBLIC_UNDA_PRODUCT=core
NEXT_PUBLIC_SITE_URL=https://unda.pro
```

```env
# social.unda.pro
NEXT_PUBLIC_UNDA_PRODUCT=social
NEXT_PUBLIC_SITE_URL=https://social.unda.pro
```

```env
# finance.unda.pro
NEXT_PUBLIC_UNDA_PRODUCT=finance
NEXT_PUBLIC_SITE_URL=https://finance.unda.pro
```

This keeps metadata static, predictable, cacheable, and deployment-specific.

---

## 4. Target file structure

Adapt paths to the existing project structure, but preserve this logical organization:

```text
app/
  favicon.ico
  icon.png
  apple-icon.png
  opengraph-image.png
  twitter-image.png
  opengraph-image.alt.txt
  twitter-image.alt.txt
  manifest.ts
  layout.tsx

public/
  brand/
    logo/
      unda-editorial-beam-primary.svg
      unda-editorial-beam-primary.png
      unda-editorial-beam-dark.svg
      unda-editorial-beam-light.svg

    icons/
      favicon.svg
      icon-16.png
      icon-32.png
      icon-48.png
      apple-touch-icon.png
      icon-192.png
      icon-256.png
      icon-512.png
      icon-1024.png
      icon-maskable-512.png
      safari-pinned-tab.svg

    og/
      og-unda-default.png
      og-social-default.png
      og-finance-default.png
      og-custom-default.png

    social/
      avatar-core-dark-1024.png
      avatar-core-light-1024.png
      avatar-social-1024.png
      avatar-finance-1024.png
      avatar-custom-1024.png
      linkedin-company-cover-4200x700.png
      x-header-1500x500.png
      facebook-cover-1640x624.png
      presentation-cover-1920x1080.png
      universal-wide-cover-2400x800.png

src/
  brand/
    brand-config.ts
    metadata.ts
    og/
      create-og-image.tsx
      og-types.ts
```

The special metadata files in `app/` are deliberate. Keep the reusable source assets in `public/brand/`, but expose the default metadata assets through the App Router file conventions.

---

## 5. Product configuration

Create:

```text
src/brand/brand-config.ts
```

Recommended shape:

```ts
export type UndaProduct = "core" | "social" | "finance" | "custom"

export type BrandConfig = {
  key: UndaProduct
  domain: string
  siteName: string
  title: string
  description: string
  eyebrow: string
  accent: `#${string}`
  defaultOgImage: string
  ogAlt: string
  manifestName: string
  manifestShortName: string
}

export const BRAND_CONFIG: Record<UndaProduct, BrandConfig> = {
  core: {
    key: "core",
    domain: "unda.pro",
    siteName: "unda.pro",
    title: "unda.pro — AI Operator Platform",
    description:
      "AI operators built to organize recurring work and reduce constant manual attention.",
    eyebrow: "AI Operator Platform",
    accent: "#D8D8D3",
    defaultOgImage: "/brand/og/og-unda-default.png",
    ogAlt: "unda.pro — AI Operator Platform",
    manifestName: "unda.pro",
    manifestShortName: "unda",
  },

  social: {
    key: "social",
    domain: "social.unda.pro",
    siteName: "social.unda.pro",
    title: "social.unda.pro — Your Social Media Operator",
    description:
      "From Brand Brain to content, review, scheduling, and direct publishing.",
    eyebrow: "Social Operator",
    accent: "#FF2D7A",
    defaultOgImage: "/brand/og/og-social-default.png",
    ogAlt: "social.unda.pro — Your social media operator",
    manifestName: "social.unda.pro",
    manifestShortName: "unda social",
  },

  finance: {
    key: "finance",
    domain: "finance.unda.pro",
    siteName: "finance.unda.pro",
    title: "finance.unda.pro — Finance Operator",
    description:
      "Finance operations that remain continuously organized, visible, and under control.",
    eyebrow: "Finance Operator",
    accent: "#00D1A1",
    defaultOgImage: "/brand/og/og-finance-default.png",
    ogAlt: "finance.unda.pro — Finance operations, continuously organized",
    manifestName: "finance.unda.pro",
    manifestShortName: "unda finance",
  },

  custom: {
    key: "custom",
    domain: "unda.pro",
    siteName: "unda.pro",
    title: "Custom AI Operators — unda.pro",
    description:
      "Purpose-built AI operators designed around unique business processes and workflows.",
    eyebrow: "Custom AI Operators",
    accent: "#7A5CFF",
    defaultOgImage: "/brand/og/og-custom-default.png",
    ogAlt: "unda.pro — Custom AI Operators",
    manifestName: "unda.pro",
    manifestShortName: "unda",
  },
}

export function getBrandConfig(): BrandConfig {
  const key =
    (process.env.NEXT_PUBLIC_UNDA_PRODUCT as UndaProduct | undefined) ?? "core"

  return BRAND_CONFIG[key] ?? BRAND_CONFIG.core
}
```

### Validation

Add an explicit runtime validation for `NEXT_PUBLIC_SITE_URL`.

Fail early during build when:

- the value is missing in production;
- the value is not a valid absolute URL;
- the product key is unsupported.

Do not silently generate metadata with `localhost` in production.

---

## 6. Root metadata

Create a reusable helper in:

```text
src/brand/metadata.ts
```

Then use it in `app/layout.tsx`.

Recommended implementation:

```ts
import type { Metadata, Viewport } from "next"
import { getBrandConfig } from "@/brand/brand-config"

const brand = getBrandConfig()

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
)

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: brand.title,
    template: `%s — ${brand.domain}`,
  },

  description: brand.description,
  applicationName: brand.siteName,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "ka_GE",
    url: "/",
    siteName: brand.siteName,
    title: brand.title,
    description: brand.description,
  },

  twitter: {
    card: "summary_large_image",
    title: brand.title,
    description: brand.description,
  },

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
}
```

### Important

Because the default OG and Twitter images are supplied through App Router metadata files, do not duplicate image declarations unless the project architecture requires explicit URLs.

Use `metadataBase` so relative metadata URLs resolve correctly.

Keep `viewport` separate from `metadata`.

---

## 7. App Router metadata files

For every deployment, copy the correct product default files during setup or build.

### Core deployment

```text
app/opengraph-image.png  <- og-unda-default.png
app/twitter-image.png    <- og-unda-default.png
```

### Social deployment

```text
app/opengraph-image.png  <- og-social-default.png
app/twitter-image.png    <- og-social-default.png
```

### Finance deployment

```text
app/opengraph-image.png  <- og-finance-default.png
app/twitter-image.png    <- og-finance-default.png
```

### Custom route or deployment

```text
app/opengraph-image.png  <- og-custom-default.png
app/twitter-image.png    <- og-custom-default.png
```

Add matching alt files:

```text
app/opengraph-image.alt.txt
app/twitter-image.alt.txt
```

The alt text must come from `brand.ogAlt`.

### Preferred automation

Add a small prebuild script:

```text
scripts/sync-brand-assets.mjs
```

Responsibilities:

1. read `NEXT_PUBLIC_UNDA_PRODUCT`;
2. select the correct default OG image;
3. copy it to:
   - `app/opengraph-image.png`
   - `app/twitter-image.png`;
4. write the two alt text files;
5. copy the canonical favicon and app icons;
6. fail on unsupported product values.

Add it before `next build`:

```json
{
  "scripts": {
    "prebuild": "node scripts/sync-brand-assets.mjs",
    "build": "next build"
  }
}
```

Do not make this script modify source assets in `public/brand/`.

---

## 8. Favicon and app-icon mapping

Use:

```text
app/favicon.ico       <- public/brand/icons/favicon.ico
app/icon.png          <- public/brand/icons/icon-512.png
app/apple-icon.png    <- public/brand/icons/apple-touch-icon.png
```

Keep these reusable files too:

```text
public/brand/icons/favicon.svg
public/brand/icons/icon-maskable-512.png
public/brand/icons/safari-pinned-tab.svg
```

### Rules

- `favicon.ico` is the default browser fallback.
- `app/icon.png` is the App Router application icon.
- `app/apple-icon.png` is the Apple touch icon.
- Do not use the full wordmark as a favicon.
- Do not replace the micro-mark with the full Editorial Beam composition at 16 px.
- Do not add product accent colors to the core favicon in v1.

---

## 9. Manifest

Create:

```text
app/manifest.ts
```

Recommended implementation:

```ts
import type { MetadataRoute } from "next"
import { getBrandConfig } from "@/brand/brand-config"

export default function manifest(): MetadataRoute.Manifest {
  const brand = getBrandConfig()

  return {
    name: brand.manifestName,
    short_name: brand.manifestShortName,
    description: brand.description,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/brand/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
```

Do not enable service-worker behavior as part of this task. The manifest is required; offline PWA functionality is out of scope.

---

## 10. Dynamic OG system

### Scope

Use static default OG images for product homepages.

Use dynamic OG generation only for pages whose title or subject changes, such as:

- case studies;
- custom operator pages;
- documentation pages;
- articles;
- pricing pages;
- future product detail pages.

Create:

```text
src/brand/og/create-og-image.tsx
```

The helper must accept:

```ts
export type OgImageInput = {
  eyebrow: string
  title: string
  subtitle?: string
  domain?: string
  product?: UndaProduct
}
```

### Visual constraints

The generated image must remain faithful to the approved OG system:

- size: `1200 × 630`;
- black background;
- ivory typography;
- product accent used only for:
  - eyebrow;
  - thin rule;
  - signal field;
  - domain;
- Editorial Beam mark on the right;
- title maximum: 2 lines;
- subtitle maximum: 2 lines;
- no gradients that are not part of the approved signal field;
- no screenshots;
- no generic AI illustrations;
- no decorative icons.

### Text limits

Enforce:

```ts
const LIMITS = {
  eyebrow: 25,
  title: 65,
  subtitle: 110,
}
```

Behavior:

1. normalize whitespace;
2. trim overlong text;
3. use an ellipsis only as a last resort;
4. reduce title size once before truncation;
5. never allow a third title line.

### Route example

```text
app/work/[slug]/opengraph-image.tsx
```

Recommended shape:

```tsx
import { createOgImage } from "@/brand/og/create-og-image"

export const alt = "unda.pro case study"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"
export const runtime = "nodejs"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  return createOgImage({
    eyebrow: "Case Study",
    title: page.title,
    subtitle: page.summary,
    product: "core",
  })
}
```

Use the Node.js runtime for reading approved local image assets from the filesystem.

Do not fetch the logo from the deployed public URL during image generation.

### Local mark loading

Read:

```text
public/brand/logo/unda-editorial-beam-primary.png
```

using `node:fs/promises`, convert it to a base64 data URL, and supply it to the OG `<img>` element.

Cache the file-loading helper where appropriate.

### Typography

Reuse fonts already licensed and present in the project.

Do not add or download a new font during this task.

If the project has no approved local editorial serif font, use the existing production serif fallback temporarily and create a separate follow-up issue for typography refinement. Do not block metadata integration.

---

## 11. Subdomain rules

### Preferred

Each subdomain deployment receives:

```env
NEXT_PUBLIC_UNDA_PRODUCT=<product>
NEXT_PUBLIC_SITE_URL=<absolute URL>
```

The same codebase then resolves:

- metadata;
- manifest name;
- OG defaults;
- accent color;
- alt text;
- domain label.

### Not allowed by default

Do not:

- read `headers()` in every metadata function;
- make all pages dynamic solely to detect a hostname;
- maintain four unrelated metadata implementations;
- hard-code `unda.pro` URLs inside reusable product components;
- infer product identity from browser-side JavaScript.

---

## 12. Social assets

Place social covers and avatars in `public/brand/social/`.

They are distribution assets, not runtime UI dependencies.

Do not load 4K social cover files on the website.

The website may use:

```text
avatar-core-dark-1024.png
```

only where a high-resolution brand avatar is genuinely required.

For header/navigation UI, use the SVG logo or the appropriate compact icon instead.

---

## 13. Accessibility and semantic requirements

1. Every OG image must have meaningful alt text.
2. UI logo images must have:
   - meaningful alt text when the brand name is not also visible;
   - empty `alt=""` when they are purely decorative beside visible `unda.pro` text.
3. Do not encode essential information only through accent color.
4. Keep contrast high.
5. Do not animate favicon or metadata assets.
6. Respect reduced-motion preferences for any future signal-field animation.

---

## 14. Performance requirements

1. Do not import social cover images into runtime JavaScript bundles.
2. Keep default OG PNGs optimized.
3. Avoid duplicated copies beyond:
   - canonical source in `public/brand/og/`;
   - required App Router metadata copy.
4. Dynamic OG generation should be statically optimized when page data is static.
5. Avoid request-time APIs unless page content genuinely requires them.
6. Do not disable metadata streaming globally.
7. Do not add a third-party metadata or SEO package.

---

## 15. Error handling

The implementation must fail clearly when:

- `NEXT_PUBLIC_UNDA_PRODUCT` is invalid;
- `NEXT_PUBLIC_SITE_URL` is missing in production;
- a selected default OG file is absent;
- a required favicon source is absent;
- dynamic OG page data cannot be resolved.

Dynamic OG failure behavior:

- log a useful server-side error;
- return a valid fallback image based on the product default;
- never return a broken or empty response.

---

## 16. Verification checklist

### Build

- [ ] `next build` completes successfully.
- [ ] TypeScript passes.
- [ ] Lint passes.
- [ ] No unrelated application code is changed.

### Browser icons

- [ ] Browser tab shows the favicon.
- [ ] 16 px favicon remains recognizable.
- [ ] Apple touch icon is correct.
- [ ] PWA icon is not clipped.
- [ ] Maskable icon remains inside the safe area.

### Metadata

- [ ] Page title uses the approved title template.
- [ ] Description is product-specific.
- [ ] Canonical URL is absolute after resolution.
- [ ] Open Graph title and description are present.
- [ ] Twitter card is `summary_large_image`.
- [ ] `theme-color` is black.
- [ ] Manifest loads without errors.

### OG

- [ ] Core root uses `og-unda-default.png`.
- [ ] Social root uses `og-social-default.png`.
- [ ] Finance root uses `og-finance-default.png`.
- [ ] Custom pages use `og-custom-default.png` or the dynamic template.
- [ ] Images render at `1200 × 630`.
- [ ] OG alt text is present.
- [ ] Dynamic titles never exceed two lines.
- [ ] Long titles do not overflow.
- [ ] Signal-field accent matches the selected product.

### External preview testing

Check at least:

- Facebook sharing preview;
- LinkedIn post inspector;
- X card preview behavior;
- Slack;
- Telegram;
- WhatsApp or another messaging preview.

When a platform caches an old image, use its official re-scrape/debug tool or a temporary query string during testing.

---

## 17. Non-goals

Do not include in this task:

- homepage redesign;
- animated logo;
- loading animation;
- product UI color refactor;
- service worker;
- offline PWA behavior;
- SEO content rewrite;
- sitemap redesign;
- robots rules;
- analytics;
- social account setup;
- new font acquisition;
- changing approved copy on the static OG images.

---

## 18. Deliverables

Codex must produce:

1. integrated asset folders;
2. `src/brand/brand-config.ts`;
3. `src/brand/metadata.ts`;
4. `app/manifest.ts`;
5. updated `app/layout.tsx`;
6. special App Router metadata files;
7. `scripts/sync-brand-assets.mjs`;
8. dynamic OG helper;
9. at least one example dynamic OG route;
10. tests for:
    - brand config selection;
    - invalid environment values;
    - OG text clamping;
    - asset sync script;
11. a short implementation report listing:
    - changed files;
    - assumptions;
    - commands run;
    - verification results.

---

## 19. Codex execution instruction

> Implement this brief inside the existing Next.js App Router project. First inspect the current repository structure, metadata implementation, environment-variable conventions, aliases, package scripts, and test setup. Adapt paths to the repository rather than forcing a parallel architecture. Preserve all unrelated behavior and styling. Use the approved assets exactly as supplied. Do not redesign the logo or OG system. Prefer native Next.js Metadata APIs and file conventions. Add no unnecessary dependency. Run typecheck, lint, tests, and production build before finishing. Report any conflict between this brief and the existing architecture instead of silently working around it.

---

## 20. Definition of done

The task is complete when a production build for each configured product produces:

- the correct favicon;
- the correct app icons;
- a valid product-specific manifest;
- correct title and description metadata;
- the correct default Open Graph and Twitter image;
- a reusable dynamic OG route;
- no visual changes outside the approved branding integration;
- no build, type, or lint errors.
