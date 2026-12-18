import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { ChassisShell } from "@/components/ChassisShell";
import { portfolioData } from "@/data/portfolio";

export function generateStaticParams() {
  return portfolioData.posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = portfolioData.posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <ChassisShell>
      <header className="relative col-span-1 flex flex-wrap items-center justify-between gap-4 bg-chassis px-5 py-5 pl-6 sm:px-8 sm:pl-9 md:col-span-12">
        <span
          className="absolute inset-y-0 left-0 w-1 bg-indicator"
          aria-hidden="true"
        />
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 border border-structure bg-void px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:border-indicator hover:text-signal"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-indicator" />
          All Notes
        </Link>

        <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-muted">
          <BookOpen className="h-3.5 w-3.5 text-indicator" />
          <span>{post.date}</span>
          <span>::</span>
          <span>{post.readTime}</span>
        </div>
      </header>

      <article className="col-span-1 bg-void p-6 sm:p-10 md:col-span-12">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="border border-structure bg-chassis px-2.5 py-1 text-[10px] uppercase tracking-wider text-indicator"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-4 font-sans text-2xl font-black leading-tight tracking-tight text-signal sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 border-l-2 border-indicator pl-4 text-sm leading-relaxed text-muted">
            {post.summary}
          </p>

          <div className="mt-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-sans text-lg font-bold text-signal sm:text-xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-xs leading-7 text-muted sm:text-sm"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>

      <footer className="col-span-1 flex items-center justify-between bg-chassis px-6 py-4 text-xs sm:px-8 md:col-span-12">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 font-bold uppercase tracking-widest text-muted transition-colors hover:text-signal"
        >
          <span className="text-indicator">←</span>
          Back to Writing
        </Link>
        <Link
          href="/"
          className="text-[11px] font-bold uppercase tracking-widest text-muted transition-colors hover:text-signal"
        >
          Home
        </Link>
      </footer>
    </ChassisShell>
  );
}
