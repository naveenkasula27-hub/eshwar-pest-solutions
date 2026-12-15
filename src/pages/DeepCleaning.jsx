import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import DeepCleaningCategory from "../components/DeepCleaningCategory";
import { deepCleaningCategories } from "../data/deepCleaning";
import usePageMeta from "../hooks/usePageMeta";

export default function DeepCleaning() {
  const { hash } = useLocation();
  usePageMeta({
    title: "Deep Cleaning Services",
    description: "Professional deep cleaning for homes and businesses across Hyderabad — kitchens, bathrooms, sofas, carpets, water tanks, post-construction and commercial facilities.",
    path: "/deep-cleaning",
  });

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
          <DeepCleaningCategory key={category.id} category={category} />
        ))}
      </div>
    </>
  );
}
