import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, Instagram, ExternalLink } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const FAQS = [
  {
    q: "Is there a free trial before joining?",
    a: "Yes! We offer a 1-day free trial for all residents of Vadodara to experience our facilities and coaching firsthand."
  },
  {
    q: "What are the operating hours?",
    a: "We are open daily from 6:00 AM to 10:00 PM. On Sundays, we operate from 8:00 AM to 12:00 PM."
  },
  {
    q: "Do you provide personal training?",
    a: "Absolutely. We have a team of certified personal trainers specializing in weight loss, bodybuilding, and sports performance."
  },
  {
    q: "Is diet consultation included in memberships?",
    a: "Yes, our Quarterly and Annual plans include monthly body composition analysis and basic nutrition guidance."
  },
  {
    q: "Can I pause my membership?",
    a: "Annual members can pause their memberships for up to 30 days once a year for travel or medical reasons."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionTitle 
          title="Frequently Asked Questions" 
          subtitle="Helping You Start" 
        />

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className="bg-slate-50 p-6 rounded-2xl border border-slate-100 cursor-pointer hover:border-primary/20 transition-all shadow-sm"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold font-display text-slate-800">{faq.q}</h4>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                  {openIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </div>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-slate-500 text-sm leading-relaxed border-t border-slate-200 mt-4 font-medium">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const InstagramGallery = () => {
  const photos = [
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1518611012118-296072bb5604?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1517438476312-10d79c67750d?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1491756544190-c7160939931b?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-primary font-black uppercase tracking-widest text-[10px] mb-2">Social Feed</p>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-slate-900">Follow Our Journey</h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-slate-400 hover:text-primary font-bold uppercase tracking-widest text-xs transition-colors">
            <Instagram size={18} /> @fitnesstrackvadodara <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm"
            >
              <img src={photo} alt={`Gym post ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <Instagram className="text-white" size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
