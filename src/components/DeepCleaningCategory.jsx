import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const photos = import.meta.glob("../assets/photos/deep-cleaning/*/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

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
                {group.items.map((service) => {
                  const path = "../assets/photos/deep-cleaning/" + category.id + "/" + service.slug;
                  const thumbnail = photos[path + "-800.webp"];
                  const fullSize = photos[path + "-1200.webp"];

                  return (
                    <article
                      key={service.slug}
                      id={service.slug}
                      tabIndex={-1}
                      className="flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-sm target:border-brand"
                    >
                      <img
                        src={thumbnail}
                        srcSet={thumbnail + " 800w, " + fullSize + " 1200w"}
                        sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 33vw, (min-width: 40rem) 50vw, calc(100vw - 2.5rem)"
                        alt=""
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                      <div className="flex flex-1 flex-col p-5">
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
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
