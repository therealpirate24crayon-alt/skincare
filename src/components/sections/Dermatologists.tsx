import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const DOCTORS = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Medical Director & Founder",
    specialty: "Aesthetic & Laser Dermatology",
    experience: "15+ Years Experience",
    image: "/images/doctor-1.png",
    bio: "Renowned for her nuanced approach to facial rejuvenation and complex laser therapies. Dr. Jenkins believes in enhancing natural beauty rather than altering it.",
  },
  {
    name: "Dr. Michael Chen",
    role: "Senior Consultant",
    specialty: "Clinical Dermatology & Acne",
    experience: "12+ Years Experience",
    image: "/images/doctor-2.png",
    bio: "Specializes in managing stubborn acne, rosacea, and pigmentation disorders. Dr. Chen is dedicated to restoring skin health and patient confidence.",
  },
  {
    name: "Dr. Elena Rostova",
    role: "Specialist Dermatologist",
    specialty: "Hair Restoration & Anti-Aging",
    experience: "10+ Years Experience",
    image: "/images/doctor-3.png",
    bio: "An expert in advanced injectable treatments and hair restoration protocols. Dr. Rostova combines meticulous technique with an artistic eye.",
  },
];

export function Dermatologists() {
  return (
    <section id="dermatologists" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit text-primary mb-6">
              <span className="text-xs font-semibold tracking-wide uppercase">Our Experts</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-4">Board-Certified Specialists</h2>
            <p className="text-lg text-foreground/70 font-light">
              Your skin is in the hands of recognized experts dedicated to achieving the best possible outcomes through science and artistry.
            </p>
          </div>
          <Button 
            variant="outline" 
            className="rounded-full px-6 whitespace-nowrap self-start md:self-auto border-border hover:bg-secondary/30"
          >
            View All Doctors
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOCTORS.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className="group rounded-3xl overflow-hidden bg-card border border-border/50 flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-primary mb-2">{doc.specialty}</p>
                <h3 className="text-2xl font-serif font-medium text-foreground mb-1">{doc.name}</h3>
                <p className="text-sm text-foreground/60 mb-4">{doc.experience}</p>
                <p className="text-sm text-foreground/80 leading-relaxed mb-8 flex-grow">
                  {doc.bio}
                </p>
                <Button 
                  className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-full mt-auto"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Book With Doctor
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
