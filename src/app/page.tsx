import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  Database,
  FileDown,
  Globe,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  Server,
  Terminal,
} from "lucide-react";
import { ChassisShell, SectionDivider } from "@/components/ChassisShell";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  LiveRolePeriod,
  LiveTotalExperience,
} from "@/components/LiveExperience";
import { MotionCell } from "@/components/MotionCell";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const {
    identity,
    experiences,
    experienceMetrics,
    projects,
    skills,
    education,
  } = portfolioData;
  const featuredProjects = projects.filter((project) => project.featured);
  const experienceRanges = experiences.map(({ startDate, endDate }) => ({
    startDate,
    endDate,
  }));

  return (
    <ChassisShell>
      {/* Top Identity Bar */}
      <header className="animate-chassis-enter relative col-span-1 flex flex-col justify-between gap-4 bg-chassis px-5 py-5 pl-6 sm:flex-row sm:items-center sm:px-8 sm:pl-9 md:col-span-12">
        <span
          className="absolute inset-y-0 left-0 w-1 bg-indicator"
          aria-hidden="true"
        />
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <h1 className="font-sans text-xl font-bold tracking-tight text-signal sm:text-2xl">
            {identity.name}
          </h1>
          <span className="inline-flex items-center gap-2 rounded-full border border-structure bg-void px-3 py-1 text-[11px] text-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            {identity.availability}
          </span>
        </div>

        <div className="flex flex-col items-start text-xs sm:items-end">
          <span className="text-muted">
            {identity.location} ·{" "}
            <span className="text-signal">{identity.relocationNote}</span>
          </span>
          <span className="mt-0.5 font-semibold text-indicator">
            {identity.lastUpdated}
          </span>
        </div>
      </header>

      {/* Hero Split Row (8 + 4) */}
      <section
        style={{ animationDelay: "70ms" }}
        className="animate-chassis-enter col-span-1 bg-void p-6 sm:p-8 md:col-span-8 md:p-10"
      >
        <p className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-indicator">
          <span>{identity.roleLine}</span>
          <span className="animate-cursor-blink" aria-hidden="true">
            _
          </span>
        </p>

        <div className="space-y-1">
          {identity.headlineLines.map((line) => (
            <p
              key={line}
              className="font-sans text-3xl font-black leading-[1.03] tracking-tighter text-signal transition-transform duration-300 hover:translate-x-1 sm:text-4xl md:text-5xl"
            >
              {line}
            </p>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
          Software Developer with{" "}
          <span className="font-semibold text-signal">
            <LiveTotalExperience ranges={experienceRanges} variant="long" />
          </span>{" "}
          {identity.bio}
        </p>

        <div className="mt-8 flex flex-wrap gap-2.5">
          <a
            href={identity.resumeUrl}
            download="Atanu_Biswas_Resume.pdf"
            className="inline-flex items-center gap-2 border border-indicator bg-indicator px-4 py-3 text-xs font-bold uppercase tracking-widest text-void transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            <FileDown className="h-3.5 w-3.5" />
            Resume
          </a>
          <a
            href={`mailto:${identity.email}`}
            className="inline-flex items-center gap-2 border border-structure bg-chassis px-4 py-3 text-xs font-bold uppercase tracking-widest text-signal transition-all duration-200 hover:-translate-y-0.5 hover:border-indicator hover:bg-indicator hover:text-void"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </a>
          <CopyEmailButton email={identity.email} />
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-structure bg-chassis px-4 py-3 text-xs font-bold uppercase tracking-widest text-signal transition-all duration-200 hover:-translate-y-0.5 hover:border-signal hover:bg-signal hover:text-void"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={identity.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-structure bg-chassis px-4 py-3 text-xs font-bold uppercase tracking-widest text-signal transition-all duration-200 hover:-translate-y-0.5 hover:border-indicator hover:bg-indicator hover:text-void"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 border border-structure bg-chassis px-4 py-3 text-xs font-bold uppercase tracking-widest text-signal transition-all duration-200 hover:-translate-y-0.5 hover:border-indicator hover:bg-indicator hover:text-void"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Writing
          </Link>
        </div>
      </section>

      <aside
        style={{ animationDelay: "130ms" }}
        className="animate-chassis-enter col-span-1 grid grid-rows-2 gap-px bg-structure md:col-span-4"
      >
        <div className="group flex flex-col justify-center bg-chassis p-6 transition-colors duration-200 hover:bg-[#17171b] sm:p-8">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            <Server className="h-3.5 w-3.5 text-indicator transition-transform duration-300 group-hover:scale-110" />
            Primary Stack
          </div>
          <p className="mt-2.5 font-sans text-base font-bold text-signal sm:text-lg">
            {identity.primaryStack}
          </p>
        </div>

        <div className="group flex flex-col justify-center bg-chassis p-6 transition-colors duration-200 hover:bg-[#17171b] sm:p-8">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            <Cpu className="h-3.5 w-3.5 text-indicator transition-transform duration-300 group-hover:scale-110" />
            Focus
          </div>
          <p className="mt-2.5 font-sans text-base font-bold text-signal sm:text-lg">
            {identity.focus}
          </p>
        </div>
      </aside>

      {/* Experience Section (8 + 4, auto-calculates across all companies) */}
      <SectionDivider
        icon={<Terminal className="h-3.5 w-3.5" />}
        title="Professional Experience"
      />

      <div className="col-span-1 grid grid-cols-1 gap-px bg-structure md:col-span-8">
        {experiences.map((exp, expIdx) => (
          <article
            key={`${exp.organization}-${exp.startDate}`}
            className="group relative bg-void p-6 sm:p-8"
          >
            <span
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-indicator transition-transform duration-300 group-hover:scale-x-100"
              aria-hidden="true"
            />
            <MotionCell delayMs={expIdx * 70}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-sans text-lg font-bold text-signal transition-colors group-hover:text-indicator sm:text-xl">
                    {exp.organization}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-indicator">
                    {exp.role} ·{" "}
                    <span className="text-muted">{exp.location}</span>
                  </p>
                </div>
                <span className="border border-structure bg-chassis px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  <LiveRolePeriod
                    startDate={exp.startDate}
                    endDate={exp.endDate}
                  />
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-[13px]"
                  >
                    <span className="mt-0.5 text-indicator" aria-hidden="true">
                      ➜
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MotionCell>
          </article>
        ))}
      </div>

      <aside className="col-span-1 grid grid-rows-3 gap-px bg-structure md:col-span-4">
        <div className="flex flex-col justify-center bg-chassis px-6 py-5 transition-colors duration-200 hover:bg-[#17171b]">
          <MotionCell>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
              TOTAL EXPERIENCE
            </span>
            <p className="mt-1 font-sans text-lg font-black text-indicator">
              <LiveTotalExperience ranges={experienceRanges} variant="short" />
            </p>
            <p className="mt-0.5 text-xs text-muted">
              Auto-calculated across {experiences.length}{" "}
              {experiences.length === 1 ? "company" : "companies"}
            </p>
          </MotionCell>
        </div>

        {experienceMetrics.map((metric, idx) => (
          <div
            key={metric.label}
            className="flex flex-col justify-center bg-chassis px-6 py-5 transition-colors duration-200 hover:bg-[#17171b]"
          >
            <MotionCell delayMs={(idx + 1) * 70}>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                {metric.label}
              </span>
              <p className="mt-1 font-sans text-lg font-black text-indicator">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-muted">{metric.detail}</p>
            </MotionCell>
          </div>
        ))}
      </aside>

      {/* Featured Projects Section */}
      <SectionDivider
        icon={<Database className="h-3.5 w-3.5" />}
        title="Featured Projects"
        rightSlot={
          <Link
            href="/projects"
            className="group/all inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:text-signal"
          >
            View All ({projects.length})
            <span className="text-indicator transition-transform duration-200 group-hover/all:translate-x-0.5">
              →
            </span>
          </Link>
        }
      />

      {featuredProjects.map((project, idx) => (
        <article
          key={project.slug}
          className="group relative col-span-1 bg-void p-6 transition-colors duration-200 hover:bg-[#0c0c0e] sm:p-8 md:col-span-6"
        >
          <span
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-indicator transition-transform duration-300 group-hover:scale-x-100"
            aria-hidden="true"
          />
          <MotionCell
            delayMs={(idx % 2) * 80}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-lg font-bold text-signal transition-colors group-hover:text-indicator">
                    {project.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={`${project.slug}-${metric.label}`}
                        className="border border-structure bg-chassis px-2 py-0.5 text-[10px] uppercase tracking-wider"
                      >
                        <span className="text-muted">{metric.label}: </span>
                        <span className="font-bold text-indicator">
                          {metric.value}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                      rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
                      aria-label={`${project.title} Live Demo`}
                      className="group/btn inline-flex items-center gap-1.5 border border-structure bg-chassis px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-signal transition-colors hover:border-indicator hover:bg-indicator hover:text-void"
                    >
                      <Globe className="h-3.5 w-3.5 text-indicator transition-colors group-hover/btn:text-void" />
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} Source Code`}
                    className="group/btn inline-flex items-center gap-1.5 border border-structure bg-chassis px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider text-muted transition-colors hover:border-signal hover:text-signal"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Code</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted sm:text-[13px]">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-structure bg-chassis px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted transition-colors hover:border-indicator hover:text-signal"
                >
                  {tag}
                </span>
              ))}
            </div>
          </MotionCell>
        </article>
      ))}

      {/* Technical Skills Section */}
      <SectionDivider
        icon={<Cpu className="h-3.5 w-3.5" />}
        title="Technical Skills"
      />

      {skills.primaryColumns.map((column, colIdx) => (
        <section
          key={column.title}
          className="col-span-1 bg-void p-6 sm:p-8 md:col-span-4"
        >
          <MotionCell delayMs={colIdx * 80}>
            <div className="flex items-center justify-between border-b border-structure pb-2.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-signal">
                {column.title}
              </h3>
              <span className="text-xs font-bold text-indicator">
                {column.items.length}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {column.items.map((item) => (
                <div
                  key={item}
                  className="cursor-crosshair border border-structure bg-chassis px-2.5 py-2.5 text-center text-xs font-semibold text-signal transition-all duration-200 hover:-translate-y-0.5 hover:border-indicator hover:text-white"
                >
                  {item}
                </div>
              ))}
            </div>
          </MotionCell>
        </section>
      ))}

      <section className="col-span-1 bg-void p-6 sm:p-8 md:col-span-4">
        <MotionCell delayMs={160}>
          <div className="flex items-center justify-between border-b border-structure pb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-signal">
              {skills.specialized.title}
            </h3>
            <span className="text-xs font-bold text-indicator">
              {skills.specialized.items.length}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {skills.specialized.items.map((item) => (
              <span
                key={item}
                className="border border-structure bg-chassis px-3 py-1.5 text-[11px] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-indicator hover:text-signal"
              >
                {item}
              </span>
            ))}
          </div>
        </MotionCell>
      </section>

      {/* Education Section */}
      <SectionDivider
        icon={<GraduationCap className="h-3.5 w-3.5" />}
        title="Education"
      />

      {education.map((edu, idx) => (
        <article
          key={edu.degree}
          className="group relative col-span-1 bg-void p-6 sm:p-8 md:col-span-6"
        >
          <span
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-indicator transition-transform duration-300 group-hover:scale-x-100"
            aria-hidden="true"
          />
          <MotionCell
            delayMs={idx * 80}
            className="flex h-full flex-col justify-between gap-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-sans text-base font-bold text-signal transition-colors group-hover:text-indicator sm:text-lg">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {edu.institution}, {edu.university}
                </p>
              </div>
              <span className="border border-structure bg-chassis px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                {edu.period}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-structure pt-3 text-xs">
              <span className="font-bold text-indicator">{edu.cgpa}</span>
              <span className="text-muted">{edu.location}</span>
            </div>
          </MotionCell>
        </article>
      ))}

      {/* Footer / Direct Contact Bar */}
      <footer className="col-span-1 flex flex-col justify-between gap-4 bg-chassis px-6 py-5 sm:flex-row sm:items-center sm:px-8 md:col-span-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
          <a
            href={`mailto:${identity.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-signal"
          >
            <Mail className="h-3.5 w-3.5 text-indicator" />
            {identity.email}
          </a>
          <a
            href={`tel:${identity.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-signal"
          >
            <Phone className="h-3.5 w-3.5 text-indicator" />
            {identity.phone}
          </a>
          <a
            href={identity.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-signal"
          >
            <Linkedin className="h-3.5 w-3.5 text-indicator" />
            LinkedIn
          </a>
        </div>

        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-muted">
          <Link
            href="/admin"
            className="transition-colors hover:text-indicator"
          >
            Admin
          </Link>
          <span>·</span>
          <span>
            {identity.name} · {identity.lastUpdated}
          </span>
        </div>
      </footer>
    </ChassisShell>
  );
}
