/**
 * Photography registry.
 *
 * Free photographs from Unsplash (Unsplash License: free for commercial use,
 * no attribution required) — the same images selected in earlier Coalliancex drafts.
 * Each has a local fallback, shown until the photo loads and kept if it cannot be
 * reached: the six aerial stills in public/media/photos (generated in Google Flow
 * with Nano Banana Pro, 2K upscale, 2560x1440; they replaced the soft 1280x720
 * video frames in public/media/stills on 2026-12-04). To self-host later, download the photo into
 * public/media/photos/ and point `src` at the local file.
 */

export type Photo = {
  /** Remote source (no query string; Next.js requests the right size). Empty for a local-only photo. */
  src: string;
  /** Local fallback still, path without extension (webp). */
  fallback: string;
  /** Short description for alt text when the image is informative. */
  subject: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  foodProduce: {
    src: unsplash("photo-1490818387583-1baba5e638af"),
    fallback: "/media/photos/aerial-portland",
    subject: "Food products",
  },
  foodFields: {
    src: unsplash("photo-1500382017468-9049fed747ef"),
    fallback: "/media/photos/aerial-land",
    subject: "Agricultural fields",
  },
  medical: {
    src: unsplash("photo-1576091160399-112ba8d25d1d"),
    fallback: "/media/photos/aerial-air",
    subject: "Medical setting",
  },
  electronics: {
    src: unsplash("photo-1518770660439-4636190af475"),
    fallback: "/media/photos/aerial-portland",
    subject: "Electronic circuit board",
  },
  warehouse: {
    src: unsplash("photo-1553413077-190dd305871c"),
    fallback: "/media/photos/aerial-land",
    subject: "Warehouse and supply",
  },
  larp: {
    // Margrex's own armoury photograph (the user's medieval craft brand), shown locally:
    // the earlier Unsplash photo was a concert crowd, not historical goods.
    src: "",
    fallback: "/media/photos/larp-armoury",
    subject: "Armour, chainmail, helmets and shields in an armourer's workshop",
  },
  larpKnight: {
    // "Knight in armor by a campfire at night" by Evija Martina (Unsplash License), beside the
    // LARP categories; the armoury photograph stays the fallback.
    src: unsplash("photo-1773216344170-7fca0c1f83ea"),
    fallback: "/media/photos/larp-armoury",
    subject: "A knight in plate armour and chainmail beside a campfire at night",
  },
  containerShip: {
    src: unsplash("photo-1494412574643-ff11b0a5c1c3"),
    fallback: "/media/photos/aerial-sea",
    subject: "Container ship at sea",
  },
  sustainability: {
    src: unsplash("photo-1466611653911-95081537e5b7"),
    fallback: "/media/photos/aerial-connected",
    subject: "Renewable energy",
  },
  energy: {
    src: unsplash("photo-1473341304170-971dccb5ac1e"),
    fallback: "/media/photos/aerial-connected",
    subject: "Energy infrastructure",
  },
  property: {
    src: unsplash("photo-1486406146926-c627a92ad1ab"),
    fallback: "/media/photos/aerial-portland",
    subject: "Commercial architecture",
  },
} satisfies Record<string, Photo>;
