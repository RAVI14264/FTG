/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MessageCircle, ArrowUp } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Programs } from "./components/Programs";
import { Transformations } from "./components/Transformations";
import { Memberships } from "./components/Memberships";
import { BMICalculator } from "./components/BMICalculator";
import { Trainers, Testimonials } from "./components/TrainersAndTestimonials";
import { StatsDashboard } from "./components/StatsDashboard";
import { FAQ, InstagramGallery } from "./components/ExtraSections";
import { Contact, Footer } from "./components/ContactAndFooter";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 1000);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative selection:bg-primary/10 selection:text-primary min-h-screen bg-white">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Programs />
        <Transformations />
        <StatsDashboard />
        <Memberships />
        <Trainers />
        <BMICalculator />
        <Testimonials />
        <InstagramGallery />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      {/* Floating UI Elements */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        {/* Scroll Top Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0 }}
          onClick={scrollToTop}
          className="w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 border border-slate-100 shadow-lg transition-all"
        >
          <ArrowUp size={20} />
        </motion.button>

        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919876543210" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all"
        >
          <MessageCircle size={30} fill="currentColor" fillOpacity={0.2} />
        </a>
      </div>

      {/* Global Background mesh */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 bg-[radial-gradient(circle_at_center,_#2563EB_0%,_transparent_100%)] blur-[100px] -translate-y-1/2" />
    </div>
  );
}
