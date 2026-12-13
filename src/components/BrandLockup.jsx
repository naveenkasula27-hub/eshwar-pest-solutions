import brandMark from "../assets/brand-mark.png";

export default function BrandLockup({ inverse = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src={brandMark}
        width={42}
        height={42}
        alt=""
        className="shrink-0 rounded-lg bg-white"
      />
      <span className="block text-left leading-tight">
        <span className={"block font-display text-base font-bold tracking-wide " + (inverse ? "text-paper" : "text-ink")}>
          PESTCORE
        </span>
        <span className={"mt-0.5 block text-[10px] font-medium leading-tight " + (inverse ? "text-paper/80" : "text-ink/75")}>
          Expert Pest Control. Professional Deep Cleaning.
        </span>
      </span>
    </span>
  );
}
