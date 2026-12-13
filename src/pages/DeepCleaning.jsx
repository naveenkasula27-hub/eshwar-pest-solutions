import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { deepCleaningCategories } from "../data/deepCleaning";

export default function DeepCleaning() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
  }, [hash]);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light px-5 py-16 text-center text-paper md:py-24">
        <h1 className="font-display text-4xl font-bold md:text-5xl">Deep Cleaning Services</h1>
        <nav className="mt-8 flex flex-wrap justify-center gap-3" aria-label="Deep cleaning categories">
          {deepCleaningCategories.map((category) => (
            <Link
              key={category.id}
              to={`#${category.id}`}
              className="rounded-full border border-paper/35 bg-paper/10 px-5 py-3 text-sm font-semibold transition-colors hover:bg-paper hover:text-brand-dark"
            >
              {category.title}
            </Link>
          ))}
        </nav>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-5 py-14 md:px-8 md:py-20">
        {deepCleaningCategories.map((category) => (
          <section key={category.id} id={category.id} tabIndex={-1} aria-labelledby={`${category.id}-deep-cleaning-heading`} className="scroll-mt-24">
            <h2 id={`${category.id}-deep-cleaning-heading`} className="font-display text-2xl font-bold text-ink md:text-3xl">
              {category.title}
            </h2>
            {category.description && <p className="mt-3 text-ink/70">{category.description}</p>}
            <div className="mt-7 space-y-9">
              {category.groups.map((group) => {
                const ServiceHeading = group.title ? "h4" : "h3";
                return (
                  <div key={group.id}>
                    {group.title && <h3 className="mb-4 font-display text-lg font-semibold text-brand-dark">{group.title}</h3>}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {group.items.map((service) => (
                        <article
                          key={service.slug}
                          id={service.slug}
                          tabIndex={-1}
                          className="flex scroll-mt-24 flex-col rounded-2xl border border-ink/10 bg-paper p-5 shadow-sm target:border-brand"
                        >
                          <ServiceHeading className="font-display text-base font-semibold text-ink">{service.name}</ServiceHeading>
                          <p className="mb-5 mt-2 text-sm leading-relaxed text-ink/70">{service.description}</p>
                          <Link
                            to="/booking"
                            state={{ service: service.name }}
                            aria-label={`Book ${service.name}`}
                            className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand-dark hover:underline"
                          >
                            Book this service <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
