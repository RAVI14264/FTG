import { motion } from "motion/react";
import { Check, Star } from "lucide-react";
import { MEMBERSHIPS } from "../constants";
import { SectionTitle } from "./SectionTitle";
import { cn } from "../lib/utils";

export const Memberships = () => {
  return (
    <section id="memberships" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Choose Your Membership Plan" 
          subtitle="Simple Pricing" 
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {MEMBERSHIPS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative group",
                plan.popular ? "z-10" : "z-0"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] uppercase font-black tracking-widest px-4 py-1 rounded-full z-20 shadow-lg">
                  Most Popular
                </div>
              )}

              <div className={cn(
                "h-full p-10 rounded-[32px] transition-all duration-500 flex flex-col",
                plan.popular 
                  ? "bg-primary text-white shadow-[0_20px_40px_rgba(37,99,235,0.2)] scale-105" 
                  : "bg-slate-50 backdrop-blur-xl border border-slate-100 hover:border-primary/20 shadow-sm"
              )}>
                <div className="mb-8">
                  <div className={cn(
                    "text-[10px] font-black uppercase tracking-[0.2em] mb-1",
                    plan.popular ? "text-white/60" : "text-slate-400"
                  )}>{plan.name}</div>
                  <div className="flex items-baseline gap-1 italic">
                    <span className={cn("text-4xl font-black tracking-tighter", plan.popular ? "text-white" : "text-slate-900")}>{plan.price}</span>
                    <span className={cn("text-xs font-bold", plan.popular ? "text-white/60" : "text-slate-400")}>{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 text-xs font-bold uppercase tracking-tight">
                      <div className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                        plan.popular ? "bg-white/10 text-white" : "bg-primary/10 text-primary"
                      )}>
                        <Check size={12} strokeWidth={4} />
                      </div>
                      <span className={plan.popular ? "text-white/80" : "text-slate-600"}>{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={cn(
                  "w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all active:scale-95",
                  plan.popular 
                    ? "bg-white text-primary hover:bg-white/90 shadow-lg" 
                    : "bg-primary text-white hover:bg-primary/90 shadow-md"
                )}>
                  Choose Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <p className="text-center mt-12 text-slate-300 text-sm italic">
          * Terms & conditions apply. Free trial available for new members.
        </p>
      </div>
    </section>
  );
};
