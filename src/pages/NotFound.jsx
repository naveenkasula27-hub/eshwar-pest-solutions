import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Home, Phone } from "lucide-react";
import usePageMeta from "../hooks/usePageMeta";
import { business, waLink } from "../data/site";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found",
    description: "The page you're looking for doesn't exist or may have moved.",
    path: "/404",
    noIndex: true,
  });

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-xl px-5 md:px-8 text-center"
      >
        <p className="font-display text-7xl md:text-8xl font-bold text-brand mb-2">404</p>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-ink mb-4">
          We couldn't find that page
        </h1>
        <p className="text-ink/60 leading-relaxed mb-8">
          The page you're looking for may have been moved, renamed, or doesn't exist. Try one of
          the links below, or get in touch and we'll help you find what you need.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-brand text-paper font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all"
          >
            <Home size={18} /> Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border-2 border-brand text-brand font-semibold px-6 py-3 rounded-full hover:bg-brand hover:text-paper transition-all"
          >
            Browse Services <ArrowRight size={16} />
          </Link>
        </div>
        <p className="mt-10 text-sm text-ink/50">
          Need help right now?{" "}
          <a href={`tel:${business.phone}`} className="font-semibold text-brand inline-flex items-center gap-1">
            <Phone size={14} /> {business.phoneDisplay}
          </a>
          {" "}or{" "}
          <a href={waLink("Hi, I was looking for a page on your website and couldn't find it.")} target="_blank" rel="noreferrer" className="font-semibold text-brand">
            message us on WhatsApp
          </a>.
        </p>
      </motion.div>
    </div>
  );
}
