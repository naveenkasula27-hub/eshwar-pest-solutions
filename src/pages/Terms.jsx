import { motion } from "framer-motion";
import usePageMeta from "../hooks/usePageMeta";
import { business } from "../data/site";

const sections = [
  {
    title: "Services",
    body: [
      `${business.name} provides pest control and deep cleaning services for residential and commercial properties across Hyderabad and Telangana, as described on this website. The exact scope of work, pricing and schedule for your property is confirmed after a property assessment or a free inspection.`,
    ],
  },
  {
    title: "Quotes & Pricing",
    body: [
      "Prices shown on this website are starting prices and indicative of typical jobs. The final price is confirmed after an on-site or phone assessment, based on property size, severity of infestation, and scope of work agreed with you before the service begins.",
      "We will not begin paid work beyond an agreed scope without your confirmation.",
    ],
  },
  {
    title: "Bookings & Scheduling",
    body: [
      "A booking request submitted through this website, WhatsApp or phone is a request for an appointment, not a guaranteed slot until confirmed by our team. We will contact you to confirm the date, time and scope of the visit.",
      "You may reschedule or cancel a booking by contacting us before the scheduled visit. We ask for reasonable notice so our technicians can be assigned elsewhere.",
    ],
  },
  {
    title: "Warranties",
    body: [
      "Where a service includes a warranty (such as our termite control treatments), the warranty terms, duration and conditions will be explained and documented at the time of service. Warranties typically cover re-treatment for the same issue within the stated period and do not cover unrelated infestations or damage.",
    ],
  },
  {
    title: "Customer Responsibilities",
    body: [
      "You agree to provide accurate information about your property and the pest or cleaning issue, ensure safe and reasonable access to the property for the scheduled visit, and follow any preparation or after-care guidance provided by our technicians for your safety and the treatment's effectiveness.",
    ],
  },
  {
    title: "Payment",
    body: [
      "Payment terms are agreed at the time of booking or service completion. We do not process online payments through this website; payment is collected directly by our service team.",
    ],
  },
  {
    title: "Liability",
    body: [
      "We take reasonable care in every treatment, using products and methods appropriate to the site and the problem. While we aim for complete resolution of the issue described, pest activity can be affected by factors outside our control (such as neighbouring properties or environmental conditions), and outcomes may vary. Any specific liability for a job is governed by the service agreement confirmed with you for that job.",
    ],
  },
  {
    title: "Website Use",
    body: [
      "The content on this website is for general information about our services and is not a substitute for a professional on-site assessment. We try to keep information accurate and up to date but do not guarantee that every detail is error-free at all times.",
    ],
  },
  {
    title: "Changes to These Terms",
    body: [
      "We may update these terms from time to time. The latest version will always be available on this page. Continued use of our services after changes are posted means you accept the updated terms.",
    ],
  },
];

export default function Terms() {
  usePageMeta({
    title: "Terms & Conditions",
    description: `The terms and conditions that apply when you book or use ${business.name}'s pest control and deep cleaning services.`,
    path: "/terms-conditions",
  });

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-xs font-bold tracking-widest uppercase text-paper bg-paper/15 px-3 py-1 rounded-full mb-5"
          >
            Legal
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-paper mb-4"
          >
            Terms &amp; Conditions
          </motion.h1>
          <p className="text-paper/80">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <p className="text-ink/70 leading-relaxed mb-10">
            These terms and conditions apply when you use this website or book a service with
            {" "}{business.name}. Please read them before booking. If you have any questions, contact
            us using the details below before confirming your booking.
          </p>

          <div className="space-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display font-bold text-xl text-ink mb-3">{s.title}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="text-ink/70 leading-relaxed mb-3">{p}</p>
                ))}
              </div>
            ))}

            <div>
              <h2 className="font-display font-bold text-xl text-ink mb-3">Contact Us</h2>
              <p className="text-ink/70 leading-relaxed">
                For any questions about these terms, contact us at{" "}
                <a href={`tel:${business.phone}`} className="text-brand font-semibold">{business.phoneDisplay}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
