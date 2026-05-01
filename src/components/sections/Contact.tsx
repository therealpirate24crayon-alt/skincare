import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10"
          >
            <div>
              <h2 className="text-4xl font-serif font-medium text-foreground mb-4">Visit Our Clinic</h2>
              <p className="text-foreground/70">Experience luxury dermatological care in a serene, private setting.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Address</h4>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    124 Luxury Avenue,<br/>
                    Medical District,<br/>
                    Suite 400
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Hours</h4>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Mon - Fri: 9am - 7pm<br/>
                    Saturday: 10am - 4pm<br/>
                    Sunday: Closed
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Contact</h4>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    +1 (555) 123-4567<br/>
                    +1 (555) 987-6543 (WA)
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    hello@dermaglow.clinic<br/>
                    dr@dermaglow.clinic
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-border h-64 relative bg-muted">
              <img 
                src="/images/map.png" 
                alt="Map location" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card rounded-[2.5rem] p-8 md:p-12 border border-border shadow-sm relative overflow-hidden"
          >
            {isSubmitted ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-card z-10 p-8 text-center animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-serif font-medium text-foreground mb-2">Request Received</h3>
                <p className="text-foreground/70">Our concierge team will contact you shortly to confirm your appointment details.</p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-serif font-medium text-foreground mb-8">Request a Consultation</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground/80">Full Name</Label>
                      <Input id="name" required placeholder="Jane Doe" className="bg-background border-border focus:border-primary/50 focus:ring-primary/20 h-12 px-4 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-foreground/80">Phone Number</Label>
                      <Input id="phone" type="tel" required placeholder="+1 (555) 000-0000" className="bg-background border-border focus:border-primary/50 focus:ring-primary/20 h-12 px-4 rounded-xl" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground/80">Email Address</Label>
                    <Input id="email" type="email" required placeholder="jane@example.com" className="bg-background border-border focus:border-primary/50 focus:ring-primary/20 h-12 px-4 rounded-xl" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-foreground/80">Primary Concern</Label>
                      <Select required>
                        <SelectTrigger className="bg-background border-border focus:border-primary/50 focus:ring-primary/20 h-12 px-4 rounded-xl">
                          <SelectValue placeholder="Select concern" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="acne">Acne & Scarring</SelectItem>
                          <SelectItem value="pigmentation">Pigmentation / Melasma</SelectItem>
                          <SelectItem value="antiaging">Anti-Aging / Wrinkles</SelectItem>
                          <SelectItem value="hair">Hair Loss</SelectItem>
                          <SelectItem value="general">General Checkup</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground/80">Preferred Time</Label>
                      <Select>
                        <SelectTrigger className="bg-background border-border focus:border-primary/50 focus:ring-primary/20 h-12 px-4 rounded-xl">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">Morning (9am - 12pm)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12pm - 4pm)</SelectItem>
                          <SelectItem value="evening">Evening (4pm - 7pm)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground/80">Additional Details (Optional)</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us briefly about your skin concerns..." 
                      className="bg-background border-border focus:border-primary/50 focus:ring-primary/20 min-h-[100px] p-4 rounded-xl resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-xl h-14 text-base font-medium mt-4">
                    Send Request
                  </Button>
                  <p className="text-xs text-center text-foreground/50 mt-4">Your information is strictly confidential and secure.</p>
                </form>
              </>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
