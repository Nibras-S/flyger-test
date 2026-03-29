"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  label,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "mb-12 md:mb-16",
        centered && "text-center",
        className
      )}
    >
      {label && (
        <span className="inline-block text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          {label}
        </span>
      )}
      
      <h2 className="heading-lg text-white mb-4">
        {title}
      </h2>
      
      {centered && (
        <div className={cn("divider-gold mb-6", centered && "mx-auto")} />
      )}
      
      {subtitle && (
        <p className="text-slate-400 body-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
