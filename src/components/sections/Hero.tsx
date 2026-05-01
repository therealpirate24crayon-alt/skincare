import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Sparkles, HeartHandshake } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-24 overflow-hidden">
      {/* Background with delicate gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background z-0" />
      
      {/* Decorative blurred shapes */}
      <div className="absolute top-20 -right-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] z-0 pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] z-0 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8 max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-secondary/20 w-fit">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-xs font-medium text-foreground tracking-wide uppercase">Premium Dermatology</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] text-foreground">
              Healthy Skin Starts with Expert Care.
            </h1>
            
            <p className="text-lg text-foreground/70 leading-relaxed font-light">
              Experience advanced skin, hair, and aesthetic treatments tailored to your unique biology. Achieve radiant, natural results in a serene, luxurious setting.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 h-14 text-base"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Book Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 h-14 text-base border-foreground/10 hover:bg-secondary/50"
                onClick={() => document.querySelector("#treatments")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Treatments
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border mt-4">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-sm font-medium text-foreground">Board-Certified<br/>Dermatologists</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center text-secondary-foreground">
                  <Sparkles size={20} />
                </div>
                <span className="text-sm font-medium text-foreground">Advanced Skin<br/>Treatments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <HeartHandshake size={20} />
                </div>
                <span className="text-sm font-medium text-foreground">Personalized<br/>Care Plans</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[800px] w-full"
          >
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden">
              <img 
                src="/images/hero.png" 
                alt="Luxurious dermatology clinic interior" 
                className="w-full h-full object-cover"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Decorative element over image */}
            <div className="absolute -bottom-8 -left-8 bg-background p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4 mb-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden bg-muted">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=e2e8f0`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="font-bold text-foreground">4.9/5</span>
                  <span className="text-foreground/60 ml-1">(500+ reviews)</span>
                </div>
              </div>
              <p className="text-sm text-foreground/80 leading-snug">"The most professional and serene clinic I've ever visited. Incredible results."</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
