import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type { PortfolioData } from "@/data/portfolio";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isValidPortfolioPayload(data: unknown): data is PortfolioData {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    Boolean(candidate.identity && typeof candidate.identity === "object") &&
    Array.isArray(candidate.experiences) &&
    Array.isArray(candidate.experienceMetrics) &&
    Array.isArray(candidate.projects) &&
    Boolean(candidate.skills && typeof candidate.skills === "object") &&
    Array.isArray(candidate.education) &&
    Array.isArray(candidate.posts)
  );
}

export async function POST(req: Request) {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD is not configured. Add ADMIN_PASSWORD to .env.local (local) or Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }

  let body: { password?: string; data?: unknown };
  try {
    body = (await req.json()) as { password?: string; data?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.password || !safeEqual(body.password, configuredPassword)) {
    return NextResponse.json({ error: "Invalid admin password." }, { status: 401 });
  }

  if (!isValidPortfolioPayload(body.data)) {
    return NextResponse.json(
      { error: "Portfolio payload is missing required sections." },
      { status: 400 }
    );
  }

  const formattedJson = `${JSON.stringify(body.data, null, 2)}\n`;
  const githubToken = process.env.GITHUB_TOKEN;

  // Mode 1: Production / Vercel zero-DB persistence via GitHub Contents API commit
  if (githubToken) {
    const owner = process.env.GITHUB_OWNER || "AtanuBiswas1";
    const repo = process.env.GITHUB_REPO || "Atanu_Portfolio";
    const branch = process.env.GITHUB_BRANCH || "main";
    const filePath = "src/data/portfolio.json";
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;

    const headers = {
      Authorization: `Bearer ${githubToken}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    };

    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
      headers,
      cache: "no-store",
    });

    if (!getRes.ok) {
      const text = await getRes.text();
      return NextResponse.json(
        { error: `GitHub lookup failed (${getRes.status}): ${text}` },
        { status: 502 }
      );
    }

    const existing = (await getRes.json()) as { sha: string };
    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: "chore(portfolio): update content via /admin",
        content: Buffer.from(formattedJson, "utf8").toString("base64"),
        sha: existing.sha,
        branch,
      }),
    });

    if (!putRes.ok) {
      const text = await putRes.text();
      return NextResponse.json(
        { error: `GitHub commit failed (${putRes.status}): ${text}` },
        { status: 502 }
      );
    }

    return NextResponse.json({
      mode: "github",
      message:
        "Committed to GitHub. Vercel will automatically redeploy in ~30 seconds so every visitor sees the update.",
    });
  }

  // Mode 2: Local development disk write
  if (process.env.NODE_ENV === "development") {
    const targetPath = path.join(process.cwd(), "src", "data", "portfolio.json");
    await fs.writeFile(targetPath, formattedJson, "utf8");
    return NextResponse.json({
      mode: "local",
      message: "Saved directly to src/data/portfolio.json on localhost.",
    });
  }

  return NextResponse.json(
    {
      error:
        "GITHUB_TOKEN is not set in Vercel Environment Variables. Add GITHUB_TOKEN (repo contents write) to publish edits without a database.",
    },
    { status: 400 }
  );
}
