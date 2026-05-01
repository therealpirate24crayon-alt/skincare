import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-background mb-6">
              DermaGlow <span className="text-primary font-normal text-xl">Clinic</span>
            </h3>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              A premium medical-aesthetic destination dedicated to long-term skin health, bringing together board-certified expertise and luxurious care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-foreground transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-background/70">
              <li><a href="#about" className="hover:text-primary transition-colors">About the Clinic</a></li>
              <li><a href="#dermatologists" className="hover:text-primary transition-colors">Our Doctors</a></li>
              <li><a href="#results" className="hover:text-primary transition-colors">Before & After</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Patient Reviews</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Treatments</h4>
            <ul className="space-y-4 text-sm text-background/70">
              <li><a href="#treatments" className="hover:text-primary transition-colors">Acne & Scarring</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Anti-Aging Injectables</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Laser Hair Removal</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Pigmentation Therapy</a></li>
              <li><a href="#treatments" className="hover:text-primary transition-colors">Skin Boosters</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Newsletter</h4>
            <p className="text-background/70 text-sm mb-4">Subscribe for skincare tips and exclusive clinic offers.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-background/10 border border-background/20 rounded-lg px-4 h-11 text-sm w-full focus:outline-none focus:border-primary placeholder:text-background/40"
              />
              <button className="bg-primary text-foreground px-4 rounded-lg h-11 flex items-center justify-center hover:bg-primary/90 transition-colors shrink-0">
                <Mail size={18} />
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-background/50">
          <p>© 2026 DermaGlow Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
