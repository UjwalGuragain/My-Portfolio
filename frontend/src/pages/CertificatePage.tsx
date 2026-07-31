import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaExternalLinkAlt, FaFileImage } from "react-icons/fa";

import { GlassCard } from "../components/GlassCard";
import { Seo } from "../components/Seo";
import { usePortfolioData } from "../hooks/usePortfolioData";

export default function CertificatePage() {
  const { certificateId } = useParams();
  const { data } = usePortfolioData();

  const certificate = useMemo(() => data.certificates.find((item) => String(item.id) === certificateId), [certificateId, data.certificates]);

  if (!certificate) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-4xl items-center justify-center px-4 py-16">
        <div className="space-y-4 text-center">
          <h1 className="font-display text-3xl font-bold text-white">Certificate not found</h1>
          <Link to="/#certificates" className="inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-3 text-sm font-semibold text-white">
            <FaArrowLeft /> Back to certificates
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Seo title={`${certificate.title} | Certificate`} description={certificate.description || certificate.title} canonical={`https://ujwalguragain.com.np/certificates/${certificate.id}`} noIndex />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link to="/#certificates" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
          <FaArrowLeft /> Back to certificates
        </Link>
        {certificate.credential_url ? (
          <a href={certificate.credential_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white">
            <FaExternalLinkAlt /> Open credential
          </a>
        ) : null}
      </div>

      <GlassCard className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-4">
          <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.2),transparent_35%),linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,41,59,0.98))] p-6">
            {certificate.image_url ? (
              <img src={certificate.image_url} alt={certificate.title} className="h-full w-full rounded-[1rem] object-cover" />
            ) : (
              <div className="flex h-full flex-col justify-between rounded-[1rem] border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.3em] text-blue-300">Certificate</span>
                  <FaFileImage className="text-slate-300" />
                </div>
                <div className="space-y-3 text-center">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Preview</p>
                  <h1 className="font-display text-3xl font-bold text-white">{certificate.title}</h1>
                  <p className="text-sm text-slate-300">{certificate.issuer}</p>
                </div>
                <p className="text-center text-xs uppercase tracking-[0.28em] text-slate-500">Thumbnail only. Upload certificate image or PDF for a full preview.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Certificate view</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white">{certificate.title}</h1>
            <p className="mt-2 text-sm text-slate-400">{certificate.issuer} · {certificate.issued_on}</p>
          </div>
          <p className="text-sm leading-7 text-slate-300">{certificate.description}</p>
          <div className="flex flex-wrap gap-3">
            {certificate.credential_url ? (
              <a href={certificate.credential_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white">
                <FaExternalLinkAlt /> View certificate
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300">
                <FaExternalLinkAlt /> Certificate link not uploaded
              </span>
            )}
            <Link to="/#contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
              Ask for credential file
            </Link>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
