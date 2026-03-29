"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
  delay?: number;
}

export default function ServiceCard({
  icon,
  title,
  description,
  className,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className={cn(
        "glass-card p-6 md:p-8 transition-all duration-300 group cursor-pointer",
        "hover:bg-dark-card/80 hover:border-gold/30 hover:-translate-y-1 hover:shadow-card-hover",
        className
      )}
    >
      <div className="service-icon mb-5 group-hover:border-gold/40 transition-colors">
        {icon}
      </div>
      
      <h3 className="text-lg md:text-xl font-semibold text-white mb-3 group-hover:text-gold transition-colors">
        {title}
      </h3>
      
      <p className="text-slate-400 text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
