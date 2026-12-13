import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Building2, House, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import lizardPhoto from "../assets/photos/residential/lizard-control.webp";
import { serviceImage } from "../data/serviceImages";
import { business, waLink } from "../data/site";

const services = {
  termite: {
    label: "Termite", photo: serviceImage({ slug: "termite-control" }),
    plans: [
      { name: "Silver Care", prices: [3500, 4500, 5500, 6500, 7500], features: ["Site survey & targeted barrier treatment", "Drilling and injection where needed", "Floor and wall-joint protection", "1-year service warranty"] },
      { name: "Gold Shield", popular: true, prices: [6000, 8000, 10000, 12000, 15000], features: ["Everything in Silver Care", "Extended soil and perimeter treatment", "Wooden fixture protection", "2-year service warranty", "Scheduled six-month inspection"] },
      { name: "Diamond Elite", prices: [10000, 14000, 18000, 22000, 28000], features: ["Everything in Gold Shield", "Whole-property protection plan", "Low-odour treatment options", "5-year service warranty", "Priority support"] },
    ],
  },
  mosquito: {
    label: "Mosquito", photo: serviceImage({ slug: "mosquito-control" }),
    plans: [
      { name: "Silver Care", prices: [1500, 2000, 2500, 3000, 3500], features: ["Indoor fogging and spray treatment", "Drainage and breeding-source inspection", "Low-odour formulations", "3-month service warranty"] },
      { name: "Gold Shield", popular: true, prices: [3500, 4500, 5500, 6500, 7500], features: ["Everything in Silver Care", "Outdoor fogging for garden and parking", "Larvicide treatment for drains and tanks", "6-month service warranty", "Follow-up every three months"] },
      { name: "Diamond Elite", prices: [6000, 8000, 10000, 12000, 15000], features: ["Everything in Gold Shield", "Expanded source-control plan", "Annual seasonal treatment schedule", "1-year service warranty", "Priority support"] },
    ],
  },
  lizard: {
    label: "Lizard", photo: { src: lizardPhoto, alt: "House gecko on a wall beside a window", width: 640, height: 480 },
    plans: [
      { name: "Silver Care", prices: [1500, 2000, 2500, 3000, 3500], features: ["Targeted spray and gel treatment", "Window and door focus", "Kitchen and balcony coverage", "3-month service warranty"] },
      { name: "Gold Shield", popular: true, prices: [3000, 4000, 5000, 6000, 7000], features: ["Everything in Silver Care", "Whole-home and parking-area treatment", "Eco-conscious repellents", "6-month service warranty", "Follow-up inspection"] },
      { name: "Diamond Elite", prices: [6000, 8000, 10000, 12000, 14000], features: ["Everything in Gold Shield", "Proofing recommendations", "Extended coverage plan", "1-year service warranty", "Priority support"] },
    ],
  },
  rodent: {
    label: "Rat & Rodent", photo: serviceImage({ slug: "rodent-control" }),
    plans: [
      { name: "Silver Care", prices: [2000, 2500, 3000, 3500, 4000], features: ["Trapping and baiting", "Glue-pad and trap method", "Entry-point identification", "3-month service warranty"] },
      { name: "Gold Shield", popular: true, prices: [4000, 5000, 6000, 7000, 8000], features: ["Everything in Silver Care", "Home, balcony and parking coverage", "Food-storage and kitchen safety treatment", "6-month service warranty", "Follow-up every three months"] },
      { name: "Diamond Elite", prices: [7000, 9000, 11000, 13000, 15000], features: ["Everything in Gold Shield", "Rodent-proofing recommendations", "Humane options where suitable", "1-year service warranty", "Priority support"] },
    ],
  },
};

const format = (value) => `₹${value.toLocaleString("en-IN")}`;

function PlanCard({ plan }) {
  return (
    <article className={`plan-card ${plan.popular ? "plan-card-featured" : ""}`}>
      {plan.popular && <span className="plan-pill">Recommended</span>}
      <h3>{plan.name}</h3>
      <div className="plan-prices">
        {plan.prices.map((price, index) => <div key={price}><span>{index + 1} BHK</span><strong>{format(price)}</strong></div>)}
      </div>
      <ul>{plan.features.map((feature) => <li key={feature}><Check size={17} />{feature}</li>)}</ul>
      <Link to="/booking" className="plan-action">Choose this plan</Link>
    </article>
  );
}

export default function PestPlanExplorer({ compact = false }) {
  const [active, setActive] = useState("termite");
  const item = services[active];
  return (
    <section className={`plan-explorer ${compact ? "plan-explorer-compact" : ""}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="plan-intro">
          <span>Choose your protection</span>
          <h2>Clear plans for every property size.</h2>
          <p>Pick a pest issue to see three coverage levels. Prices are shown by property size; your final scope is confirmed after a free inspection.</p>
        </div>
        <div className="plan-tabs" role="tablist" aria-label="Pricing by pest type">
          {Object.entries(services).map(([key, service]) => <button key={key} role="tab" aria-selected={active === key} onClick={() => setActive(key)}>{service.label}</button>)}
        </div>
        <div className={active === "lizard" ? "plan-visual plan-visual-lizard" : "plan-visual"}>
          <img
            src={item.photo.src}
            srcSet={item.photo.srcSet}
            sizes={item.photo.srcSet ? "(max-width: 640px) calc(100vw - 4rem), 150px" : undefined}
            alt={item.photo.alt}
            width={item.photo.width}
            height={item.photo.height}
            loading="lazy"
            decoding="async"
          />
          <div><span>{item.label} control</span><strong>Designed for Hyderabad homes and workplaces.</strong></div>
        </div>
        <div className="plan-track" aria-label={`${item.label} price plans`}>
          {item.plans.map((plan) => <PlanCard key={`${active}-${plan.name}`} plan={plan} />)}
        </div>
        <p className="plan-hint"><ChevronLeft size={15} /><ChevronRight size={15} /> Swipe to compare plans on mobile</p>
        <div className="property-split">
          <article><House size={26} /><div><h3>Residential protection</h3><p>Apartments, villas and independent homes, with timing and treatment plans that work around your family.</p><Link to="/services">Explore residential services</Link></div></article>
          <article><Building2 size={26} /><div><h3>Commercial protection</h3><p>Recurring inspections, documentation and tailored treatments for offices, food spaces, warehouses and facilities.</p><Link to="/services">Explore commercial services</Link></div></article>
        </div>
        <div className="plan-contact"><a href={`tel:${business.phone}`}>Call {business.phoneDisplay}</a><a href={waLink("Hello, I'd like help choosing a pest control plan.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a></div>
      </div>
    </section>
  );
}
