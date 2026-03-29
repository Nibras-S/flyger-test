"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "./Container";

interface SectionWrapperProps extends HTMLMotionProps<"section"> {
  children: ReactNode;
  className?: string;
  containerSize?: "sm" | "default" | "lg" | "xl";
  noContainer?: boolean;
}

export default function SectionWrapper({
  children,
  className,
  containerSize = "default",
  noContainer = false,
  ...props
}: SectionWrapperProps) {
  const content = noContainer ? children : <Container size={containerSize}>{children}</Container>;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("py-20 relative overflow-hidden", className)}
      {...props}
    >
      {content}
    </motion.section>
  );
}
