import kitchen from "../assets/photos/inspection-kitchen.jpg";
import exterior from "../assets/photos/inspection-exterior.jpg";
import residentialFogging from "../assets/photos/services/residential-fogging.jpg";
import residentialSanitization from "../assets/photos/services/residential-sanitization.jpg";
import commercialFogging from "../assets/photos/services/commercial-fogging.jpg";
import commercialSanitization from "../assets/photos/services/commercial-sanitization.jpg";

const suppliedServicePhotos = {
  "residential-fogging": { src: residentialFogging, alt: "Pesticore technician providing fogging at a residence" },
  "residential-sanitization": { src: residentialSanitization, alt: "Pesticore residential sanitization service" },
  "commercial-fogging": { src: commercialFogging, alt: "Pesticore technician providing fogging at a commercial site" },
  "commercial-sanitization": { src: commercialSanitization, alt: "Pesticore commercial sanitization service" },
};

const photos = import.meta.glob("../assets/photos/showcase/*.webp", { eager: true, query: "?url", import: "default" });
const responsivePhotos = import.meta.glob(
  ["../assets/photos/commercial/*.webp", "../assets/photos/residential/*.webp"],
  { eager: true, query: "?url", import: "default" },
);
const commercialDescriptions = {
  "office-corporate-pest-management": "Pesticore technician inspecting the base of an office reception counter",
  "it-parks-technology-workplaces": "Pesticore technician inspecting a floor-level monitoring station in a technology office",
  "retail-shopping-spaces": "Pesticore technician checking a monitoring station beside retail shelving",
  "commercial-complexes": "Pesticore technician inspecting a shared atrium in a commercial complex",
  "restaurant-pest-management": "Pesticore technician inspecting the area beneath restaurant booth seating",
  "hotel-hospitality-protection": "Pesticore technician inspecting the side of a bed in a hotel guest room",
  "food-processing-storage": "Pesticore technician checking a monitoring station in a food processing area",
  "manufacturing-facilities": "Pesticore technician inspecting a monitor beside a column on a factory floor",
  "pharmaceutical-sites": "Pesticore technician recording an inspection in a pharmaceutical facility corridor",
  "warehouses-logistics": "Pesticore technician inspecting the base of warehouse storage racks",
  "healthcare-facilities": "Pesticore technician recording an inspection in a healthcare corridor",
  "educational-institutions": "Pesticore technician inspecting storage cabinets in a classroom",
  "public-facilities": "Pesticore technician taking inspection notes in a public building lobby",
};

const residentialDescriptions = {
  "termite-control": "Termite mud tubes and damaged wood at the base of a door frame",
  "cockroach-control": "Cockroaches beside a kitchen sink and cabinet",
  "rodent-control": "Rat beside a gnawed cardboard box",
  "bed-bug-control": "Bed bugs along the seam of a mattress",
  "ant-control": "Trail of ants crossing a kitchen countertop",
  "mosquito-control": "Mosquitoes around standing water in a shallow dish",
  "wood-borer-control": "Wood-borer exit holes and fine dust on a wooden cabinet",

};

const showcaseDescriptions = {
  "termite-control": "Pesticore technician treating the base of a wooden door",
  "cockroach-control": "Pesticore technician applying gel inside a kitchen cabinet",
  "rodent-control": "Pesticore technician inspecting a rodent station outside a home",
  "bed-bug-control": "Pesticore technician steam-treating a mattress seam",
  "ant-control": "Pesticore technician applying treatment beside a sliding door",
  "mosquito-control": "Pesticore technician treating a planted terrace for mosquitoes",
  "wood-borer-control": "Pesticore technician inspecting and treating a wooden cabinet",

};

const residentialServicePhotos = {
  "anti-termite-piping": "Pesticore technician connecting blue anti-termite pipes in a building under construction",
  "general-pest-control": "Two Pesticore technicians inspecting and treating a home kitchen",
  "lizard-control": "Pesticore technician treating a wall near two lizards and a window",
};

const originalShowcaseImages = Object.fromEntries(
  Object.entries(showcaseDescriptions).map(([slug, alt]) => [slug, {
    src: photos["../assets/photos/showcase/" + slug + ".webp"],
    alt,
    width: 1920,
    height: 1080,
    showcase: true,
  }]),
);

export const serviceShowcaseImages = {
  ...originalShowcaseImages,
  ...Object.fromEntries(Object.keys(residentialServicePhotos).map((slug) => [slug, serviceImage({ slug })])),
};

export function serviceImage(service, context = "card") {
  const supplied = suppliedServicePhotos[service.slug];
  if (supplied) {
    return { ...supplied, width: 1600, height: 900, showcase: false };
  }
  const category = service.commercialGroup ? "commercial" : "residential";
  const prefix = "../assets/photos/" + category + "/" + service.slug;
  const mobile = responsivePhotos[prefix + "-800.webp"];
  const card = responsivePhotos[prefix + "-1200.webp"];
  const large = responsivePhotos[prefix + "-1920.webp"];
  const banner = large ?? responsivePhotos[prefix + "-1600.webp"];
  const bannerWidth = large ? 1920 : 1600;

  if (mobile && card && banner) {
    const detail = context === "detail";
    const candidates = mobile + " 800w, " + card + " 1200w";
    const alt = service.commercialGroup
      ? commercialDescriptions[service.slug]
      : residentialServicePhotos[service.slug] ?? residentialDescriptions[service.slug];
    return {
      src: detail ? banner : card,
      srcSet: detail ? candidates + ", " + banner + " " + bannerWidth + "w" : candidates,
      sizes: detail
        ? "(min-width: 64rem) 40rem, (min-width: 48rem) 60vw, calc(100vw - 2.5rem)"
        : "(min-width: 80rem) 24rem, (min-width: 1001px) 32vw, (min-width: 761px) 48vw, 85vw",
      width: detail ? bannerWidth : 1200,
      height: detail ? bannerWidth * 9 / 16 : 675,
      alt,
      showcase: true,
    };
  }

  return originalShowcaseImages[service.slug] ?? {
    src: service.commercialGroup === "food-hospitality" ? kitchen : exterior,
    alt: "",
  };
}
