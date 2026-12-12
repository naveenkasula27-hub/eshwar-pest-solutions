import { serviceCategories } from "../data/site";

export default function ServiceCategoryFilter({ value, onChange }) {
  return <div className="mb-8 mt-8">
    <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter services by property type">
      {serviceCategories.map((category) => <button key={category.id} type="button" aria-pressed={value === category.id} onClick={() => onChange(category.id)} className={`px-7 py-3 rounded-full border font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${value === category.id ? "bg-brand-dark text-paper border-brand-dark" : "bg-brand-pale text-brand-dark border-brand/30 hover:bg-brand/10"}`}>{category.label} services</button>)}
    </div>
    <p className="text-center text-sm text-ink/70 mt-4" aria-live="polite">{serviceCategories.find((category) => category.id === value).description}</p>
  </div>;
}
