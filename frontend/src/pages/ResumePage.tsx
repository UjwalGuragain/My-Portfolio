import { FaDownload, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

import { AnimatedButton, AnimatedLink } from "../components/AnimatedButton";
import { GlassCard } from "../components/GlassCard";
import { Seo } from "../components/Seo";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { apiBaseURL } from "../lib/api";

export default function ResumePage() {
  const { data } = usePortfolioData();
  const viewUrl = data.resume?.view_url || `${apiBaseURL}/resume/view/`;
  const downloadUrl = data.resume?.download_url || `${apiBaseURL}/resume/download/`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Seo title="Resume | Ujwal Guragain" description="Embedded resume viewer and secure PDF download for Ujwal Guragain." canonical="https://ujwalguragain.com.np/resume" noIndex />

      <div className="mb-6 flex items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
          <FaHome /> Back home
        </Link>
        <a href={downloadUrl} target="_blank" rel="noreferrer">
          <AnimatedButton><FaDownload /> Download CV</AnimatedButton>
        </a>
      </div>

      <GlassCard className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-300">Resume Viewer</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white">Open CV in a secure embedded PDF viewer</h1>
          </div>
          <AnimatedLink tone="secondary" href={downloadUrl} target="_blank" rel="noreferrer">
            Download CV
          </AnimatedLink>
        </div>
        <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-slate-950/80">
          <iframe title="Resume PDF viewer" src={viewUrl} className="h-[80vh] w-full bg-white" />
        </div>
      </GlassCard>
    </div>
  );
}
