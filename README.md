# yuyu-Portfolio

![Astro TypeScript](https://img.shields.io/badge/Astro-TypeScript-0F4C81?style=flat-square&labelColor=24292F) ![Portfolio Illustration](https://img.shields.io/badge/Portfolio-Illustration-0F766E?style=flat-square&labelColor=24292F) [![Live Site](https://img.shields.io/badge/Live-Site-9A3412?style=flat-square&labelColor=24292F)](https://asrock0805.github.io/yuyu-Portfolio/) ![License Dual-MIT Code / Art Reserved](https://img.shields.io/badge/License-Dual--MIT%20Code%20%2F%20Art%20Reserved-475569?style=flat-square&labelColor=24292F)

Originally developed in 2020 as a reference portfolio web design for a
friend's university application; modernized in 2026. Live demo: https://asrock0805.github.io/yuyu-Portfolio/

## Original vs. Current

| Aspect | Original (2020) | Current (2026) |
|---|---|---|
| Stack | jQuery, Bootstrap, FontAwesome | Astro 5, TypeScript strict, Tailwind CSS v4 |
| Images | Uncompressed originals with EXIF | 9 WebP assets, 844 KB total, EXIF stripped |
| Hosting | Static files | GitHub Pages project subpath |
| Icons | None | SVG/PNG plus `favicon.ico` with cache-busting query |
| External requests | CDN libraries | Zero external CDN |

## Develop

```bash
npm install --legacy-peer-deps
npm run dev
npm run build
```

## License

MIT License. Copyright (c) 2026 Yi-Xuan (Starke) Wang.
