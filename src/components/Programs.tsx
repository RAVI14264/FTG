import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { PROGRAMS } from "../constants";
import { SectionTitle } from "./SectionTitle";

export const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Elite Training Programs" 
          subtitle="What We Offer" 
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((program, i) => {
            // @ts-ignore
            const Icon = Icons[program.icon];
            
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative h-full"
              >
                <div className="bg-white p-8 rounded-3xl h-full border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500 overflow-hidden">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                    <Icon className="text-primary group-hover:text-white transition-colors" size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold font-display mb-3 text-slate-800 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600 transition-colors">
                    {program.description}
                  </p>
                  
                  <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    Explore Program <Icons.ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
