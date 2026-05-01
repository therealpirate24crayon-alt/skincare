import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

export function BookingCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero.png" 
          alt="Background" 
          className="w-full h-full object-cover opacity-30 blur-sm"
        />
        <div className="absolute inset-0 bg-primary/95" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary-foreground mb-6">
            Ready to Begin Your Skin Transformation?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-10 font-light">
            Schedule a comprehensive consultation with our specialists to discuss your concerns and develop a personalized treatment plan tailored to your unique skin biology.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button 
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 rounded-full px-8 h-14 w-full sm:w-auto text-base shadow-lg shadow-black/10"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Schedule Consultation
            </Button>
            <div className="flex gap-4 w-full sm:w-auto">
              <Button 
                variant="outline"
                size="lg"
                className="rounded-full px-6 h-14 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent w-full sm:w-auto"
              >
                <Phone className="mr-2 w-4 h-4" />
                Call Us
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="rounded-full px-6 h-14 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 w-4 h-4" />
                WhatsApp
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
