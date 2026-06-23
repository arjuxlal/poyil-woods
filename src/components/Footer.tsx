import { Container } from "./Container";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-wood-50 pt-20 pb-10 border-t border-wood-800/10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h2 className="font-serif italic text-3xl font-bold tracking-tighter mb-6 text-wood-950">Poyilwoods</h2>
            <p className="text-wood-800 font-sans max-w-sm mb-8 leading-relaxed">
              Crafting timeless wood pieces for modern spaces. We bring the natural beauty of timber into your everyday life.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/poyilwoods?igsh=bWFzdHVkeng5M2xr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-wood-300 flex items-center justify-center text-wood-900 hover:bg-wood-900 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-sans text-[10px] tracking-[0.2em] font-bold text-wood-950 uppercase mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-wood-800">
                <MapPin size={18} className="mr-3 mt-1 flex-shrink-0 opacity-50" />
                <span className="font-sans text-sm leading-relaxed">Kakkadampoyil <br/>Kerala, India</span>
              </li>
              <li className="flex items-center text-wood-800">
                <Phone size={18} className="mr-3 flex-shrink-0 opacity-50" />
                <span className="font-sans text-sm">+91 9847 000 000</span>
              </li>
              <li className="flex items-center text-wood-800">
                <Mail size={18} className="mr-3 flex-shrink-0 opacity-50" />
                <a href="mailto:hello@poyilwoods.com" className="font-sans text-sm hover:text-wood-950 transition-colors">hello@poyilwoods.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[10px] tracking-[0.2em] font-bold text-wood-950 uppercase mb-6">Inquiries</h3>
            <p className="text-wood-800 font-sans text-sm mb-4 leading-relaxed">
              Ready to escape to the canopy? Reserve your stay with us.
            </p>
            <a 
              href="https://www.instagram.com/poyilwoods?igsh=bWFzdHVkeng5M2xr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-wood-800 text-wood-50 rounded-full font-sans text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-wood-900 transition-colors"
            >
              DM on Instagram
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-wood-800/10 flex flex-col md:flex-row justify-between items-center text-wood-800 font-sans text-[10px] uppercase tracking-widest font-semibold opacity-60">
          <p>&copy; {new Date().getFullYear()} Poyilwoods. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-wood-950 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-wood-950 transition-colors">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
