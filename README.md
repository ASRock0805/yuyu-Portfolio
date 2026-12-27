# yuyu-Portfolio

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
