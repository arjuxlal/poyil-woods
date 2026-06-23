import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center p-4 md:p-8">
      {/* Background Image Container */}
      <div className="absolute inset-4 md:inset-8 z-0 rounded-tl-[100px] rounded-br-[100px] md:rounded-tl-[120px] md:rounded-br-[120px] overflow-hidden bg-wood-800">
        <div className="absolute inset-0 bg-white/20 mix-blend-overlay z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1610996841517-57502c31c890?auto=format&fit=crop&q=80&w=2000')" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="block text-white font-sans tracking-[0.3em] font-semibold uppercase text-[10px] md:text-[11px] mb-6 opacity-70">
            Kakkadampoyil, Kerala
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Morning mist and <br className="hidden md:block" /> mountain echoes.
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-serif italic mb-10 max-w-2xl mx-auto">
            Hand-crafted wooden spaces designed to merge with the forest canopy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#collections"
              className="px-8 py-4 bg-wood-50 text-wood-950 rounded-full font-sans text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-wood-100 transition-colors duration-300 w-full sm:w-auto text-center"
            >
              Explore The Stay
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 border border-white/40 text-white rounded-full font-sans text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-wood-950 transition-colors duration-300 w-full sm:w-auto text-center"
            >
              Book Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
