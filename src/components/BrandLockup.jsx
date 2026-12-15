import logo from "../assets/pesticore-logo.png";

export default function BrandLockup({ inverse = false }) {
  return (
    <span className="inline-flex items-center">
      <img
        src={logo}
        width={420}
        height={110}
        alt="Pesticore — Expert Pest Control. Professional Deep Cleaning."
        className={`h-11 w-auto max-w-full object-contain sm:h-12 ${inverse ? "brightness-0 invert" : ""}`}
      />
    </span>
  );
}
