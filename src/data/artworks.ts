/** Portfolio artwork model. */
export interface Artwork {
  /** Public image path relative to the site base. */
  src: string;
  /** Semantic alternative text. */
  alt: string;
  /** Category label in Traditional Chinese. */
  category: string;
  /** Intrinsic width in pixels (CLS prevention). */
  width: number;
  /** Intrinsic height in pixels (CLS prevention). */
  height: number;
}

/** Optimized WebP artworks (EXIF stripped at build preparation). */
export const artworks: Artwork[] = [
  {
    "src": "images/hand-painting-01.webp",
    "alt": "手繪作品 01",
    "category": "手繪作品",
    "width": 595,
    "height": 842
  },
  {
    "src": "images/hand-painting-02.webp",
    "alt": "手繪作品 02",
    "category": "手繪作品",
    "width": 849,
    "height": 1200
  },
  {
    "src": "images/hand-painting-03.webp",
    "alt": "手繪作品 03",
    "category": "手繪作品",
    "width": 848,
    "height": 1200
  },
  {
    "src": "images/hand-painting-04.webp",
    "alt": "手繪作品 04",
    "category": "手繪作品",
    "width": 848,
    "height": 1200
  },
  {
    "src": "images/computer-graphics-01.webp",
    "alt": "電腦繪圖 01",
    "category": "電腦繪圖",
    "width": 848,
    "height": 1200
  },
  {
    "src": "images/computer-graphics-02.webp",
    "alt": "電腦繪圖 02",
    "category": "電腦繪圖",
    "width": 848,
    "height": 1200
  },
  {
    "src": "images/computer-graphics-03.webp",
    "alt": "電腦繪圖 03",
    "category": "電腦繪圖",
    "width": 848,
    "height": 1200
  },
  {
    "src": "images/computer-graphics-04.webp",
    "alt": "電腦繪圖 04",
    "category": "電腦繪圖",
    "width": 848,
    "height": 1200
  }
];
