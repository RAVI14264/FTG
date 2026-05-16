import { motion } from "motion/react";
import { cn } from "../lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionTitle = ({ title, subtitle, align = "center", className }: SectionTitleProps) => {
  return (
    <div className={cn(
      "mb-12",
      align === "center" ? "text-center" : "text-left",
      className
    )}>
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-4"
      >
        {subtitle}
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase"
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={cn(
          "h-1 bg-primary mt-4",
          align === "center" ? "mx-auto" : "mr-auto"
        )}
      />
    </div>
  );
};
