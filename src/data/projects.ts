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
    category: "Apartment",
    size: "2,200 sq. ft.",
    summary: "An apartment with a window seat, oak cabinets, and a six-seater dining table.",
    description:
      "The living room has sheer curtains and a window seat for reading. The dining table seats six, and the kitchen uses oak cabinets with a stone island.",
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
    category: "Villa",
    size: "3,850 sq. ft.",
    summary: "A villa with a central courtyard and a covered veranda.",
    description:
      "The courtyard brings daylight into the middle of the house. Teak slats screen the staircase without blocking the garden view. The terracotta flooring continues from the dining area out to the veranda.",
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
    category: "Workplace",
    size: "2,750 sq. ft.",
    summary: "A design office with shared worktables, sample racks, and a meeting room.",
    description:
      "The team has long worktables where they can spread out drawings and models. Finish samples are stored on open racks. A glass partition separates the meeting room, and there’s a sofa away from the desks.",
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
    category: "Apartment",
    size: "980 sq. ft.",
    summary: "A compact flat with shallow shelves and a bench by the front door.",
    description:
      "There’s a terrazzo bench by the front door for shoes and bags. Shallow shelves leave more room to move around the living room. The kitchen has yellow tiles and the living room has a deep blue sofa.",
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
    category: "Row house",
    size: "1,840 sq. ft.",
    summary: "A narrow row house with a skylight over the stairs and a small patio.",
    description:
      "A skylight over the wooden stairs brings daylight into the middle of the house. Brick is used in the living room and on the patio, and a built-in bench adds seating by the breakfast table.",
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
    category: "Penthouse",
    size: "3,100 sq. ft.",
    summary: "A penthouse with low living-room seating and a walnut bar.",
    description:
      "The sofas sit low so they don’t block the city view. The bar has a walnut finish, there’s a round window in the marble bathroom, and the dining table has its own overhead light.",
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
    category: "Community space",
    size: "2,460 sq. ft.",
    summary: "A community library with low bookshelves for children and separate study desks.",
    description:
      "Children can reach the books on low shelves and sit on the steps nearby. The main hall has shared seating, while acoustic screens give the study desks some separation from the busier areas.",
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
