import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0F172A]">
      <div className="relative flex flex-col items-center gap-5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, ease: "linear", duration: 1.4 }}
          className="h-20 w-20 rounded-full border border-white/10 border-t-blue-400 border-r-violet-400"
        />
        <div className="text-center">
          <p className="font-display text-2xl font-bold tracking-wide text-white">UJWAL GURAGAIN</p>
          <p className="mt-1 text-sm uppercase tracking-[0.35em] text-slate-300">Loading Portfolio</p>
        </div>
      </div>
    </div>
  );
}
