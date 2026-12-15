import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, ArrowRight } from "lucide-react";
import BrandLockup from "./BrandLockup";
import { commercialServiceGroups } from "../data/commercialServices";
import { deepCleaningCategories } from "../data/deepCleaning";
import { business, servicesForCategory } from "../data/site";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/sectors", label: "Sectors" },
  { to: "/contact", label: "Contact" },
];

const residentialServices = servicesForCategory("residential");
const commercialExtras = servicesForCategory("commercial").filter((service) => service.slug === "commercial-fogging" || service.slug === "commercial-sanitization");

function ServiceLink({ children, to, onClick }) {
  return <Link to={to} onClick={onClick} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-ink/70 hover:bg-brand/10 hover:text-brand transition-colors"><ArrowRight size={14} className="shrink-0" />{children}</Link>;
}

function CommercialMenu({ onNavigate }) {
  return <div className="grid md:grid-cols-2 gap-x-6 gap-y-5">
    <div>
      <p className="mb-1 px-2 text-[11px] font-bold uppercase tracking-widest text-slate">Fogging & sanitization</p>
      {commercialExtras.map((service) => <ServiceLink key={service.slug} to={`/services/${service.slug}`} onClick={onNavigate}>{service.name}</ServiceLink>)}
    </div>
    {commercialServiceGroups.map((group) => <div key={group.id}>
      <p className="mb-1 px-2 text-[11px] font-bold uppercase tracking-widest text-slate">{group.title}</p>
      {group.items.map((service) => (
        <ServiceLink key={service.slug} to={`/services/${service.slug}`} onClick={onNavigate}>
          {service.name}
        </ServiceLink>
      ))}
    </div>)}
  </div>;
}

