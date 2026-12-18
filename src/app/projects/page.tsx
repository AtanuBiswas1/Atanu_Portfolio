import Link from "next/link";
import { ArrowLeft, Database, FolderGit2 } from "lucide-react";
import { ChassisShell, SectionDivider } from "@/components/ChassisShell";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";
import { portfolioData } from "@/data/portfolio";

export default function ProjectsPage() {
  const { projects, identity } = portfolioData;

  return (
    <ChassisShell>
      <header className="relative col-span-1 flex flex-wrap items-center justify-between gap-4 bg-chassis px-5 py-5 pl-6 sm:px-8 sm:pl-9 md:col-span-12">
        <span
          className="absolute inset-y-0 left-0 w-1 bg-indicator"
          aria-hidden="true"
        />
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-structure bg-void px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:border-indicator hover:text-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-indicator" />
            Return
          </Link>
          <h1 className="font-sans text-xl font-black uppercase tracking-tight text-signal sm:text-2xl">
            Projects
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted">
          <FolderGit2 className="h-4 w-4 text-indicator" />
          <span>{projects.length} Projects</span>
        </div>
      </header>

      <SectionDivider
        icon={<Database className="h-3.5 w-3.5" />}
        title="All Projects"
      />

      <ProjectsArchiveClient projects={projects} />

      <footer className="col-span-1 flex items-center justify-between bg-chassis px-6 py-4 text-xs sm:px-8 md:col-span-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-bold uppercase tracking-widest text-muted transition-colors hover:text-signal"
        >
          <span className="text-indicator">←</span>
          Back home
        </Link>
        <span className="text-[10px] uppercase tracking-[0.25em] text-muted">
          {identity.name}
        </span>
      </footer>
    </ChassisShell>
  );
}
