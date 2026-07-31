import type { HTMLAttributes } from "react";

export function GlassCard({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-glow backdrop-blur-xl ${className}`} {...props} />;
}
