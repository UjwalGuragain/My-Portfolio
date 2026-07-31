import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import { GlassCard } from "../components/GlassCard";
import { Seo } from "../components/Seo";
import { usePortfolioData } from "../hooks/usePortfolioData";

function getProjectNotes(title: string, slug: string, technologies: string[], description: string) {
  const stack = technologies.join(" · ");

  if (slug === "bookmyevent-event-management-system") {
    return {
      eyebrow: "Event management platform",
      summary: "A booking-first event platform focused on authentication, event discovery, booking flow, and admin control.",
      highlights: [
        "Built around event discovery, booking, and admin review flows",
        "Uses Java, JDBC, JSP, MySQL, CSS, and JavaScript for a classic full-stack structure",
        "Designed to balance public user actions with back-office management",
      ],
      buildFocus: ["Authentication and session handling", "Booking and event lifecycle", "Admin-oriented management views"],
      demoFlow: ["Open the website preview", "Walk through the booking flow", "Review the repository implementation"],
      stack,
      useCase: "Useful for showing a structured, database-backed event workflow to recruiters or clients.",
    };
  }

  if (slug === "geargo-mechanic-hiring-system") {
    return {
      eyebrow: "Mechanic hiring system",
      summary: "A service marketplace concept that streamlines mechanic discovery, customer booking, and onboarding workflows.",
      highlights: [
        "Focused on service discovery and hiring coordination between customers and mechanics",
        "Stacked with React, Node.js, MySQL, CSS, and JavaScript for a modern full-stack structure",
        "Good example of workflow-driven product logic rather than a static showcase site",
      ],
      buildFocus: ["Customer booking flow", "Mechanic onboarding and management", "Responsive service marketplace UI"],
      demoFlow: ["Open the website preview", "Inspect the booking and service flow", "Review the GitHub repository"],
      stack,
      useCase: "Shows how the project handles a practical marketplace workflow from request to coordination.",
    };
  }

  if (slug === "gym-management-system") {
    return {
      eyebrow: "Gym operations app",
      summary: "A desktop-style management system built to handle memberships, plans, attendance, and renewals in one place.",
      highlights: [
        "Built for member records, plan tracking, and administrative control",
        "Java-centered application design with a focus on structured data handling",
        "Keeps operational tasks organized for day-to-day gym management",
      ],
      buildFocus: ["Member registration workflows", "Plan and attendance tracking", "Operational admin screens"],
      demoFlow: ["Open the website preview", "Trace the membership and renewal workflows", "Inspect the Java code structure"],
      stack,
      useCase: "Useful for showing how the system keeps recurring gym operations organized and trackable.",
    };
  }

  if (slug === "inventory-management-system") {
    return {
      eyebrow: "Inventory control app",
      summary: "A database-driven inventory tracker that keeps stock data, updates, and CRUD operations tightly organized.",
      highlights: [
        "Built around real-time stock monitoring and practical CRUD workflows",
        "Python-based structure designed for clean operational tracking",
        "Suitable for demonstrating core inventory and database logic",
      ],
      buildFocus: ["Stock updates and tracking", "Database-backed CRUD flows", "Operational clarity for inventory data"],
      demoFlow: ["Open the website preview", "Check how stock management is presented", "Review the repository"],
      stack,
      useCase: "Strong for showing how a small system can still be organized around reliable data operations.",
    };
  }

  if (slug === "inso-ecommerce-website") {
    return {
      eyebrow: "Ecommerce storefront",
      summary: "A responsive watch sales website designed to highlight product presentation, browsing, and conversion-focused UI.",
      highlights: [
        "Built for product visibility, category filtering, and responsive storefront browsing",
        "Uses HTML, CSS, and JavaScript to keep the interface lightweight and direct",
        "Good example of a polished frontend-focused ecommerce layout",
      ],
      buildFocus: ["Product catalog presentation", "Category filtering and browsing", "Responsive ecommerce layout"],
      demoFlow: ["Open the website preview", "Browse the product layout and filtering behavior", "Inspect the storefront structure"],
      stack,
      useCase: "Helps demonstrate how you can build a neat, conversion-minded frontend experience.",
    };
  }

  return {
    eyebrow: "Project demo",
    summary: description,
    highlights: [
      "Built to demonstrate practical problem solving and product thinking",
      `Primary stack: ${stack}`,
      `Project title: ${title}`,
    ],
    buildFocus: ["Project structure", "Responsive presentation", "Implementation clarity"],
    demoFlow: ["Open the website preview", "Review the repository", "Scan the project notes and stack"],
    stack,
    useCase: "A concise demo page that still explains what the project is for and how it was built.",
  };
}

export default function ProjectDemoPage() {
  const { slug } = useParams();
  const { data } = usePortfolioData();

  const project = useMemo(() => data.projects.find((item) => item.slug === slug), [data.projects, slug]);
  const projectNotes = useMemo(() => (project ? getProjectNotes(project.title, project.slug, project.technologies, project.description) : null), [project]);

  if (!project || !projectNotes) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-4xl items-center justify-center px-4 py-16">
        <div className="space-y-4 text-center">
          <h1 className="font-display text-3xl font-bold text-white">Project not found</h1>
          <Link to="/#projects" className="inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-3 text-sm font-semibold text-white">
            <FaArrowLeft /> Back to projects
          </Link>
        </div>
      </div>
    );
  }

  const previewHref = project.live_url || project.github_url;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Seo title={`${project.title} | Preview`} description={project.description} canonical={`https://ujwalguragain.com.np/projects/${project.slug}/demo`} noIndex />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
          <FaArrowLeft /> Back to projects
        </Link>
        <div className="flex flex-wrap gap-3">
          <a href={project.github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
            <FaGithub /> GitHub repo
          </a>
          <a href={previewHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white">
            <FaExternalLinkAlt /> Preview
          </a>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <GlassCard className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-blue-300">{projectNotes.eyebrow}</p>
              <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{project.title}</h1>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{project.featured ? "Featured" : "Project"}</span>
          </div>

          <p className="text-sm leading-7 text-slate-300">{projectNotes.summary}</p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Features</p>
              <ul className="mt-2 space-y-2 text-sm leading-6 text-white">
                {projectNotes.buildFocus.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Tech stack</p>
              <p className="mt-2 text-sm leading-7 text-white">{projectNotes.stack}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">What it shows</p>
              <p className="mt-2 text-sm leading-7 text-white">{projectNotes.useCase}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(14,165,233,0.12),rgba(139,92,246,0.14))] p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Preview</p>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">Open in a new tab</span>
            </div>
            {project.image_url ? (
              <img src={project.image_url} alt={project.title} className="mt-4 h-64 w-full rounded-[1rem] object-cover" />
            ) : (
              <div className="mt-4 rounded-[1rem] border border-dashed border-white/10 bg-slate-950/70 p-6 text-sm leading-7 text-slate-300">
                No screenshot is attached for this project yet, so this page focuses on the live website, repository, features, and stack.
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                {technology}
              </span>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Highlights</p>
            <div className="space-y-3 text-sm leading-7 text-slate-300">
              {projectNotes.highlights.map((item) => <p key={item}>{item}</p>)}
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-300">How to preview</p>
            <div className="space-y-3 text-sm leading-7 text-slate-300">
              {projectNotes.demoFlow.map((item) => <p key={item}>{item}</p>)}
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Links</p>
            <div className="space-y-3">
              <a href={project.github_url} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
                <FaGithub /> GitHub repo
              </a>
              <a href={previewHref} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white">
                <FaExternalLinkAlt /> Preview website
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
