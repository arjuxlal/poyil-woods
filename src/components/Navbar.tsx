import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import { Container } from "./Container";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    return typeof window !== "undefined" ? window.innerWidth < 768 : true;
  });
  const { scrollY } = useScroll();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(251, 248, 244, 0)", "rgba(251, 248, 244, 0.95)"]
  );
  
  const textColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 1)", "rgba(54, 25, 16, 1)"]
  );

  const blur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(8px)"]
  );

  const insetVal = isMobile ? 16 : 32;
  const top = useTransform(scrollY, [0, 50], [insetVal, 0]);
  const left = useTransform(scrollY, [0, 50], [insetVal, 0]);
  const right = useTransform(scrollY, [0, 50], [insetVal, 0]);
  const borderRadius = useTransform(scrollY, [0, 50], [24, 0]);

  const currentBg = isOpen ? "rgba(251, 248, 244, 0.95)" : backgroundColor;
  const currentTextColor = isOpen ? "rgba(54, 25, 16, 1)" : textColor;
  const currentBlur = isOpen ? "blur(8px)" : blur;
  const currentBorderRadius = isOpen ? 24 : borderRadius;
  const currentTop = isOpen ? insetVal : top;
  const currentLeft = isOpen ? insetVal : left;
  const currentRight = isOpen ? insetVal : right;

  const links = [
    { name: "About", href: "#about" },
    { name: "Collections", href: "#collections" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      style={{ 
        backgroundColor: currentBg, 
        backdropFilter: currentBlur,
        top: currentTop,
        left: currentLeft,
        right: currentRight,
        borderRadius: currentBorderRadius,
      }}
      className="fixed z-50 transition-all duration-300 overflow-hidden"
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 pl-12 sm:pl-0">
            <motion.span 
              style={{ color: currentTextColor }}
              className="font-serif italic text-3xl font-bold tracking-tighter transition-colors"
            >
              Poyilwoods
            </motion.span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {links.map((link) => (
                <motion.a
                  key={link.name}
                  style={{ color: currentTextColor }}
                  href={link.href}
                  className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase hover:opacity-70 transition-opacity"
                >
                  {link.name}
                </motion.a>
              ))}
              <a 
                href="https://www.instagram.com/poyilwoods?igsh=bWFzdHVkeng5M2xr" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <motion.div style={{ color: currentTextColor }} className="hover:opacity-70 transition-opacity">
                   <Instagram size={20} />
                </motion.div>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              style={{ color: currentTextColor }}
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-black/5 focus:outline-none transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-wood-50 border-t border-wood-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-wood-950 hover:bg-wood-100 hover:text-wood-900"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://www.instagram.com/poyilwoods?igsh=bWFzdHVkeng5M2xr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-3 py-2 rounded-md text-base font-medium text-wood-950 hover:bg-wood-100 hover:text-wood-900"
            >
              <Instagram size={18} className="mr-2" /> Instagram
            </a>
          </div>
        </div>
      )}
    </motion.nav>
  );
}

