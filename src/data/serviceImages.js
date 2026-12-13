import kitchen from "../assets/photos/inspection-kitchen.jpg";
import exterior from "../assets/photos/inspection-exterior.jpg";

const photos = import.meta.glob("../assets/photos/showcase/*.webp", { eager: true, query: "?url", import: "default" });
const commercialPhotos = import.meta.glob("../assets/photos/commercial/*.webp", { eager: true, query: "?url", import: "default" });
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

const descriptions = {
  "termite-control": "Pesticore technician treating the base of a wooden door",
  "cockroach-control": "Pesticore technician applying gel inside a kitchen cabinet",
  "rodent-control": "Pesticore technician inspecting a rodent station outside a home",
  "bed-bug-control": "Pesticore technician steam-treating a mattress seam",
  "ant-control": "Pesticore technician applying treatment beside a sliding door",
  "mosquito-control": "Pesticore technician treating a planted terrace for mosquitoes",
  "wood-borer-control": "Pesticore technician inspecting and treating a wooden cabinet",
  "anti-termite-piping": "Pesticore technician installing blue anti-termite pipes on a construction site",
  "general-pest-control": "Pesticore technician reviewing a maintenance checklist with homeowners",
};

export const serviceShowcaseImages = Object.fromEntries(
  Object.entries(descriptions).map(([slug, alt]) => [slug, {
    src: photos["../assets/photos/showcase/" + slug + ".webp"],
    alt,
    width: 1920,
    height: 1080,
    showcase: true,
  }]),
);

export function serviceImage(service, context = "card") {
  if (service.commercialGroup) {
    const prefix = "../assets/photos/commercial/" + service.slug;
    const mobile = commercialPhotos[prefix + "-800.webp"];
    const card = commercialPhotos[prefix + "-1200.webp"];
    const banner = commercialPhotos[prefix + "-1920.webp"];

    if (mobile && card && banner) {
      const detail = context === "detail";
      const candidates = mobile + " 800w, " + card + " 1200w";
      return {
        src: detail ? banner : card,
        srcSet: detail ? candidates + ", " + banner + " 1920w" : candidates,
        sizes: detail
          ? "(min-width: 64rem) 40rem, (min-width: 48rem) 60vw, calc(100vw - 2.5rem)"
          : "(min-width: 80rem) 24rem, (min-width: 1001px) 32vw, (min-width: 761px) 48vw, 85vw",
        width: detail ? 1920 : 1200,
        height: detail ? 1080 : 675,
        alt: commercialDescriptions[service.slug],
        showcase: true,
      };
    }
  }

  return serviceShowcaseImages[service.slug] ?? {
    src: service.commercialGroup === "food-hospitality" ? kitchen : exterior,
    alt: "",
  };
}
