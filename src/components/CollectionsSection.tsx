import { Container } from "./Container";
import { motion } from "motion/react";
import { Instagram } from "lucide-react";

export function CollectionsSection() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800",
      alt: "Custom wooden table",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&q=80&w=800",
      alt: "Elegant dining chair",
      span: "col-span-1 row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800",
      alt: "Raw timber slab",
      span: "col-span-1 row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800",
      alt: "Wooden interior styling",
      span: "col-span-1 row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1632766860049-cb7663e260fb?auto=format&fit=crop&q=80&w=800",
      alt: "Wood details",
      span: "md:col-span-2 row-span-1",
    },
  ];

  return (
    <section id="collections" className="py-24 bg-wood-50">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[10px] font-sans font-bold tracking-[0.2em] text-wood-800 uppercase mb-4 opacity-70">Glamping Redefined</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-wood-950">Journal & Gallery</h3>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="https://www.instagram.com/poyilwoods?igsh=bWFzdHVkeng5M2xr"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center text-[10px] font-sans font-bold tracking-[0.2em] text-wood-900 border border-wood-800/20 rounded-full px-6 py-3 hover:bg-wood-100 transition-colors uppercase"
          >
            <Instagram size={16} className="mr-2 group-hover:scale-110 transition-transform" />
            Follow our journey
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[300px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-[32px] ${img.span}`}
            >
              <div className="absolute inset-0 bg-wood-800/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
