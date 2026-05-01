import { motion } from "framer-motion";
import { Stethoscope, Microscope, Focus, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    title: "Expert Dermatologists",
    description: "Our doctors are board-certified leaders in clinical and aesthetic dermatology with years of specialized training.",
    icon: Stethoscope,
  },
  {
    title: "Modern Skin Technology",
    description: "We invest in the latest, safest, and most effective FDA-approved laser and diagnostic technologies.",
    icon: Microscope,
  },
  {
    title: "Customized Treatment Plans",
    description: "No two faces are alike. We design bespoke regimens based on comprehensive digital skin analysis.",
    icon: Focus,
  },
  {
    title: "Safe & Visible Results",
    description: "We prioritize safety above all, ensuring our treatments deliver noticeable, natural-looking improvements.",
    icon: ShieldCheck,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-4">Why Choose DermaGlow?</h2>
          <p className="text-foreground/70">
            A commitment to excellence in every aspect of your skin health journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-background shadow-sm border border-border/40 hover:border-primary/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-secondary/30 flex items-center justify-center text-foreground mb-6">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
