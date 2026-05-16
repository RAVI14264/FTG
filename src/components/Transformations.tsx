import { motion } from "motion/react";
import { SectionTitle } from "./SectionTitle";
import { Maximize2 } from "lucide-react";

const TRANSFORMATIONS = [
  {
    name: "Alex Johnson",
    time: "6 Months",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600",
    label: "Fat Loss"
  },
  {
    name: "Sarah Miller",
    time: "4 Months",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600",
    label: "Muscle Gain"
  },
  {
    name: "Mike Ross",
    time: "12 Months",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600",
    label: "Body Recomp"
  },
  {
    name: "Elena G.",
    time: "3 Months",
    image: "https://images.unsplash.com/photo-1518611012118-296072bb5604?auto=format&fit=crop&q=80&w=600",
    label: "Strength"
  }
];

export const Transformations = () => {
  return (
    <section id="transformations" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Witness the Evolution" 
          subtitle="Transformations" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRANSFORMATIONS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-lg"
            >
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-6 left-6 right-6">
                 <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
                   {item.label}
                 </span>
                 <h4 className="text-xl font-bold font-display text-white">{item.name}</h4>
                 <p className="text-sm text-white/70">{item.time} Transformation</p>
              </div>

              <button className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100">
                <Maximize2 size={18} />
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 bg-slate-50 rounded-[3rem] p-12 border border-slate-100 relative overflow-hidden shadow-sm">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold font-display mb-6 italic text-slate-800">
                “It's not just about looking better, it's about <span className="text-primary italic">feeling unstoppable.</span>”
              </h3>
              <p className="text-slate-500 mb-8 max-w-md font-medium">
                Our members have burned a combined 50,000+ calories this month. 
                Are you ready to add yours to the count?
              </p>
              <div className="flex gap-4">
                 <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-2xl font-bold font-display text-slate-900">250kg+</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Weight Lost Total</p>
                 </div>
                 <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-2xl font-bold font-display text-primary">120%</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Strength Increase</p>
                 </div>
              </div>
            </div>
            <div className="relative group cursor-pointer justify-self-center lg:justify-self-end">
               <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-primary/10 flex items-center justify-center p-4 group-hover:border-primary/30 transition-all duration-500">
                  <div className="w-full h-full rounded-full bg-primary/5 flex items-center justify-center text-center p-8 group-hover:bg-primary/10 transition-all">
                     <div>
                        <p className="text-5xl font-black font-display text-primary mb-2">98%</p>
                        <p className="text-sm font-bold uppercase tracking-widest text-slate-600">Success Rate</p>
                     </div>
                  </div>
               </div>
               
               {/* Decorative Circles */}
               <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-3xl animate-pulse" />
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
