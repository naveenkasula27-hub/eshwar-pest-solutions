import kitchen from "../assets/photos/inspection-kitchen.jpg";
import exterior from "../assets/photos/inspection-exterior.jpg";
import technician from "../assets/photos/technician-hero.jpg";
import antiTermitePiping from "../assets/photos/anti-termite-piping.jpg";
import credits from "./photoCredits.json";
const photos = import.meta.glob("../assets/photos/services/*.jpg", { eager: true, query: "?url", import: "default" });
const keys = {"termite-control":"termite","cockroach-control":"cockroach","rodent-control":"rodent","bed-bug-control":"bedbug","ant-control":"ant","mosquito-control":"mosquito","fly-control":"fly","wood-borer-control":"woodborer","industrial-bird-control":"bird","warehouse-rodent-exclusion":"rodent","server-room-rodent-management":"rodent","washroom-hygiene-drain-flies":"fly"};
export function serviceImage(service) {
 const key=keys[service.slug]; const credit=credits[key];const src=photos[`../assets/photos/services/${key}.jpg`];
 if(src) return {src,alt:`${service.name} — pest identification photograph`,credit};
 return {src:service.slug==='anti-termite-piping'?antiTermitePiping:service.slug==='food-premises-pest-management'?kitchen:technician,alt:`Professional pest management: ${service.name}`};
}
export { technician };
