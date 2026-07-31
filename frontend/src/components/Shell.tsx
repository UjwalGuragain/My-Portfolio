import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaBars, FaFilePdf } from "react-icons/fa";

import { BackToTopButton } from "./BackToTopButton";
import { CursorGlow } from "./CursorGlow";
import { ScrollProgress } from "./ScrollProgress";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { apiBaseURL } from "../lib/api";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function Shell() {
  const location = useLocation();
  const { data } = usePortfolioData();
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      element?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.hash, location.pathname]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0F172A] text-white">
      <ScrollProgress />
      <CursorGlow />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-hero-radial opacity-100" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-float" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-6rem] top-[34rem] h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-float [animation-delay:1.5s]" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/#home" className="group flex items-center gap-3">
            {data.profile.avatar_url && !avatarFailed ? (
              <img
                src={data.profile.avatar_url}
                alt={data.profile.full_name}
                onError={() => setAvatarFailed(true)}
                className="h-11 w-11 rounded-2xl border border-white/10 object-cover shadow-glow"
              />
            ) : (
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 font-display text-lg font-bold text-white shadow-glow">
                <img src={data.profile.avatar_url} alt={data.profile.full_name} className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 font-display text-lg font-bold text-white shadow-glow" /></span>
            )}
            <div className="hidden sm:block">
              <p className="font-display text-sm font-bold tracking-[0.22em] text-white">UJWAL GURAGAIN</p>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Portfolio</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-2 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.href}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={data.profile.github_url} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hidden rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-white sm:inline-flex">
              <FaGithub />
            </a>
            <a href={data.profile.linkedin_url} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hidden rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:text-white sm:inline-flex">
              <FaLinkedinIn />
            </a>
            <a href={`${apiBaseURL}/resume/download/`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_16px_45px_rgba(59,130,246,0.28)] transition hover:-translate-y-0.5">
              <FaFilePdf />
              <span className="hidden sm:inline">CV</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname + location.hash}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 mt-24 border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-bold text-white">Ujwal Guragain</p>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">Crafting premium Django and React experiences that feel modern, fast, and recruiter-ready.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            {navItems.map((item) => (
              <Link key={item.label} to={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
            <a href={data.profile.github_url} target="_blank" rel="noreferrer" className="transition hover:text-white">
              GitHub
            </a>
            <a href={data.profile.linkedin_url} target="_blank" rel="noreferrer" className="transition hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="border-t border-white/5 px-4 py-4 text-center text-xs uppercase tracking-[0.28em] text-slate-500 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Ujwal Guragain. All rights reserved.
        </div>
      </footer>

      <BackToTopButton />
    </div>
  );
}
