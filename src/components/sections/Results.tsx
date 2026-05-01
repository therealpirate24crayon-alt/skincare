import { motion } from "framer-motion";

const RESULTS = [
  {
    image: "/images/result-1.png",
    treatment: "Pigmentation & Skin Texture",
    description: "6 sessions of advanced laser toning combined with medical-grade peels.",
  },
  {
    image: "/images/result-2.png",
    treatment: "Active Acne Management",
    description: "3 months of customized clinical skincare and targeted light therapy.",
  },
  {
    image: "/images/result-3.png",
    treatment: "Anti-Aging & Fine Lines",
    description: "Strategic placement of neuromodulators and skin boosters around the periorbital area.",
  },
];

export function Results() {
  return (
    <section id="results" className="py-24 bg-[#1B2922] text-[#F9F7F3] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Visible Transformations</h2>
          <p className="text-[#F9F7F3]/70 font-light text-lg">
            Real results from real patients. Our comprehensive approach ensures significant, lasting improvements while maintaining your natural appearance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RESULTS.map((res, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex flex-col gap-6"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/20">
                <img 
                  src={res.image} 
                  alt={res.treatment} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white tracking-wider">
                  Before / After
                </div>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">{res.treatment}</h3>
                <p className="text-sm text-[#F9F7F3]/60 leading-relaxed">{res.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-[#F9F7F3]/40 italic">
            * Results may vary from person to person. Images shown are untouched photos of actual DermaGlow Clinic patients.
          </p>
        </div>
      </div>
    </section>
  );
}
