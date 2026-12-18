import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Terminal } from "lucide-react";
import { ChassisShell, SectionDivider } from "@/components/ChassisShell";
import { portfolioData } from "@/data/portfolio";

export default function BlogsPage() {
  const { posts, identity } = portfolioData;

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
            Writing
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted">
          <BookOpen className="h-4 w-4 text-indicator" />
          <span>{posts.length} Notes</span>
        </div>
      </header>

      <SectionDivider
        icon={<Terminal className="h-3.5 w-3.5" />}
        title="Technical Writing"
      />

      {posts.map((post, index) => {
        const num = String(index + 1).padStart(2, "0");
        return (
          <article
            key={post.slug}
            className="group relative col-span-1 overflow-hidden bg-void p-6 sm:p-8 md:col-span-12"
          >
            <span
              className="pointer-events-none absolute right-6 top-4 select-none font-sans text-5xl font-black text-chassis sm:text-7xl"
              aria-hidden="true"
            >
              {num}
            </span>

            <div className="relative z-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-wider text-muted">
                <span className="font-bold text-indicator">{post.date}</span>
                <span>::</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="mt-2 font-sans text-xl font-bold text-signal transition-colors group-hover:text-indicator sm:text-2xl">
                <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                {post.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-structure bg-chassis px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-1.5 border border-structure bg-chassis px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest text-signal transition-colors hover:border-indicator hover:text-indicator"
                >
                  Read Note
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}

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
