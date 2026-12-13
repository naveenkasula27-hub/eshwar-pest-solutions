import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Icon from "./IconMap";
import TiltCard from "./TiltCard";
import { serviceImage } from "../data/serviceImages";
export default function ServiceCard({ service }) {
  const image = serviceImage(service);
  return (
    <TiltCard className="h-full">
      <Link className="service-card group" to={`/services/${service.slug}`}>
        <div className="service-card-heading">
          <span className="service-icon" aria-hidden="true"><Icon name={service.icon} size={21} /></span>
          <h3 className="font-display font-semibold">{service.name}</h3>
        </div>
        <div className={image.showcase ? "service-photo service-photo--showcase" : "service-photo"}>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.sizes}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="service-body">
          <p>{service.short}</p>
          <div className="service-bottom">
            <span>{service.priceFrom == null ? "Request a quote" : `₹${service.priceFrom.toLocaleString("en-IN")} onwards`}</span>
            <span className="flex gap-1 items-center">Details <ArrowUpRight size={18} aria-hidden="true" /></span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