function DeepCleaningMenu({ onNavigate }) {
  return (
    <div className="space-y-2">
      {deepCleaningCategories.map((category) => (
        <details key={category.id} className="group rounded-xl border border-ink/10 px-3 py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-semibold text-ink">
            {category.title}
            <ChevronDown size={16} className="shrink-0 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-3 pb-2">
            {category.groups.map((group) => (
              <div key={group.id}>
                {group.title && <p className="mb-1 px-2 text-[11px] font-bold uppercase tracking-widest text-slate">{group.title}</p>}
                {group.items.map((service) => (
                  <ServiceLink key={service.slug} to={"/deep-cleaning#" + service.slug} onClick={onNavigate}>
                    {service.name}
                  </ServiceLink>
                ))}
              </div>
            ))}
            <Link
              to={"/deep-cleaning#" + category.id}
              onClick={onNavigate}
              className="block rounded-lg bg-brand-dark px-3 py-2 text-center text-sm font-semibold text-paper"
            >
              View all {category.label.toLowerCase()} cleaning services
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState(null);
  const [mobileMenu, setMobileMenu] = useState("residential");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => { setOpen(false); setDesktopMenu(null); };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-paper/95 backdrop-blur shadow-md" : "bg-paper/70 backdrop-blur-sm"}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="min-w-0 max-w-64" onClick={closeMenus}>
            <BrandLockup />
          </Link>

          <nav className="hidden lg:flex items-center gap-3 xl:gap-5" aria-label="Main navigation">
            {navLinks.slice(0, 2).map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm font-medium py-2 ${isActive ? "text-brand" : "text-ink/70 hover:text-brand"}`}>{link.label}</NavLink>)}
            {[
              ["residential", "Residential"],
              ["commercial", "Commercial"],
            ].map(([key, label]) => <div key={key} className="relative">
              <button type="button" onClick={() => setDesktopMenu(desktopMenu === key ? null : key)} aria-expanded={desktopMenu === key} className={`inline-flex items-center gap-1 py-2 text-sm font-medium ${desktopMenu === key ? "text-brand" : "text-ink/70 hover:text-brand"}`}>{label}<ChevronDown size={15} className={desktopMenu === key ? "rotate-180" : ""} /></button>
              {desktopMenu === key && <div className={`absolute top-full z-50 mt-3 rounded-2xl border border-ink/10 bg-paper p-5 shadow-2xl ${key === "commercial" ? "w-[620px] -left-56" : "w-[330px] -left-20"}`}>
                <div className="mb-4 border-b border-ink/10 pb-3"><p className="font-display text-base font-bold text-ink">{label} pest control</p><p className="mt-1 text-xs leading-relaxed text-ink/55">{key === "residential" ? "Targeted protection for apartments, villas and independent homes." : "Scheduled, site-specific protection for workplaces and facilities."}</p></div>
                {key === "residential" ? <div className="grid grid-cols-2 gap-x-3">{residentialServices.map((service) => <ServiceLink key={service.slug} to={`/services/${service.slug}`} onClick={closeMenus}>{service.name}</ServiceLink>)}</div> : <CommercialMenu onNavigate={closeMenus} />}
                <Link to={`/services#${key}`} onClick={closeMenus} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-paper py-3">Explore {label.toLowerCase()} services <ArrowRight size={15} /></Link>
              </div>}
            </div>)}
            <div className="relative">
              <button
                type="button"
                onClick={() => setDesktopMenu(desktopMenu === "deep-cleaning" ? null : "deep-cleaning")}
                aria-expanded={desktopMenu === "deep-cleaning"}
                className="inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-medium text-ink/70 hover:text-brand aria-expanded:text-brand"
              >
                Deep Cleaning <ChevronDown size={15} className={desktopMenu === "deep-cleaning" ? "rotate-180" : ""} aria-hidden="true" />
              </button>
              {desktopMenu === "deep-cleaning" && (
                <div className="absolute top-full left-1/2 z-50 mt-3 max-h-[calc(100dvh-7rem)] w-[28rem] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-paper p-4 shadow-2xl">
                  <DeepCleaningMenu onNavigate={closeMenus} />
                </div>
              )}
            </div>
            {navLinks.slice(2).map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => `text-sm font-medium py-2 ${isActive ? "text-brand" : "text-ink/70 hover:text-brand"}`}>{link.label}</NavLink>)}
          </nav>

          <div className="hidden lg:flex items-center gap-3"><a href={`tel:${business.phone}`} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-ink/80 hover:text-brand" aria-label="Call Pesticore"><Phone size={16} aria-hidden="true" /><span className="hidden xl:inline">{business.phoneDisplay}</span></a><Link to="/booking" className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-dark text-paper text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-lg shadow-accent/30 hover:scale-105">Book Now</Link></div>
          <button className="lg:hidden p-2 text-ink" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>

      {open && <div className="lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto bg-paper border-t border-ink/10 px-5 pb-6 pt-3">
        <nav className="flex flex-col gap-1">
          {navLinks.slice(0, 2).map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenus} className={({ isActive }) => `py-3 text-base font-medium border-b border-ink/5 ${isActive ? "text-brand" : "text-ink/80"}`}>{link.label}</NavLink>)}
          {["residential", "commercial"].map((key) => <div key={key} className="border-b border-ink/5 py-2">
            <button type="button" className="flex w-full items-center justify-between py-2 text-left text-base font-bold text-ink" onClick={() => setMobileMenu(mobileMenu === key ? null : key)} aria-expanded={mobileMenu === key}>{key === "residential" ? "Residential pest control" : "Commercial pest control"}<ChevronDown size={19} className={mobileMenu === key ? "rotate-180" : ""} /></button>
            {mobileMenu === key && <div className="pb-2 pt-1">
              {key === "residential" ? residentialServices.map((service) => <ServiceLink key={service.slug} to={`/services/${service.slug}`} onClick={closeMenus}>{service.name}</ServiceLink>) : <CommercialMenu onNavigate={closeMenus} />}
              <Link to={`/services#${key}`} onClick={closeMenus} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-brand text-paper font-bold py-3">View all {key} services <ArrowRight size={16} /></Link>
            </div>}
          </div>)}
          <div className="border-b border-ink/5 py-2">
            <button
              type="button"
              className="flex w-full items-center justify-between py-2 text-left text-base font-bold text-ink"
              onClick={() => setMobileMenu(mobileMenu === "deep-cleaning" ? null : "deep-cleaning")}
              aria-expanded={mobileMenu === "deep-cleaning"}
            >
              Deep Cleaning <ChevronDown size={19} className={mobileMenu === "deep-cleaning" ? "rotate-180" : ""} aria-hidden="true" />
            </button>
            {mobileMenu === "deep-cleaning" && <DeepCleaningMenu onNavigate={closeMenus} />}
          </div>
          {navLinks.slice(2).map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenus} className={({ isActive }) => `py-3 text-base font-medium border-b border-ink/5 ${isActive ? "text-brand" : "text-ink/80"}`}>{link.label}</NavLink>)}
        </nav>
        <div className="flex gap-3 mt-4"><a href={`tel:${business.phone}`} className="flex-1 text-center border-2 border-brand text-brand font-semibold py-3 rounded-full">Call Now</a><Link to="/booking" onClick={closeMenus} className="flex-1 text-center bg-accent text-paper font-semibold py-3 rounded-full">Book Now</Link></div>
      </div>}
    </header>
  );
}
