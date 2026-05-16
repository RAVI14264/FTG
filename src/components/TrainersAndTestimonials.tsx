import { motion } from "motion/react";
import { Facebook, Instagram, Twitter, Star, Quote } from "lucide-react";
import { TRAINERS, TESTIMONIALS } from "../constants";
import { SectionTitle } from "./SectionTitle";

export const Trainers = () => {
  return (
    <section id="trainers" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Guided by the Best" 
          subtitle="Expert Trainers" 
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TRAINERS.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-[2.5rem] bg-white border border-slate-100 shadow-sm"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
              </div>
              
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
                <div className="mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-2xl font-bold font-display text-white">{trainer.name}</h4>
                  <p className="text-primary font-bold text-sm uppercase tracking-widest">{trainer.role}</p>
                </div>
                
                <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Instagram size={20} className="text-white hover:text-primary cursor-pointer transition-colors" />
                  <Facebook size={20} className="text-white hover:text-primary cursor-pointer transition-colors" />
                  <Twitter size={20} className="text-white hover:text-primary cursor-pointer transition-colors" />
                </div>
              </div>
              
              <div className="p-6 bg-white border-t border-slate-50 grid grid-cols-2 gap-4">
                 <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Experience</p>
                    <p className="text-sm font-bold text-slate-800">{trainer.experience}</p>
                 </div>
                 <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Specialization</p>
                    <p className="text-sm font-bold truncate text-slate-800">{trainer.specialization}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 bg-white overflow-hidden relative">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="What Our Tribe Says" 
          subtitle="Testimonials" 
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-primary/30 transition-all group shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                 {[...Array(5)].map((_, idx) => (
                   <Star 
                      key={idx} 
                      size={12} 
                      fill={idx < review.rating ? "var(--color-primary)" : "none"} 
                      className={idx < review.rating ? "text-primary" : "text-slate-200"} 
                   />
                 ))}
              </div>
              
              <Quote className="text-primary/10 mb-4 group-hover:text-primary transition-colors" size={32} />
              
              <p className="text-slate-500 text-sm italic mb-6 leading-relaxed font-medium">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-3 border-t border-slate-200 pt-4">
                 <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center font-bold text-white shadow-md">
                    {review.name[0]}
                 </div>
                 <div>
                    <h5 className="text-sm font-bold text-slate-800">{review.name}</h5>
                    <p className="text-[10px] uppercase tracking-widest text-primary font-bold italic">Verified Member</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Google Reviews Badge */}
        <div className="mt-16 flex flex-col items-center">
           <div className="bg-slate-50 px-8 py-4 rounded-full border border-slate-100 flex items-center gap-6 shadow-sm">
              <div className="flex items-center gap-2">
                 <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" alt="Google" className="w-5 h-5" />
                 <span className="font-bold text-slate-700">Google Rating</span>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div className="flex items-center gap-2">
                 <span className="text-2xl font-black font-display text-primary">4.9</span>
                 <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="var(--color-primary)" className="text-primary" />)}
                 </div>
                 <span className="text-slate-400 text-xs font-bold ml-2">(224 Reviews)</span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
