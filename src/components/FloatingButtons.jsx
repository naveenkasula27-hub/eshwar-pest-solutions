import { PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { business, waLink, defaultWaMessage } from "../data/site";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 sm:bottom-5 sm:right-5">
      <a
        href={waLink(defaultWaMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="grid size-12 place-items-center rounded-full border border-white/25 bg-[#087548] text-white shadow-lg transition-colors hover:bg-[#065c38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087548] sm:size-14"
      >
        <WhatsAppIcon size={25} />
      </a>
      <a
        href={`tel:${business.phone}`}
        aria-label="Call now"
        title="Call Pesticore"
        className="grid size-12 place-items-center rounded-full border border-white/25 bg-brand-dark text-white shadow-lg transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark sm:size-14"
      >
        <PhoneCall size={22} aria-hidden="true" />
      </a>
    </div>
  );
}
