import { motion } from "framer-motion";
import PestPlanExplorer from "../components/PestPlanExplorer";
import usePageMeta from "../hooks/usePageMeta";

export default function Pricing() {
  usePageMeta({
    title: "Pricing",
    description: "Compare Pesticore's pest control plans and pricing for your property size and pest issue. Final scope and price confirmed after a free inspection.",
    path: "/pricing",
  });
  return (
    <div>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light py-20 md:py-28">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-paper bg-paper/15 px-3 py-1 rounded-full mb-5">Pesticore pricing</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-paper mb-4">Find the right level of protection.</h1>
          <p className="text-paper/85 text-lg leading-relaxed">Compare plans for the pest issue and property size you have. We confirm the treatment scope after a free inspection, before any work begins.</p>
        </motion.div>
      </section>
      <PestPlanExplorer />
    </div>
  );
}
