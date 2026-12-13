import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function DeepCleaningCategory({ category }) {
  const headingId = category.id + "-deep-cleaning-heading";

  return (
    <section id={category.id} tabIndex={-1} aria-labelledby={headingId} className="scroll-mt-24">
      <h2 id={headingId} className="font-display text-2xl font-bold text-ink md:text-3xl">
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
                      aria-label={"Book " + service.name}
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
  );
}
