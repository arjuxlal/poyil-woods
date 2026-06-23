import { Container } from "./Container";
import { motion } from "motion/react";
import { Trees, Paintbrush2, Home } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      icon: <Trees size={32} strokeWidth={1.5} />,
      title: "Premium Timber",
      description: "Sourcing and supplying the highest quality raw timber and wood slabs for customized projects."
    },
    {
      icon: <Paintbrush2 size={32} strokeWidth={1.5} />,
      title: "Bespoke Furniture",
      description: "Custom-designed and handcrafted furniture pieces tailored perfectly to your space and style."
    },
    {
      icon: <Home size={32} strokeWidth={1.5} />,
      title: "Architectural Woodwork",
      description: "Comprehensive interior solutions including doors, paneling, and structural wood elements."
    }
  ];

  return (
    <section id="services" className="py-24 bg-wood-50 px-4 md:px-8">
      <div className="bg-wood-800 text-wood-50 rounded-[40px] md:rounded-[60px] py-24 px-4 md:px-12 max-w-7xl mx-auto">
        <Container>
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-sans font-bold tracking-[0.2em] text-wood-300 uppercase mb-4"
            >
              The Experience
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-white max-w-2xl mx-auto leading-tight"
            >
              Curated stays amid the canopy
            </motion.h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group bg-wood-600 rounded-[32px] p-8 hover:bg-[#324535] transition-colors duration-300"
              >
                <div className="mb-6 text-wood-200 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-serif text-white mb-4">{service.title}</h4>
                <p className="font-sans text-sm text-wood-200 leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex flex-col md:flex-row min-h-[140px] bg-wood-50 rounded-[40px] md:rounded-full items-center justify-between px-4 md:px-8 py-6 md:py-0 w-full max-w-3xl gap-6">
              <div className="text-center md:text-left py-4 px-6">
                <div className="text-2xl font-serif text-wood-950">Join the Woods.</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-wood-800 opacity-60 mt-2">Reserve your escape</div>
              </div>
              <button className="bg-wood-800 text-wood-50 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-wood-900 transition-colors md:mr-2 w-full md:w-auto">
                Book Now
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
