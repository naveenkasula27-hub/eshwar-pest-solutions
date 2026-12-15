import { motion } from "framer-motion";
import usePageMeta from "../hooks/usePageMeta";
import { business } from "../data/site";

const sections = [
  {
    title: "Information We Collect",
    body: [
      "When you book a service, request a quote or contact us through this website, WhatsApp or phone, we collect details you provide directly: your name, phone number, email address, property address and information about the pest or cleaning issue you need help with.",
      "We do not collect payment card details through this website. Payment, where applicable, is handled in person or through a separate payment provider at the time of service.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: [
      "We use the information you share to schedule inspections and service visits, send booking confirmations and updates, respond to enquiries, and improve the services we offer.",
      "We may use your phone number to contact you on call or WhatsApp regarding an active booking or enquiry. We do not sell your personal information to third parties.",
    ],
  },
  {
    title: "How Booking Requests Are Sent",
    body: [
      `When you submit the booking or contact form on this site, your details are passed to ${business.name}'s team via WhatsApp so a technician can confirm your appointment. This means your message is sent through WhatsApp's own service, which has its own privacy policy governing how messages are stored and transmitted.`,
    ],
  },
  {
    title: "Data Retention",
    body: [
      "We retain customer and booking information for as long as needed to provide services, maintain service history for warranty-backed treatments, and meet any legal or accounting requirements.",
    ],
  },
  {
    title: "Cookies & Analytics",
    body: [
      "This website may use basic, privacy-respecting analytics to understand how visitors use the site, such as which pages are viewed. This data is aggregated and is not used to personally identify visitors.",
    ],
  },
  {
    title: "Your Rights",
    body: [
      "You can ask us to review, correct or delete the personal information we hold about you at any time by contacting us using the details below. We will respond to reasonable requests within a reasonable timeframe.",
    ],
  },
  {
    title: "Third-Party Links",
    body: [
      "Our website may link to third-party platforms such as WhatsApp, Google Maps, Facebook and Instagram. We are not responsible for the privacy practices of these external sites.",
    ],
  },
  {
    title: "Changes to This Policy",
    body: [
      "We may update this privacy policy from time to time to reflect changes in our practices. The latest version will always be available on this page.",
    ],
  },
];

export default function PrivacyPolicy() {
  usePageMeta({
    title: "Privacy Policy",
    description: `How ${business.name} collects, uses and protects your personal information when you use our website or book a service.`,
    path: "/privacy-policy",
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
            Privacy Policy
          </motion.h1>
          <p className="text-paper/80">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <p className="text-ink/70 leading-relaxed mb-10">
            {business.name} ("we", "us", "our") respects your privacy. This policy explains what
            information we collect through this website, how we use it, and the choices you have.
            By using this website or booking a service with us, you agree to the practices
            described below.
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
                For any questions about this privacy policy or your personal data, contact us at{" "}
                <a href={`tel:${business.phone}`} className="text-brand font-semibold">{business.phoneDisplay}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
