import { motion } from "motion/react";
import { ArrowRight, MessageCircle, Play, Star } from "lucide-react";
import { GYM_DETAILS } from "../constants";

export const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
          alt="Gym Hero" 
          className="w-full h-full object-cover opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-b from-darker/60 via-darker/40 to-darker" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider mb-6">
            <Star size={14} fill="currentColor" />
            Voted #1 Premium Gym in Vadodara
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black uppercase italic leading-[0.85] tracking-tighter mb-6">
            Transform Your <span className="text-white drop-shadow-lg">Body.</span> <br />
            <span className="text-primary">Transform Life.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg leading-relaxed font-medium">
            Elite coaching, premium equipment, and a community built on grit. 
            The premier fitness destination in Vadodara.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#memberships" className="btn-primary px-10 py-4 uppercase tracking-tighter">
              Book Free Trial
            </a>
            <a href="https://wa.me/919876543210" className="btn-outline px-10 py-4 flex items-center gap-2 uppercase tracking-tighter">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="text-3xl font-black font-display text-white">{GYM_DETAILS.reviewsCount}+</p>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">Reviews</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div>
              <p className="text-3xl font-black font-display text-white">{GYM_DETAILS.rating}</p>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">Rating</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div>
              <p className="text-3xl font-black font-display text-white">1000+</p>
              <p className="text-xs uppercase tracking-widest text-white/70 font-bold">Transformations</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800" 
              alt="Professional Trainer" 
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-linear-to-t from-darker to-transparent opacity-40" />
          </div>
          
          {/* Animated Video CTA */}
          <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-primary/90 text-white rounded-full flex items-center justify-center z-20 animate-pulse transition-transform hover:scale-110 active:scale-95 shadow-[0_0_50px_rgba(255,77,0,0.4)]">
            <Play fill="currentColor" className="ml-1" />
          </button>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-[80px]" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-[80px]" />
        </motion.div>
      </div>

      {/* Hero Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};
