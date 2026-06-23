/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { CollectionsSection } from "./components/CollectionsSection";
import { ServicesSection } from "./components/ServicesSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-wood-50 text-wood-950 font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
}
