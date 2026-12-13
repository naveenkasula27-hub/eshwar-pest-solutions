import kitchen from "../assets/photos/inspection-kitchen.jpg";
import exterior from "../assets/photos/inspection-exterior.jpg";

const photos = import.meta.glob("../assets/photos/showcase/*.webp", { eager: true, query: "?url", import: "default" });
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

export function serviceImage(service) {
  return serviceShowcaseImages[service.slug] ?? {
    src: service.commercialGroup === "food-hospitality" ? kitchen : exterior,
    alt: "",
  };
}
