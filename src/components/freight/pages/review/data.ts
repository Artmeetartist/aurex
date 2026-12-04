/**
 * The logo options on the design review page (src/app/[locale]/review), as
 * presented to the client on the logo canvas and in the review deck. Images:
 * public/media/review/logo-<letter>.webp (the logo on white) and
 * logo-<letter>-board.webp (every version: white, dark, icons, four themes).
 * English only: the page is a private working page for the client.
 */
export type LogoOption = {
  id: string;
  name: string;
  kind: string;
  line: string;
  idea: string;
  strengths: string[];
  mind: string;
};

export const LOGO_OPTIONS: LogoOption[] = [
  {
    id: "a",
    name: "Quadrant",
    kind: "Symbol and wordmark",
    line: "A square cut into four by an X",
    idea: "A square cut into four parts by an X-shaped channel, with one part in the accent colour. Four parts held together by the X: the alliance, and the X of Coalliancex.",
    strengths: ["Solid and clear at every size, including the browser tab", "Feels established, which suits the holding and investment side of the group"],
    mind: "The most corporate of the seven and the least tied to freight",
  },
  {
    id: "b",
    name: "Container C",
    kind: "Lettermark and wordmark",
    line: "A C stacked from containers",
    idea: "A C stacked from five shipping containers. The accent container is lifted, as if a crane is setting it into place.",
    strengths: ["The most memorable of the seven, tied directly to the freight story on the website", "The wordmark is set like the markings on a container"],
    mind: "Leans hardest on freight, less on trading and investment",
  },
  {
    id: "c",
    name: "Rising X",
    kind: "Wordmark and monogram",
    line: "The name, with a rising X",
    idea: "Led by the name. COALLIANCEX ends in a custom X whose accent arm rises above the letters, like a route heading up and out.",
    strengths: ["Understated and confident, close to how large trading houses present themselves", "The X on its own becomes the app and browser icon"],
    mind: "The story rests on the name; the symbol alone is a simple X",
  },
  {
    id: "d",
    name: "House Flag",
    kind: "Symbol and wordmark",
    line: "A two-colour house flag",
    idea: "Every shipping line flies its own house flag. This one has two colours, one for each partner, with an X cut through both.",
    strengths: ["Rooted in maritime tradition and reads at once as a flag", "The two colours carry the alliance story"],
    mind: "A flag points strongly to shipping, less to trading and investment",
  },
  {
    id: "e",
    name: "Check Digit",
    kind: "Stencil wordmark",
    line: "Container stencil, X in the check-digit box",
    idea: "Lettering in the stencil style painted on shipping containers. Every container number ends with a check digit printed in a box; here the X sits in that box.",
    strengths: ["A detail people in logistics recognise at once", "Strong, industrial and easy to read"],
    mind: "On screens, a boxed X can look like a close button",
  },
  {
    id: "f",
    name: "Links",
    kind: "Symbol and lowercase wordmark",
    line: "Two interlocked links",
    idea: "Two interlocked links, one in each colour, each passing over the other once: two partners in one chain.",
    strengths: ["Friendly and easy to understand", "The lowercase name gives the group a warmer voice"],
    mind: "Linked rings are a common symbol, so this is the least distinctive option",
  },
  {
    id: "g",
    name: "Waterline",
    kind: "Symbol and wide wordmark",
    line: "An X on the waterline",
    idea: "Half an X stands on the waterline, and its reflection breaks into the sea in the accent colour. The two halves mirror each other, like equal partners.",
    strengths: ["Ties to the sea and trade imagery on the website", "At small sizes it still reads as a clean X"],
    mind: "The broken reflection only shows at medium and large sizes",
  },
];

/** The logo the site uses today, offered as a choice too. */
export const CURRENT_LOGO = { id: "current", name: "Current logo", line: "Keep today's woven X" };

export const logoLabel = (id: string | undefined) => {
  if (!id) return undefined;
  if (id === CURRENT_LOGO.id) return CURRENT_LOGO.name;
  const o = LOGO_OPTIONS.find((l) => l.id === id);
  return o ? `${o.id.toUpperCase()} · ${o.name}` : undefined;
};
