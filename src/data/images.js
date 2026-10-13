/**
 * CENTRAL IMAGE REGISTRY
 * ----------------------------------------------------------------------------
 * Every image used on the site is defined here, and ONLY here.
 * All photos below are temporary Unsplash stock images (each URL verified to
 * load). They do NOT show the client's real work or real machines.
 *
 * To swap in a real photo, drop the file into /src/assets/images/<group>/
 * and replace the `src` with an import, e.g.:
 *   import heroMain from "../assets/images/hero/hero-main.jpg";
 *   hero: { main: { src: heroMain, alt: "..." } }
 *
 * TODO: replace with client's real images (applies to every `unsplash()` entry)
 */
import logoPng from "../assets/images/logo/hppl-logo.png";

/** Build a sized Unsplash URL. */
const unsplash = (id, w = 1200, q = 75) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

/** Build a responsive srcSet for an Unsplash photo. */
export const unsplashSrcSet = (src, widths = [480, 800, 1200, 1600]) => {
  if (typeof src !== "string" || !src.includes("images.unsplash.com")) return undefined;
  return widths.map((w) => `${src.replace(/w=\d+/, `w=${w}`)} ${w}w`).join(", ");
};

export const images = {
  logo: {
    // Real client logo (supplied by the client)
    main: { src: logoPng, alt: "HPPL Group of Companies logo" },
  },

  hero: {
    // TODO: replace with client's real image
    main: { src: unsplash("1595246140625-573b715d11dc", 1200), alt: "Plain kraft packaging boxes on a beige background" },
    // TODO: replace with client's real image
    box: { src: unsplash("1607166452427-7e4477079cb9", 800), alt: "Kraft cardboard box with lid" },
  },

  about: {
    // TODO: replace with client's real image
    facility: { src: unsplash("1589792923962-537704632910", 1200), alt: "Packaging production floor with stacked cartons" },
    // TODO: replace with client's real image
    warehouse: { src: unsplash("1616401784845-180882ba9ba8", 1000), alt: "Warehouse racks stocked with packed boxes" },
    // Chairman photo: placeholder avatar is rendered in the component until a real photo is provided
    chairman: null,
  },

  products: {
    // TODO: replace with client's real image
    confectionery: { src: unsplash("1582058091505-f87a2e55a40f", 900), alt: "Colourful gummy confectionery" },
    // TODO: replace with client's real image
    biscuits: { src: unsplash("1558961363-fa8fdf82db35", 900), alt: "Freshly baked biscuits in paper wrapping" },
    // TODO: replace with client's real image
    cookies: { src: unsplash("1499636136210-6f4ee915583e", 900), alt: "Chocolate chip cookies" },
    // TODO: replace with client's real image
    pharma: { src: unsplash("1584308666744-24d5c474f2ae", 900), alt: "Pharmaceutical tablets in blister packs" },
    // TODO: replace with client's real image
    cosmetics: { src: unsplash("1596462502278-27bfdc403348", 900), alt: "Cosmetic products and makeup brushes" },
    // TODO: replace with client's real image
    skincare: { src: unsplash("1608571423902-eed4a5ad8108", 900), alt: "Amber skincare bottle on a pedestal" },
    // TODO: replace with client's real image
    stationery: { src: unsplash("1513542789411-b6a5d4f31634", 900), alt: "Row of coloured pencils" },
    // TODO: replace with client's real image
    stationery2: { src: unsplash("1452860606245-08befc0ff44b", 900), alt: "Stationery supplies on a blue desk" },
    // TODO: replace with client's real image
    electrical: { src: unsplash("1532007271951-c487760934ae", 900), alt: "LED light bulb on a dark background" },
    // TODO: replace with client's real image
    spices: { src: unsplash("1596040033229-a9821ebd058d", 900), alt: "Assorted spices and herbs" },
    // TODO: replace with client's real image
    spices2: { src: unsplash("1532336414038-cf19250c5757", 900), alt: "Bowls of spices at a market" },
    // TODO: replace with client's real image
    displayBox: { src: unsplash("1549465220-1a8b9238cd48", 900), alt: "Pink gift box tied with a gold ribbon" },
    // TODO: replace with client's real image
    kraftBox: { src: unsplash("1607166452427-7e4477079cb9", 900), alt: "Kraft cardboard box" },
    // TODO: replace with client's real image
    shipper: { src: unsplash("1586528116311-ad8dd3c8310d", 900), alt: "Corrugated shipper boxes in a warehouse" },
  },

  machines: {
    // Generic industrial stock photos. NOT the client's actual machines.
    // TODO: replace with client's real image
    printing: { src: unsplash("1581091226825-a6a2a5aee158", 900), alt: "Industrial production machinery (stock photo)" },
    // TODO: replace with client's real image
    printing2: { src: unsplash("1537462715879-360eeb61a0ad", 900), alt: "Close-up of industrial machine mechanics (stock photo)" },
    // TODO: replace with client's real image
    dieCutting: { src: unsplash("1611117775350-ac3950990985", 900), alt: "Row of production machines in a workshop (stock photo)" },
    // TODO: replace with client's real image
    finishing: { src: unsplash("1589792923962-537704632910", 900), alt: "Packaging finishing area with cartons (stock photo)" },
    // TODO: replace with client's real image
    lamination: { src: unsplash("1616401784845-180882ba9ba8", 900), alt: "Production warehouse with stacked materials (stock photo)" },
    // TODO: replace with client's real image
    cutting: { src: unsplash("1581092160562-40aa08e78837", 900), alt: "Technician working on paper layouts (stock photo)" },
  },

  team: {
    // TODO: replace with client's real image
    design: { src: unsplash("1541462608143-67571c6738dd", 900), alt: "Graphic design workspace with layouts and laptop" },
    // TODO: replace with client's real image
    sales: { src: unsplash("1600880292203-757bb62b4baf", 900), alt: "Business team celebrating a successful meeting" },
    // TODO: replace with client's real image
    multilingual: { src: unsplash("1522071820081-009f0129c71c", 900), alt: "Team members collaborating on laptops" },
  },

  misc: {
    // TODO: replace with client's real image
    designer: { src: unsplash("1609921212029-bb5a28e60960", 1000), alt: "Designer reviewing artwork on a large monitor" },
    // TODO: replace with client's real image
    meeting: { src: unsplash("1581091877018-dac6a371d50f", 1000), alt: "Two professionals discussing a project at a whiteboard" },
    sustainability: { src: unsplash("1530587191325-3db32d826c18", 1000), alt: "Sustainable eco-friendly kraft packaging" },
  },
};
