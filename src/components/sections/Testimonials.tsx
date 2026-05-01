import { motion } from "framer-motion";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Jessica M.",
    treatment: "Laser Toning & Peels",
    text: "I've struggled with melasma for years and visited countless clinics. Dr. Jenkins was the first to give me a realistic plan. The clinic feels like a luxury hotel, and my skin has never looked so even and bright.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica&backgroundColor=e2e8f0",
  },
  {
    name: "David T.",
    treatment: "Hair Restoration",
    text: "Professional, discreet, and highly effective. The PRP treatments I received from Dr. Rostova showed noticeable results within a few months. The staff is exceptional and always accommodating.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David&backgroundColor=e2e8f0",
  },
  {
    name: "Amanda L.",
    treatment: "Acne Management",
    text: "Dr. Chen finally helped me get my adult acne under control. He took the time to explain the 'why' behind the breakouts. The clinic environment is incredibly soothing.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda&backgroundColor=e2e8f0",
  },
  {
    name: "Sarah K.",
    treatment: "Anti-Aging Injectables",
    text: "I wanted a very natural look for my upcoming wedding. The results were flawless—refreshed, rested, but entirely me. The attention to detail here is unmatched in the city.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=e2e8f0",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-medium text-foreground mb-4">Patient Experiences</h2>
          <p className="text-foreground/70">
            Hear from those who have trusted us with their skin health journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background p-8 rounded-3xl border border-border shadow-sm"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-8 italic">"{review.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full border border-border bg-muted"
                />
                <div>
                  <h4 className="font-semibold text-foreground text-sm">{review.name}</h4>
                  <p className="text-xs text-foreground/60">{review.treatment}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
