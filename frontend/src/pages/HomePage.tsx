import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCode, FaDownload, FaEnvelope, FaExternalLinkAlt, FaGithub, FaLinkedinIn, FaMapMarkerAlt, FaPaperPlane, FaPlay, FaSearch, FaChevronRight } from "react-icons/fa";

import { AnimatedButton, AnimatedLink } from "../components/AnimatedButton";
import { GlassCard } from "../components/GlassCard";
import { Seo } from "../components/Seo";
import { SectionHeading } from "../components/SectionHeading";
import { usePortfolioData } from "../hooks/usePortfolioData";
import { useTypingText } from "../hooks/useTypingText";
import { api, apiBaseURL } from "../lib/api";
import { fallbackData } from "../data/fallback";
import { useToast } from "../components/Toast";

function AnimatedCounter({ value, suffix }: { value: number; suffix?: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    const duration = 1200;
    const start = performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCurrent(Math.floor(value * progress));
      if (progress < 1) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return <span>{current}{suffix || ""}</span>;
}

export default function HomePage() {
  const { data } = usePortfolioData();
  const { pushToast } = useToast();
  const [projectQuery, setProjectQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const profile = data.profile ?? fallbackData.profile;

  const roles = profile.hero_roles.length ? profile.hero_roles : fallbackData.profile.hero_roles;
  const typing = useTypingText(roles, 95, 1200);
  const resumeViewUrl = data.resume?.view_url || `${apiBaseURL}/resume/view/`;
  const resumeDownloadUrl = data.resume?.download_url || `${apiBaseURL}/resume/download/`;

  const techFilters = useMemo(() => {
    const tags = new Set<string>(["All"]);
    data.projects.forEach((project) => project.technologies.forEach((tech) => tags.add(tech)));
    return Array.from(tags);
  }, [data.projects]);

  const filteredProjects = useMemo(() => {
    const query = projectQuery.trim().toLowerCase();
    return data.projects.filter((project) => {
      const matchesFilter = activeFilter === "All" || project.technologies.includes(activeFilter);
      const matchesQuery = !query || [project.title, project.description, ...project.technologies].join(" ").toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, data.projects, projectQuery]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (name.length < 2 || subject.length < 3 || message.length < 20 || !email.includes("@")) {
      pushToast({ title: "Please check the form", description: "All fields need valid values before sending.", tone: "error" });
      setSubmitting(false);
      return;
    }

    try {
      await api.post("/contact/", { name, email, subject, message });
      setFormState({ name: "", email: "", subject: "", message: "" });
      pushToast({ title: "Message sent", description: "I will get back to you as soon as possible.", tone: "success" });
    } catch {
      pushToast({ title: "Submission failed", description: "The backend could not save your message right now.", tone: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Seo
        title={profile.site_title}
        description={profile.meta_description}
        canonical="https://ujwalguragain.com.np"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.full_name,
          jobTitle: profile.headline,
          url: "https://ujwalguragain.com.np",
          sameAs: [profile.github_url, profile.linkedin_url].filter(Boolean),
        }}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <section id="home" className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-12 shadow-glow backdrop-blur-xl sm:px-8 lg:px-10 lg:py-16">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.16),transparent_30%)]" />
          <div className="relative grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
              <div className="space-y-5">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-300">Hello</p>
                <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
                  I&apos;m <span className="bg-gradient-to-r from-white via-blue-100 to-violet-200 bg-clip-text text-transparent">{profile.full_name}</span>
                </h1>
                <div className="flex min-h-[3.5rem] items-center gap-3 text-2xl font-semibold text-slate-200 sm:text-3xl">
                  <span>{typing}</span>
                  <span className="animate-pulse text-blue-300">|</span>
                </div>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{profile.bio}</p>
                <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {profile.availability}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <AnimatedLink tone="primary" href="#projects"><FaArrowRight /> View Projects</AnimatedLink>
                <AnimatedLink tone="secondary" href="#contact"><FaPaperPlane /> Contact Me</AnimatedLink>
                <a href={resumeDownloadUrl} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" target="_blank" rel="noreferrer">
                  <FaDownload /> Download CV
                </a>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">React 19</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Django REST</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">PostgreSQL</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Awwwards-style UI</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative mx-auto w-full max-w-[30rem]">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-blue-500/30 via-violet-500/20 to-cyan-400/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-5 shadow-glow backdrop-blur-xl">
                <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_45%),linear-gradient(160deg,rgba(15,23,42,0.9),rgba(30,41,59,0.95))]">
                  {profile.avatar_url ? (
                    <img src={profile.avatar_url} alt={profile.full_name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full flex-col justify-between p-7">
                      <div className="flex justify-end">
                        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">Open to Work</span>
                      </div>
                      <div className="space-y-6">
                        <div className="mx-auto grid h-52 w-52 place-items-center rounded-full border border-white/10 bg-white/5 shadow-[0_0_120px_rgba(59,130,246,0.16)]">
                          <div className="grid h-44 w-44 place-items-center rounded-full bg-gradient-to-br from-blue-500 via-slate-900 to-violet-500 text-5xl font-extrabold text-white">
                            UG
                          </div>
                        </div>
                        <div className="space-y-3 text-center">
                          <h2 className="font-display text-3xl font-bold text-white">Ujwal Guragain</h2>
                          <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Premium Python & Django Engineer</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center text-xs text-slate-300">React</div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center text-xs text-slate-300">Django</div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center text-xs text-slate-300">PostgreSQL</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeading eyebrow="About" title="Designed for clarity, speed, and recruiter confidence" description="A polished full stack profile should feel sharp at a glance and still reveal depth on scroll. This section pairs a concise story with education, goals, and timeline context." />
            <GlassCard className="space-y-5">
              <p className="leading-8 text-slate-300">{profile.bio}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-blue-300">Education</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                    {profile.education_items.map((item) => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-violet-300">Career Goals</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                    {profile.career_goals.map((item) => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="space-y-4">
            {data.experiences.map((experience, index) => (
              <motion.div key={experience.id} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.08 }} className="relative pl-8">
                <span className="absolute left-[0.38rem] top-4 h-full w-px bg-gradient-to-b from-blue-400 via-violet-400 to-transparent" />
                <span className="absolute left-0 top-4 h-3.5 w-3.5 rounded-full border border-blue-300 bg-[#0F172A] shadow-[0_0_0_6px_rgba(59,130,246,0.14)]" />
                <GlassCard className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{experience.title}</h3>
                      <p className="text-sm text-blue-300">{experience.company}</p>
                    </div>
                    <p className="text-sm text-slate-400">{experience.start_date} - {experience.currently_working ? "Present" : experience.end_date}</p>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{experience.summary}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="skills" className="space-y-8">
          <SectionHeading eyebrow="Skills" title="Backend, frontend, and deployment" description="Skill cards are short and easy to scan." />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {data.skills.map((skill, index) => (
              <motion.div key={skill.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.03 }} whileHover={{ y: -6 }}>
                <GlassCard className="group h-full space-y-4 transition duration-300 hover:border-blue-400/30 hover:bg-white/[0.07]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                      <p className="text-sm text-slate-400">{skill.category}</p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{skill.proficiency}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.proficiency}%` }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease: "easeOut" }} className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{skill.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-8">
          <SectionHeading eyebrow="Projects" title="Projects" description="Search by technology or keyword." />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-xl">
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={projectQuery} onChange={(event) => setProjectQuery(event.target.value)} placeholder="Search projects, tech, or outcomes..." className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50" />
            </div>
            <div className="flex flex-wrap gap-2">
              {techFilters.map((tag) => (
                <button key={tag} onClick={() => setActiveFilter(tag)} className={`rounded-full border px-4 py-2 text-sm transition ${activeFilter === tag ? "border-blue-400/40 bg-blue-500/15 text-white" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article key={project.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} whileHover={{ y: -8, rotateX: 3, rotateY: -3 }} style={{ transformStyle: "preserve-3d" }} className="group overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.05] shadow-glow backdrop-blur-xl">
                <div className="relative aspect-[16/9] overflow-hidden">
                  {project.image_url ? (
                    <img src={project.image_url} alt={project.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="flex h-full items-end bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.25),transparent_35%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.96))] p-6">
                      <div className="space-y-3">
                        <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Featured Project</p>
                        <p className="max-w-md text-sm leading-6 text-slate-300">Project preview.</p>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-70" />
                  <div className="absolute inset-0 flex items-end p-6 opacity-0 transition duration-300 group-hover:opacity-100">
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-xs text-white backdrop-blur-xl"> <FaCode /> Hover Overlay Active</div>
                  </div>
                </div>
                <div className="space-y-5 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{project.description}</p>
                    </div>
                    {project.featured ? <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">Featured</span> : null}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{technology}</span>)}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {project.github_url ? (
                      <a href={project.github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"><FaGithub /> GitHub</a>
                    ) : null}
                    <Link to={`/projects/${project.slug}/demo`} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white"><FaExternalLinkAlt /> Preview</Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="services" className="space-y-8">
          <SectionHeading eyebrow="Services" title="Services" description="What I can build." />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.services.map((service, index) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.04 }} whileHover={{ y: -6 }}>
                <GlassCard className="h-full space-y-3 transition hover:border-violet-400/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200">
                    <FaChevronRight />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  <p className="text-sm leading-6 text-slate-300">{service.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="experience" className="space-y-8">
          <SectionHeading eyebrow="Experience" title="Experience" description="Roles and project history." />
          <div className="space-y-4">
            {data.experiences.map((experience, index) => (
              <motion.div key={experience.id} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.05 }}>
                <GlassCard className="space-y-4 border-l-4 border-l-blue-400">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{experience.title}</h3>
                      <p className="text-sm text-blue-300">{experience.company}</p>
                    </div>
                    <div className="text-sm text-slate-400">{experience.start_date} - {experience.currently_working ? "Present" : experience.end_date}</div>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{experience.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {experience.highlights.map((highlight) => <span key={highlight} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{highlight}</span>)}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="achievements" className="space-y-8">
          <SectionHeading eyebrow="Achievements" title="Achievements" description="Quick stats." />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {data.achievements.map((achievement, index) => (
              <motion.div key={achievement.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.05 }}>
                <GlassCard className="text-center">
                  <p className="font-display text-4xl font-bold text-white sm:text-5xl"><AnimatedCounter value={achievement.value} suffix={achievement.suffix} /></p>
                  <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-400">{achievement.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="certificates" className="space-y-8">
          <SectionHeading eyebrow="Certificates" title="Certificates" description="Selected credentials." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.certificates.map((certificate, index) => (
              <motion.article key={certificate.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.04 }} whileHover={{ y: -6 }}>
                <GlassCard className="h-full space-y-4">
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_45%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,41,59,0.96))]">
                    {certificate.image_url ? (
                      <img src={certificate.image_url} alt={certificate.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-center">
                        <div className="space-y-2">
                          <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Thumbnail</p>
                          <p className="text-lg font-semibold text-white">{certificate.title}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{certificate.title}</h3>
                    <p className="mt-1 text-sm text-blue-300">{certificate.issuer} · {certificate.issued_on}</p>
                  </div>
                  <p className="text-sm leading-6 text-slate-300">{certificate.description}</p>
                  <Link to={`/certificates/${certificate.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-blue-300">
                    <FaExternalLinkAlt /> View Certificate
                  </Link>
                </GlassCard>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="resume" className="space-y-8">
          <SectionHeading eyebrow="Resume" title="Resume" description={profile.resume_note} />
          <GlassCard className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <a href="/resume" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white"><FaPlay /> View CV</a>
              <a href={resumeDownloadUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"><FaDownload /> Download CV</a>
            </div>
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
              <iframe title="Resume viewer" src={resumeViewUrl} className="h-[36rem] w-full bg-white" />
            </div>
          </GlassCard>
        </section>

        <section id="contact" className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionHeading eyebrow="Contact" title="Contact" description="Send a message or use the links below." />
            <div className="space-y-4">
              <GlassCard className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-blue-300"><FaEnvelope /></div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Email</p>
                  <a href={`mailto:${profile.email}`} className="text-white transition hover:text-blue-300">{profile.email}</a>
                </div>
              </GlassCard>
              <GlassCard className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-blue-300"><FaGithub /></div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">GitHub</p>
                  <a href={profile.github_url} target="_blank" rel="noreferrer" className="text-white transition hover:text-blue-300">{profile.github_url}</a>
                </div>
              </GlassCard>
              <GlassCard className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-blue-300"><FaLinkedinIn /></div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">LinkedIn</p>
                  <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="text-white transition hover:text-blue-300">{profile.linkedin_url}</a>
                </div>
              </GlassCard>
              <GlassCard className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-blue-300"><FaMapMarkerAlt /></div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Location</p>
                  <p className="text-white">{profile.location}</p>
                </div>
              </GlassCard>
            </div>
          </div>

          <GlassCard className="space-y-5">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <input value={formState.name} onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))} placeholder="Name" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50" />
                <input value={formState.email} onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))} placeholder="Email" type="email" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50" />
              </div>
              <input value={formState.subject} onChange={(event) => setFormState((current) => ({ ...current, subject: event.target.value }))} placeholder="Subject" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50" />
              <textarea value={formState.message} onChange={(event) => setFormState((current) => ({ ...current, message: event.target.value }))} placeholder="Message" rows={6} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400/50" />
              <AnimatedButton type="submit" className="w-full sm:w-auto" disabled={submitting}>
                <FaPaperPlane /> {submitting ? "Sending..." : "Send Message"}
              </AnimatedButton>
            </form>
          </GlassCard>
        </section>
      </div>
    </>
  );
}
