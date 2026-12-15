import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { Building2, CheckCircle2, House, ArrowRight } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import ServiceCategoryFilter from "../components/ServiceCategoryFilter";
import { commercialServiceGroups } from "../data/commercialServices";
import { servicesForCategory } from "../data/site";
import homeInspection from "../assets/photos/inspection-kitchen.jpg";
import commercialInspection from "../assets/photos/inspection-exterior.jpg";
import usePageMeta from "../hooks/usePageMeta";

const categoryDetails = {
  residential: {
    icon: House,
    image: homeInspection,
    eyebrow: "For your home",
    title: "Residential pest control",
    description: "Treatment plans for apartments, villas, gated communities and independent homes. We identify the source, explain the treatment and work around your household routine.",
    points: ["Child- and pet-conscious treatment guidance", "Treatment for kitchens, bedrooms, balconies and utility areas", "Termite, cockroach, mosquito, bed bug, rodent and general pest solutions"],
    coverage: ["Apartments", "Villas", "Independent homes", "Gated communities"],
  },
  commercial: {
    icon: Building2,
    image: commercialInspection,
    eyebrow: "For your business",
    title: "Commercial pest control",
    description: "Scheduled pest management for businesses that need reliable service, site-specific records and minimal interruption to operations.",
    points: ["Inspection, monitoring and treatment schedules", "Service records and practical hygiene recommendations", "Treatment planning for sensitive, high-traffic and food-handling spaces"],
    coverage: ["Offices & IT parks", "Restaurants & hotels", "Warehouses & logistics", "Healthcare, schools & factories"],
  },
};

export default function Services() {
  const location = useLocation();
  const [category, setCategory] = useState(location.hash === "#commercial" ? "commercial" : "residential");
  useEffect(() => {
    setCategory(location.hash === "#commercial" ? "commercial" : "residential");
  }, [location.hash]);
  const detail = categoryDetails[category];
  const Icon = detail.icon;
  usePageMeta({
    title: "Pest Control Services",
    description: "Browse Pesticore's residential and commercial pest control services — termite, cockroach, rodent, bed bug, mosquito control and more across Hyderabad and Telangana.",
    path: "/services",
  });
  const catalogueGroups = category === "commercial"
    ? [
      {
        id: "site-fogging-sanitization",
        title: "Fogging & sanitization",
        items: servicesForCategory("commercial").filter((service) => service.slug === "commercial-fogging" || service.slug === "commercial-sanitization"),
      },
      ...commercialServiceGroups,
    ]
    : [{ id: "residential", items: servicesForCategory("residential") }];

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-paper bg-paper/15 px-3 py-1 rounded-full mb-5">Pesticore services</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-paper mb-4">Protection for homes and businesses.</h1>
          <p className="text-paper/85 text-lg leading-relaxed">Choose your property type to see the services, treatment focus and coverage that fit your space.</p>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-5">
            {Object.entries(categoryDetails).map(([key, item]) => {
              const CardIcon = item.icon;
              const selected = category === key;
              return <button key={key} type="button" onClick={() => setCategory(key)} aria-pressed={selected} className={`group text-left rounded-3xl overflow-hidden border transition-all focus-visible:outline-4 focus-visible:outline-brand ${selected ? "border-brand bg-brand-dark shadow-xl shadow-brand/20" : "border-ink/10 bg-paper hover:border-brand/45 hover:shadow-lg"}`}>
                <div className="grid sm:grid-cols-[.9fr_1.1fr] h-full">
                  <img src={item.image} alt="" className="h-48 sm:h-full min-h-48 w-full object-cover" loading="lazy" decoding="async" />
                  <div className={`p-7 ${selected ? "text-paper" : "text-ink"}`}>
                    <CardIcon size={24} className={selected ? "text-warm" : "text-brand"} />
                    <p className={`mt-5 text-xs font-bold uppercase tracking-widest ${selected ? "text-paper/60" : "text-ink/45"}`}>{item.eyebrow}</p>
                    <h2 className="mt-2 font-display text-xl font-bold">{item.title}</h2>
                    <span className={`mt-5 inline-flex items-center gap-2 text-sm font-bold ${selected ? "text-warm" : "text-brand"}`}>View services <ArrowRight size={16} /></span>
                  </div>
                </div>
              </button>;
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" id={category}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <ServiceCategoryFilter value={category} onChange={setCategory} />
          <motion.div key={category} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-[1.05fr_.95fr] gap-10 mb-14 items-center">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-brand/10 text-brand grid place-items-center mb-5"><Icon size={24} /></div>
              <p className="text-xs font-bold tracking-widest uppercase text-brand mb-3">{detail.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-5">{detail.title}</h2>
              <p className="text-ink/65 leading-relaxed text-lg mb-6">{detail.description}</p>
              <ul className="space-y-3">
                {detail.points.map((point) => <li key={point} className="flex gap-3 text-ink/75"><CheckCircle2 size={19} className="shrink-0 mt-0.5 text-brand" />{point}</li>)}
              </ul>
            </div>
            <div className="relative"><img src={detail.image} alt={`${detail.title} inspection by Pesticore`} loading="lazy" decoding="async" className="w-full h-[330px] object-cover rounded-3xl shadow-xl" /><div className="absolute -bottom-5 -left-3 md:-left-5 max-w-xs rounded-2xl bg-warm text-ink p-5 shadow-lg"><p className="text-xs font-bold uppercase tracking-widest text-ink/55 mb-2">Coverage</p><p className="font-semibold leading-relaxed">{detail.coverage.join(" · ")}</p></div></div>
          </motion.div>

          <div className="flex items-end justify-between gap-6 mb-8">
            <div><p className="text-xs font-bold uppercase tracking-widest text-brand mb-2">Service catalogue</p><h2 className="text-2xl md:text-3xl font-display font-bold text-ink">Explore {category === "residential" ? "home" : "business"} services</h2></div>
            <p className="hidden md:block text-sm text-ink/55 max-w-xs text-right">Select any service for treatment details, starting prices or a custom quote.</p>
          </div>
          <div className="space-y-12">
            {catalogueGroups.map(({ id, title, items }) => (
              <div key={id}>
                {title && <h3 className="mb-5 text-lg font-display font-bold text-ink">{title}</h3>}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((service) => <ServiceCard key={service.slug} service={service} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
