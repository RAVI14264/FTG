import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Users, Trophy } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const FEATURES = [
  {
    icon: <ShieldCheck className="text-primary" />,
    title: "Advanced Equipment",
    desc: "Imported high-end machinery for every muscle group."
  },
  {
    icon: <Users className="text-primary" />,
    title: "Professional Trainers",
    desc: "Certified experts dedicated to your fitness goals."
  },
  {
    icon: <Trophy className="text-primary" />,
    title: "Proven Results",
    desc: "Thousands of successful body transformations."
  },
  {
    icon: <CheckCircle2 className="text-primary" />,
    title: "Nutrition Support",
    desc: "Custom diet plans tailored to your lifestyle."
  }
];

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=400" 
                  alt="Gym training" 
                  className="rounded-2xl border border-slate-100 shadow-xl w-full"
                />
                <div className="bg-primary p-8 rounded-2xl text-center shadow-lg">
                   <h4 className="text-4xl font-bold font-display text-white">15+</h4>
                   <p className="text-sm font-semibold uppercase tracking-wider text-white/80">Years EXP</p>
                </div>
              </div>
              <div className="pt-8 space-y-4">
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                   <h4 className="text-4xl font-bold font-display text-primary">50+</h4>
                   <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Equipments</p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400" 
                  alt="Weights" 
                  className="rounded-2xl border border-slate-100 shadow-xl w-full"
                />
              </div>
            </div>
            
            {/* Gradient Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full" />
          </motion.div>

          <div>
            <SectionTitle 
              title="We Are Dedicated to Your Fitness Journey" 
              subtitle="Why Fitness Track?"
              align="left"
              className="mb-8"
            />
            <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">
              Fitness Track Gym is more than just a place to sweat. It's a sanctuary for those 
              who seek excellence. Located in the heart of Vadodara, we provide a premium 
              atmosphere where motivation meets professional guidance.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {FEATURES.map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    {feature.icon}
                  </div>
                  <div>
                    <h5 className="text-lg font-bold mb-1 text-slate-800">{feature.title}</h5>
                    <p className="text-sm text-slate-400 font-medium">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.5 }}
               className="mt-12"
            >
              <button className="btn-primary">Learn More About Us</button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
