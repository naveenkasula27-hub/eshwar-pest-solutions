import kitchen from "../assets/photos/inspection-kitchen.jpg";
import exterior from "../assets/photos/inspection-exterior.jpg";
import technician from "../assets/photos/technician-hero.jpg";
import antiTermitePiping from "../assets/photos/anti-termite-piping.jpg";
import credits from "./photoCredits.json";
const photos = import.meta.glob("../assets/photos/services/*.jpg", { eager: true, query: "?url", import: "default" });
const keys = {
  "termite-control": "termite",
  "cockroach-control": "cockroach",
  "rodent-control": "rodent",
  "bed-bug-control": "bedbug",
  "ant-control": "ant",
  "mosquito-control": "mosquito",
  "wood-borer-control": "woodborer",
};

export function serviceImage(service) {
  if (service.commercialGroup) {
    const src = service.commercialGroup === "food-hospitality" ? kitchen : exterior;
    return { src, alt: "" };
  }

  const key = keys[service.slug];
  const src = photos[`../assets/photos/services/${key}.jpg`];
  if (src) return { src, alt: `${service.name} — pest identification photograph`, credit: credits[key] };

  return {
    src: service.slug === "anti-termite-piping" ? antiTermitePiping : technician,
    alt: `Professional pest management: ${service.name}`,
  };
}
export { technician };
