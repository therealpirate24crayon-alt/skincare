import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const POINTS = [
  "Board-certified dermatologists with global expertise",
  "Advanced, FDA-approved laser technology",
  "Comprehensive, personalized skin analysis",
  "Safe, clinically tested, and evidence-based treatments",
  "Focus on natural-looking, sustainable results",
  "Luxurious, comfortable, and hygienic clinic environment",
];

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-secondary/20 rounded-[2.5rem] -z-10 transform rotate-3" />
            <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4] md:aspect-[4/5]">
              <img 
                src="/images/about.png" 
                alt="Close up of glowing healthy skin" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border/50 max-w-[200px] hidden md:block">
              <div className="text-4xl font-serif font-medium text-primary mb-2">15+</div>
              <p className="text-sm text-foreground/80 font-medium">Years of Medical Excellence</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit text-primary">
              <span className="text-xs font-semibold tracking-wide uppercase">About The Clinic</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-medium leading-tight text-foreground">
              Science Meets Serenity.
            </h2>
            
            <div className="text-lg text-foreground/70 leading-relaxed font-light space-y-6">
              <p>
                DermaGlow Clinic was founded on a simple philosophy: exceptional dermatological care shouldn't feel clinical. We've merged the rigorous standards of medical dermatology with the attentive, luxurious experience of a high-end spa.
              </p>
              <p>
                Our team of board-certified specialists focuses on long-term skin health, addressing the root causes of dermatological concerns rather than just treating symptoms.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-4 pt-6">
              {POINTS.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground/80 leading-snug">{point}</span>
                </li>
              ))}
            </ul>
            
            <div className="pt-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Signature_of_John_Hancock.svg/1200px-Signature_of_John_Hancock.svg.png" 
                alt="Medical Director Signature" 
                className="h-12 opacity-60 invert dark:invert-0 filter brightness-0"
              />
              <p className="text-sm font-bold text-foreground mt-2">Dr. Sarah Jenkins</p>
              <p className="text-xs text-foreground/60">Medical Director & Founder</p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
