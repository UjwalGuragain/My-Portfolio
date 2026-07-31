import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { motion } from "framer-motion";

type CommonProps = {
  tone?: "primary" | "secondary" | "ghost";
  className?: string;
};

const styles = {
  primary: "bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-[0_16px_45px_rgba(59,130,246,0.28)]",
  secondary: "border border-white/10 bg-white/5 text-white hover:bg-white/10",
  ghost: "border border-white/10 bg-transparent text-slate-200 hover:bg-white/5",
};

export function AnimatedButton({ tone = "primary", className = "", children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & CommonProps) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${styles[tone]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function AnimatedLink({ tone = "primary", className = "", children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & CommonProps) {
  return (
    <motion.a
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${styles[tone]} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}
