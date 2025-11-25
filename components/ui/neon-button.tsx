"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "cyan" | "purple" | "pink" | "yellow";
  size?: "sm" | "md" | "lg";
}

export function NeonButton({ 
  children, 
  onClick, 
  className,
  variant = "cyan",
  size = "md"
}: NeonButtonProps) {
  const variants = {
    cyan: "bg-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:shadow-[0_0_40px_rgba(34,211,238,0.8)] border-cyan-400",
    purple: "bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_rgba(168,85,247,0.8)] border-purple-400",
    pink: "bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.5)] hover:shadow-[0_0_40px_rgba(236,72,153,0.8)] border-pink-400",
    yellow: "bg-yellow-500 shadow-[0_0_20px_rgba(250,204,21,0.5)] hover:shadow-[0_0_40px_rgba(250,204,21,0.8)] border-yellow-400",
  };

  const sizes = {
    sm: "px-6 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg",
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative overflow-hidden rounded-full font-bold text-white",
        "border-2 transition-all duration-300",
        "uppercase tracking-wider",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {/* Animated shimmer */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 1,
        }}
      />
      
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
