import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Phone - Mobile Only */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        href="tel:+15551234567"
        className="w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform md:hidden"
      >
        <Phone size={24} />
      </motion.a>

      {/* WhatsApp - Desktop & Mobile */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 200 }}
        href="https://wa.me/15559876543"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform"
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}
