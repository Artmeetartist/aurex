import type { HeroBgId } from "@/lib/hero-bg";

/** The four footage chapters the Classic hero labels (Sea, Air, Land, Connected). */
export type Chapter = "sea" | "air" | "land" | "connected";
export type ChapterWindow = { mode: Chapter; from: number; to: number };

type Source = { src: string; type: string; media?: string };

export type VideoBackground = {
  kind: "video";
  /** Seconds; every film is a seamless loop. */
  loop: number;
  /**
   * Chapter windows on the loop. The last window is "sea" again: the loop point
   * falls inside it, so "sea" starts in the last window and carries on in the first.
   */
  windows: ChapterWindow[];
  poster: string;
  /** In order of preference: the browser plays the first it can. */
  sources: Source[];
  thumb: string;
};

export type PhotoBackground = {
  kind: "photo";
  /** 2560px wide, for landscape screens. */
  wide: string;
  /** 1080x1920 crop around the subject, for upright screens. */
  tall: string;
  /** Where the wide photo is anchored when a screen crops it. */
  position: string;
  /** Draw the animated Coalliancex mark over it (photos without the logo painted in). */
  mark: boolean;
  thumb: string;
};

export type HeroBackground = VideoBackground | PhotoBackground;

const PHONE = "(max-width: 767px)";
const AV1_PHONE = 'video/mp4; codecs="av01.0.05M.08"';
const HEVC_PHONE = 'video/mp4; codecs="hvc1.1.6.L93.90"';
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';
const HEVC = 'video/mp4; codecs="hvc1.1.6.L120.90"';

/** Phones get an upright cut. AV1 where the browser plays it, HEVC for Safari, H.264 for the rest. */
function films(name: string): Source[] {
  return [
    { src: `/media/hero/${name}-9x16.av1.mp4`, type: AV1_PHONE, media: PHONE },
    { src: `/media/hero/${name}-9x16.hevc.mp4`, type: HEVC_PHONE, media: PHONE },
    { src: `/media/hero/${name}-9x16.mp4`, type: "video/mp4", media: PHONE },
    { src: `/media/hero/${name}-16x9.av1.mp4`, type: AV1 },
    { src: `/media/hero/${name}-16x9.hevc.mp4`, type: HEVC },
    { src: `/media/hero/${name}-16x9.mp4`, type: "video/mp4" },
  ];
}

const photo = (name: string, position: string, mark: boolean): PhotoBackground => ({
  kind: "photo",
  wide: `/media/hero/photos/${name}-wide.webp`,
  tall: `/media/hero/photos/${name}-tall.webp`,
  position,
  mark,
  thumb: `/media/hero/photos/${name}-thumb.webp`,
});

/**
 * Every background. Films: tools/classic-hero-film (the 3D film), the site's
 * first film, tools/stock-reel (free Pixabay footage, see its clips.json).
 * Photos: free Pixabay photographs (Pixabay Content License), chosen without
 * third-party brands; the two ships carry the Coalliancex logo painted on
 * the hull.
 */
export const HERO_BACKGROUNDS: Record<HeroBgId, HeroBackground> = {
  film: {
    kind: "video",
    loop: 12,
    // 3 s chapters, each ending in a zoom through cloud (tools/classic-hero-film/film.js).
    windows: [
      { mode: "sea", from: 0, to: 2.55 },
      { mode: "air", from: 2.55, to: 5.55 },
      { mode: "land", from: 5.55, to: 8.55 },
      { mode: "connected", from: 8.55, to: 11.55 },
      { mode: "sea", from: 11.55, to: 12 },
    ],
    poster: "/media/hero/film-16x9.webp",
    sources: films("film"),
    thumb: "/media/hero/thumbs/film.webp",
  },
  original: {
    kind: "video",
    loop: 9,
    windows: [
      { mode: "sea", from: 0, to: 1.7 },
      { mode: "air", from: 1.7, to: 5.5 },
      { mode: "land", from: 5.5, to: 7.3 },
      { mode: "connected", from: 7.3, to: 8.5 },
      { mode: "sea", from: 8.5, to: 9 },
    ],
    poster: "/media/hero/poster.webp",
    sources: [
      { src: "/media/hero/hero-854.mp4", type: "video/mp4", media: PHONE },
      { src: "/media/hero/hero-1280.webm", type: "video/webm" },
      { src: "/media/hero/hero-1280.mp4", type: "video/mp4" },
    ],
    thumb: "/media/hero/thumbs/original.webp",
  },
  reel: {
    kind: "video",
    loop: 20,
    // Two clips per chapter; each chapter ends in the Coalliancex mark transition (tools/stock-reel/reel.js).
    windows: [
      { mode: "sea", from: 0, to: 4.55 },
      { mode: "air", from: 4.55, to: 9.55 },
      { mode: "land", from: 9.55, to: 14.55 },
      { mode: "connected", from: 14.55, to: 19.55 },
      { mode: "sea", from: 19.55, to: 20 },
    ],
    poster: "/media/hero/reel-16x9.webp",
    sources: films("reel"),
    thumb: "/media/hero/thumbs/reel.webp",
  },
  "ship-sea": photo("ship-sea", "62% 55%", false),
  "ship-deck": photo("ship-deck", "68% 55%", false),
  harbour: photo("harbour", "70% 50%", true),
  cranes: photo("cranes", "50% 50%", true),
};
