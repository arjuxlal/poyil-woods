import { Container } from "./Container";
import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-wood-50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative h-[600px] w-full px-8">
              <img 
                src="https://images.unsplash.com/photo-1565516971032-4740eadd2eac?auto=format&fit=crop&q=80&w=1000" 
                alt="Woodworking craftsmanship" 
                className="w-full h-full object-cover rounded-t-full rounded-b-full"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[90%] border border-wood-800/20 rounded-t-full rounded-b-full -z-10 hidden md:block" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-[11px] font-sans font-bold tracking-[0.2em] text-wood-800 uppercase mb-4 opacity-70">The Architecture</h2>
            <h3 className="text-4xl md:text-5xl font-serif italic text-wood-950 mb-8 leading-tight">
              "A sanctuary where the wild meets the refined."
            </h3>
            <div className="space-y-6 text-wood-800 font-serif italic text-lg leading-relaxed opacity-90">
              <p>
                At Poyilwoods, we believe that wood is more than just a material; it is a living medium that brings warmth, character, and history into our spaces.
              </p>
              <p>
                Our journey began with a profound respect for timber and a commitment to preserving its natural beauty. We thoughtfully designed our A-frames to mirror the towering trees around them.
              </p>
            </div>
            <div className="mt-12 w-full h-[1px] bg-wood-800 opacity-10"></div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
