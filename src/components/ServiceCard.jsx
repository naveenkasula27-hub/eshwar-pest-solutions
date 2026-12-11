import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Icon from "./IconMap";
import TiltCard from "./TiltCard";
import { serviceImage } from "../data/serviceImages";
export default function ServiceCard({ service }) {
 const image=serviceImage(service);
 return <TiltCard className="h-full"><Link className="service-card group" to={`/services/${service.slug}`}>
   <div className="service-photo"><img src={image.src} alt={image.alt} loading="lazy" decoding="async"/><span className="service-icon"><Icon name={service.icon} size={23}/></span></div>
   <div className="service-body"><h3 className="font-display font-semibold">{service.name}</h3><p>{service.short}</p><div className="service-bottom"><span>{service.priceFrom == null ? "Request a quote" : `₹${service.priceFrom.toLocaleString('en-IN')} onwards`}</span><span className="flex gap-1 items-center">Details <ArrowUpRight size={18}/></span></div></div>
 </Link></TiltCard>;
}
