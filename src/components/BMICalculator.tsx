import React, { useState } from "react";
import { motion } from "motion/react";
import { SectionTitle } from "./SectionTitle";
import { Calculator, Info } from "lucide-react";
import { cn } from "../lib/utils";

export const BMICalculator = () => {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [message, setMessage] = useState<string>("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;

    if (w > 0 && h > 0) {
      const bmiValue = w / (h * h);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      if (bmiValue < 18.5) setMessage("Underweight");
      else if (bmiValue >= 18.5 && bmiValue < 25) setMessage("Healthy Weight");
      else if (bmiValue >= 25 && bmiValue < 30) setMessage("Overweight");
      else setMessage("Obese");
    }
  };

  return (
    <section id="bmi" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-slate-50 p-8 md:p-16 rounded-[3rem] border border-slate-100 shadow-sm relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle 
                title="Calculate Your BMI" 
                subtitle="Fitness Tracker" 
                align="left"
                className="mb-8"
              />
              <p className="text-slate-500 mb-8 leading-relaxed font-medium">
                The Body Mass Index (BMI) is a simple index of weight-for-height that is 
                commonly used to classify underweight, overweight, and obesity.
              </p>
              
              <div className="space-y-6">
                 <div className="flex gap-4 items-start bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                       <Info size={20} />
                    </div>
                    <div>
                       <h4 className="font-bold mb-1 text-slate-800">Standard BMI Ranges</h4>
                       <p className="text-xs text-slate-400 leading-loose font-medium">
                         Underweight: &lt; 18.5 <br />
                         Normal: 18.5 – 24.9 <br />
                         Overweight: 25.0 – 29.9 <br />
                         Obese: 30.0 or Higher
                       </p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-100 shadow-xl">
               <form onSubmit={calculateBMI} className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Weight (KG)</label>
                     <input 
                        type="number" 
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="e.g. 70"
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 font-bold"
                        required
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Height (CM)</label>
                     <input 
                        type="number" 
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="e.g. 175"
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-slate-900 font-bold"
                        required
                     />
                  </div>
                  
                  <button type="submit" className="btn-primary w-full py-4 flex items-center justify-center gap-2">
                     <Calculator size={18} /> Calculate Now
                  </button>
               </form>

               {bmi !== null && (
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-10 p-6 rounded-2xl bg-primary text-white text-center shadow-lg"
                 >
                    <p className="text-[10px] uppercase font-black tracking-widest mb-1 opacity-80">Your BMI Results</p>
                    <h3 className="text-5xl font-black font-display mb-2 text-white">{bmi}</h3>
                    <p className="text-lg font-bold border-t border-white/20 pt-2 inline-block px-4">{message}</p>
                 </motion.div>
               )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[150px] -z-0" />
    </section>
  );
};
