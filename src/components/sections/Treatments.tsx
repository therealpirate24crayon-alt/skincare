import { motion } from "framer-motion";
import { 
  Sparkles, 
  Sun, 
  Activity, 
  Droplet, 
  Wind, 
  Zap, 
  ShieldAlert, 
  CircleDashed 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const TREATMENTS = [
  {
    title: "Acne Treatment",
    description: "Advanced protocols to clear active breakouts and prevent future scarring with customized clinical care.",
    icon: ShieldAlert,
  },
  {
    title: "Pigmentation",
    description: "Targeted laser and peel therapies to even skin tone, reduce melasma, and restore natural radiance.",
    icon: Sun,
  },
  {
    title: "Anti-Aging",
    description: "Injectables, skin boosters, and collagen-stimulating treatments for a youthful, refreshed appearance.",
    icon: Sparkles,
  },
  {
    title: "Laser Hair Removal",
    description: "Painless, permanent reduction using state-of-the-art cooling laser technology for all skin types.",
    icon: Zap,
  },
  {
    title: "Hair Loss Treatment",
    description: "PRP and advanced growth therapies to stimulate follicles and restore hair density.",
    icon: Activity,
  },
  {
    title: "Skin Allergy",
    description: "Comprehensive patch testing and management for sensitive, reactive, or eczema-prone skin.",
    icon: Wind,
  },
  {
    title: "Chemical Peels",
    description: "Customized medical-grade peels to exfoliate, resurface, and reveal fresh, glowing skin.",
    icon: Droplet,
  },
  {
    title: "Scar Reduction",
    description: "Fractional lasers and microneedling to smooth texture and fade acne or surgical scars.",
    icon: CircleDashed,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export function Treatments() {
  return (
    <section id="treatments" className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-medium text-foreground mb-4">Our Treatments</h2>
          <p className="text-foreground/70">
            Comprehensive dermatological care combining medical expertise with aesthetic precision for optimal, natural-looking results.
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {TREATMENTS.map((treatment, i) => (
            <motion.variants key={i} variants={item}>
              <Card className="h-full bg-background border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-xl bg-secondary/30 text-foreground flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    <treatment.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-medium text-foreground mb-3">{treatment.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-grow">
                    {treatment.description}
                  </p>
                  <a href="#contact" className="text-sm font-semibold text-primary inline-flex items-center gap-2 group/link mt-auto">
                    Learn more
                    <span className="transition-transform group-hover/link:translate-x-1">→</span>
                  </a>
                </CardContent>
              </Card>
            </motion.variants>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
