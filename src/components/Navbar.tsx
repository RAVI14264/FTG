import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Instagram, Facebook } from "lucide-react";
import { NAV_LINKS, GYM_DETAILS } from "../constants";
import { cn } from "../lib/utils";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300",
      isScrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm border-b border-slate-100" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center font-black text-xl italic text-white transition-transform group-hover:rotate-6">FTG</div>
          <span className="text-lg font-bold tracking-tighter uppercase text-slate-900">Fitness<span className="text-primary italic">Track</span></span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] font-bold text-slate-500 hover:text-primary transition-colors uppercase tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a href={`tel:${GYM_DETAILS.phone}`} className="flex items-center gap-2 text-slate-600 bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-full border border-slate-100 transition-all">
            <Phone size={16} className="text-primary" />
            <span className="text-sm font-semibold">{GYM_DETAILS.phone}</span>
          </a>
          <a href="#memberships" className="btn-primary py-2 px-6 text-sm">
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-700 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-slate-100" />
              <div className="flex flex-col gap-4">
                <a href={`tel:${GYM_DETAILS.phone}`} className="flex items-center gap-3 text-slate-700">
                  <Phone size={20} className="text-primary" />
                  <span>Call Us</span>
                </a>
                <div className="flex gap-4">
                   <Facebook className="text-slate-400 hover:text-primary cursor-pointer" size={20} />
                   <Instagram className="text-slate-400 hover:text-primary cursor-pointer" size={20} />
                </div>
                <a href="#memberships" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary text-center">
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
