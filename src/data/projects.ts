export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  size: string;
  summary: string;
  description: string;
  images: ProjectImage[];
};

// The portfolio's generated WebP files all share this native 4:3 size.
function gallery(folder: string, views: [file: string, alt: string][]): ProjectImage[] {
  return views.map(([file, alt]) => ({
    src: `/${folder}/${file}.webp`,
    alt,
    width: 1152,
    height: 864,
  }));
}

export const projects: Project[] = [
  {
    slug: "a-restrained-retreat",
    name: "Stillwood Apartment",
    category: "Apartment concept",
    size: "2,200 sq. ft.",
    summary: "Honey-toned oak, soft daylight, and a built-in reading nook.",
    description:
      "Sheer curtains soften the daylight in the living room, and a built-in window seat makes room for reading. Honey-toned oak and pale travertine carry through the kitchen and dining area, with muted olive accents tying the rooms together.",
    images: gallery("a-restrained-retreat", [
      ["living-room", "Oak sofa and travertine coffee table beside a window with sheer curtains"],
      ["dining-area", "Six-seat oak dining table under a brass pendant light"],
      ["kitchen", "Kitchen with handleless oak cabinets and a travertine island"],
      ["primary-bedroom", "Oak platform bed with flax linen and an olive cushion"],
      ["reading-nook", "Built-in oak window seat with an olive pillow and a book on the side table"],
      ["bathroom", "Travertine bathroom with a floating oak vanity and stone basin"],
    ]),
  },
  {
    slug: "courtyard-house",
    name: "Courtyard House",
    category: "Villa concept",
    size: "3,850 sq. ft.",
    summary: "A tropical villa organized around a planted courtyard and a shaded veranda.",
    description:
      "A planted courtyard brings light to the center of the house. Teak fins screen the stair without cutting off the garden view, while terracotta flooring carries the dining room out to a shaded veranda.",
    images: gallery("courtyard-house", [
      ["courtyard-lounge", "Double-height plaster lounge with teak louvres opening onto a planted courtyard"],
      ["screened-stair", "Reddish floating stone steps behind a screen of vertical teak fins"],
      ["garden-dining", "Teak dining table on terracotta tiles at the edge of a lawn"],
      ["veranda", "Covered timber veranda overlooking steps and courtyard planting"],
    ]),
  },
  {
    slug: "monsoon-workshop",
    name: "Monsoon Workshop",
    category: "Workplace concept",
    size: "2,750 sq. ft.",
    summary: "A creative workplace with cobalt workbenches and a walk-up materials library.",
    description:
      "An open row of workbenches gives a small design team space to spread out drawings and models. Samples are kept within reach, the glazed meeting room stays visible from the studio floor, and a mustard-colored lounge offers a place to pause away from the desks.",
    images: gallery("monsoon-workshop", [
      ["studio-floor", "Open concrete studio with cobalt columns, workbenches, and yellow chairs"],
      ["material-library", "Blue metal sample racks holding colorful finish boards above drawers"],
      ["meeting-room", "Cobalt-framed glass meeting room with an oval table and mustard chairs"],
      ["breakout-lounge", "Mustard modular seating next to blue industrial shelving"],
    ]),
  },
  {
    slug: "indigo-flat",
    name: "Indigo Flat",
    category: "Apartment concept",
    size: "980 sq. ft.",
    summary: "Indigo and saffron bring color to a compact city flat.",
    description:
      "A terrazzo bench gives the entry a place for shoes and bags, while shallow ash shelves leave more floor space in the living room. Saffron tiles brighten the narrow galley kitchen, and indigo shifts from a bold sofa in the lounge to patterned textiles in the bedroom.",
    images: gallery("indigo-flat", [
      ["lounge", "Indigo modular sofa with saffron cushions and angular pale-ash shelving"],
      ["galley-kitchen", "Narrow kitchen with terrazzo counters, saffron tiles, and ash cabinets"],
      ["bedroom", "Blue headboard and patterned indigo-and-saffron bedding beside an ash nightstand"],
      ["entry", "Color-blocked entry with a terrazzo bench and chrome coat rail"],
    ]),
  },
  {
    slug: "brick-and-bloom",
    name: "Brick & Bloom",
    category: "Row house concept",
    size: "1,840 sq. ft.",
    summary: "An urban row house with a skylit stair and a pocket garden.",
    description:
      "An open timber stair draws daylight down from a skylight into the middle of a narrow house. Brick continues from the living room to the patio, and a built-in breakfast bench makes use of the sunny corner by the window.",
    images: gallery("brick-and-bloom", [
      ["brick-living-room", "Exposed-brick living room with a deep green sofa and leafy plants"],
      ["skylit-stairway", "Open timber stair with a dark railing rising toward a skylight"],
      ["patio", "Brick patio with potted foliage and woven seating viewed from indoors"],
      ["breakfast-corner", "Built-in timber bench beside green herringbone tile and a window"],
    ]),
  },
  {
    slug: "afterglow-penthouse",
    name: "Afterglow Penthouse",
    category: "Penthouse concept",
    size: "3,100 sq. ft.",
    summary: "An evening-focused interior with dark walnut, brushed brass, and burgundy leather.",
    description:
      "The salon faces the skyline at dusk, with low seating that leaves the view open. Fluted walnut gives the bar texture, a round window brings evening light into the marble bath, and a single warm fixture draws attention to the dining table.",
    images: gallery("afterglow-penthouse", [
      ["evening-salon", "Art Deco salon with burgundy seating and a city skyline at dusk"],
      ["cocktail-bar", "Fluted walnut cocktail bar with brass, black marble, and smoked mirrors"],
      ["marble-bath", "Contrasting marble bathroom with brass fittings and a round window"],
      ["night-dining", "Candlelit dining room with a dark walnut table and burgundy chairs"],
    ]),
  },
  {
    slug: "canopy-library",
    name: "Canopy Library",
    category: "Community space concept",
    size: "2,460 sq. ft.",
    summary: "A neighborhood library with child-height reading tiers and quiet study booths.",
    description:
      "The reading hall gives families, solo readers, and students their own places to settle. Birch shelves keep sightlines open, stepped cork seating makes books easy to reach for children, and acoustic dividers separate the study booths from the main hall.",
    images: gallery("canopy-library", [
      ["reading-hall", "Double-height birch reading hall with several seating areas in daylight"],
      ["tiered-nook", "Low tiers of cork seating next to shelves of colorful children's books"],
      ["study-booths", "Row of birch study desks divided by sage acoustic screens"],
      ["window-gallery", "Window bench and rounded birch shelves overlooking leafy trees"],
    ]),
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
