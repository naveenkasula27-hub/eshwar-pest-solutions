import ServiceCard from "../components/ServiceCard";
import { useState } from "react";
import ServiceCategoryFilter from "../components/ServiceCategoryFilter";
import { servicesForCategory } from "../data/site";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import Icon from "../components/IconMap";
import { services, waLink } from "../data/site";

export default function Services() {
  const [category, setCategory] = useState("residential");
  const visibleServices = servicesForCategory(category);
  return (
    <div>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-paper bg-paper/15 px-3 py-1 rounded-full mb-5">
            Services
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-paper mb-4">
            Pest Control Services for Every Need
          </h1>
          <p className="text-paper/85 text-lg leading-relaxed">
            From a single-room cockroach problem to a full termite warranty programme —
            pick a service below for details and pricing.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <ServiceCategoryFilter value={category} onChange={setCategory} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
