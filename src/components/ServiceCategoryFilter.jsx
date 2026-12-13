import { serviceCategories } from "../data/site";

export default function ServiceCategoryFilter({
  value,
  onChange,
  categories = serviceCategories,
  ariaLabel = "Filter services by property type",
}) {
  const description = categories.find((category) => category.id === value)?.description;

  return (
    <div className="mb-8 mt-8">
      <div className="flex flex-wrap justify-center gap-3" role="group" aria-label={ariaLabel}>
        {categories.map((category) => {
          const active = value === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(category.id)}
              className={
                "rounded-full border px-7 py-3 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand " +
                (active ? "border-brand-dark bg-brand-dark text-paper" : "border-brand/30 bg-brand-pale text-brand-dark hover:bg-brand/10")
              }
            >
              {category.title ?? category.label + " services"}
            </button>
          );
        })}
      </div>
      {description && <p className="mt-4 text-center text-sm text-ink/70" aria-live="polite">{description}</p>}
    </div>
  );
}
