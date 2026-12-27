# Design Document — yuyu-Portfolio v2.0

## 1. Purpose and Scope

Modernization of the 2020 university-application reference portfolio,
preserving its Traditional Chinese content and artwork categories.

## 2. Frontend Architecture

```mermaid
flowchart LR
  Data["src/data/artworks.ts (typed model)"] --> Routes["Static routes"]
  Layout["Base layout (nav, theme)"] --> Routes
  Assets["public/images (WebP, EXIF stripped)"] --> Build["Astro static build"]
  Routes --> Build
  Build --> Pages["GitHub Pages /yuyu-Portfolio/"]
```

## 3. Media Optimization Strategy

Originals were resized (banner at most 1600 px, artworks at
most 1200 px), converted to WebP at quality 80, and re-encoded without
EXIF metadata, yielding under 1 MB total. Intrinsic dimensions and lazy
loading prevent layout shift.

## 4. Hosting

GitHub Pages project site with `base: "/yuyu-Portfolio"`; all links
and images resolve through `import.meta.env.BASE_URL`.

## 5. Known Limitations

- The legacy video page's external embeds were dropped.
- Artwork titles are category-based; original captions were minimal.

Icons ship as SVG/PNG plus `favicon.ico` with a cache-busting query.
