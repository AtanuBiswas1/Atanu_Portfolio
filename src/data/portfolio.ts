import type { ExperienceRange } from "@/lib/experience";

export interface ExperienceItem extends ExperienceRange {
  organization: string;
  role: string;
  location: string;
  highlights: string[];
}

export interface ExperienceMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EducationItem {
  institution: string;
  university: string;
  degree: string;
  cgpa: string;
  period: string;
  location: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectCategory = "Systems & AI" | "Full-Stack" | "Platform";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  metrics: ProjectMetric[];
  tags: string[];
  featured: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  summary: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface PortfolioData {
  identity: {
    name: string;
    roleLine: string;
    availability: string;
    location: string;
    relocationNote: string;
    lastUpdated: string;
    headlineLines: [string, string, string];
    bio: string;
    primaryStack: string;
    focus: string;
    email: string;
    phone: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  experiences: ExperienceItem[];
  experienceMetrics: ExperienceMetric[];
  projects: ProjectItem[];
  skills: {
    primaryColumns: {
      title: string;
      items: string[];
    }[];
    specialized: {
      title: string;
      items: string[];
    };
  };
  education: EducationItem[];
  posts: BlogPost[];
}

/**
 * Centralized portfolio data for Atanu Biswas.
 * Add new companies to `experiences` with `startDate: "YYYY-MM"` and `endDate: "YYYY-MM" | null`;
 * total career experience auto-calculates across all entries in the visitor's browser.
 */
export const portfolioData: PortfolioData = {
  identity: {
    name: "Atanu Biswas",
    roleLine: "Full-Stack · Frontend · AI & Agentic Systems Developer",
    availability: "Open to Software, Full-Stack & AI Roles",
    location: "Kolkata, West Bengal, India",
    relocationNote: "Open to relocate anywhere in India",
    lastUpdated: "Updated Dec 2026",
    headlineLines: [
      "Full-Stack Engineer",
      "AI & Agentic Systems",
      "High-Throughput UIs",
    ],
    bio: "of experience building distributed enterprise web applications, real-time financial & inventory platforms, and autonomous AI agent workflows. Specializing in TypeScript, JavaScript, React.js, Next.js, and Node.js with LangGraph, Gemini API, PostgreSQL, MongoDB, and Redis—delivering sub-100ms transactional interfaces.",
    primaryStack: "TypeScript, JavaScript, React, Next.js, Node.js, AI Agents",
    focus: "Full-stack web systems, AI/LLM agents & scalable UIs",
    email: "atanubiswas671@gmail.com",
    phone: "+91 9735461620",
    githubUrl: "https://github.com/AtanuBiswas1",
    linkedinUrl: "https://linkedin.com/in/atanu-biswas-developer",
  },

  experiences: [
    {
      organization: "Circuit World India Pvt. Ltd.",
      role: "Junior Programmer",
      location: "Kolkata, WB, India",
      startDate: "2025-04",
      endDate: null,
      highlights: [
        "Built and scaled distributed enterprise web modules for inventory lifecycle, material tracking, financial analytics dashboards, and multi-step operational workflows using React, TypeScript, TanStack Query, and Zustand.",
        "Co-architected a JSON Schema-Driven Dynamic Form Engine, standardizing complex data-entry workflows and cutting internal UI development time by 60–70%.",
        "Engineered a high-volume CSV/Excel ingestion pipeline handling up to 10MB datasets with strict client-side schema validation and chunked batch processing.",
        "Architected high-density data grids handling 50,000+ records cleanly through windowed DOM virtualization, cached server/client pagination with prefetching, debounced filtering, and normalized Zustand state—sustaining sub-100ms UI responsiveness.",
      ],
    },
  ],

  experienceMetrics: [
    {
      label: "DATA SCALE",
      value: "50,000+ Rows",
      detail: "DOM virtualization, cached pagination & <100ms UI",
    },
    {
      label: "FORM ENGINE",
      value: "60–70% Faster",
      detail: "JSON schema-driven UI configuration",
    },
  ],

  // Replace `liveUrl` with your deployed Vercel / Render / Netlify URLs whenever published.
  projects: [
    {
      slug: "apiforge",
      title: "APIForge",
      category: "Platform",
      summary:
        "Postman-inspired web API testing workspace built with React, TypeScript, and Tailwind CSS. Supports HTTP request building, Monaco JSON editing, response inspection & diffing, scoped environment variables, cURL/OpenAPI import-export, and browser-local IndexedDB persistence.",
      repoUrl: "https://github.com/AtanuBiswas1/apiForge",
      liveUrl: "https://web-opal-nu-94.vercel.app/",
      metrics: [
        { label: "TYPE", value: "API CLIENT" },
        { label: "STORAGE", value: "INDEXEDDB" },
      ],
      tags: ["TypeScript", "React", "Tailwind", "Monaco Editor", "IndexedDB"],
      featured: true,
    },
    {
      slug: "ai-expense-tracker",
      title: "Expense Tracker & AI Financial Advisor",
      category: "Systems & AI",
      summary:
        "Full-stack MERN personal finance platform with interactive Chart.js cashflow dashboards, monthly budget alerts, savings targets, Web Speech API voice transaction entry, client-side response caching, JSON backup sync, and an AI Financial Advisor for spending insights.",
      repoUrl: "https://github.com/AtanuBiswas1/Expense-Tracker--",
      liveUrl: "https://expense-tracker-69kb.vercel.app/",
      metrics: [
        { label: "STACK", value: "MERN + AI" },
        { label: "INPUT", value: "VOICE + CACHE" },
      ],
      tags: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "AI Advisor"],
      featured: true,
    },
    {
      slug: "high-throughput-content-platform",
      title: "BBlog — Content Platform & Distribution Engine",
      category: "Full-Stack",
      summary:
        "Full-stack publishing platform built with React, Node.js, Express, and Redux Toolkit—supporting concurrent rich-text document editing via TinyMCE without selector re-render lag, HTTP-only JWT authentication, role-based access control, and XSS HTML sanitization.",
      repoUrl: "https://github.com/AtanuBiswas1/BBlog",
      liveUrl: "https://b-blog-seven.vercel.app/",
      metrics: [
        { label: "SCALE", value: "50+ CONCURRENT" },
        { label: "AUTH", value: "JWT + RBAC" },
      ],
      tags: ["React", "Node.js", "Express", "Redux Toolkit", "TinyMCE", "Tailwind"],
      featured: true,
    },
    {
      slug: "chassis-portfolio-nextjs",
      title: "Developer Chassis Portfolio & Writing Engine",
      category: "Platform",
      summary:
        "Minimalist hardware-grid personal portfolio and static technical writing engine built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and a browser-side multi-company experience calculator.",
      repoUrl: "https://github.com/AtanuBiswas1",
      liveUrl: "/",
      metrics: [
        { label: "STACK", value: "NEXT.JS 16" },
        { label: "RENDER", value: "STATIC SSG" },
      ],
      tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "SSG"],
      featured: true,
    },
    {
      slug: "collabspace",
      title: "CollabSpace",
      category: "Full-Stack",
      summary:
        "Real-time collaborative workspace powered by React 19, TypeScript, Tailwind CSS, and Socket.io client/server channels for synchronized team workflows and low-latency state updates.",
      repoUrl: "https://github.com/AtanuBiswas1/collabspace",
      liveUrl: "https://github.com/AtanuBiswas1/collabspace#readme",
      metrics: [
        { label: "MODE", value: "SOCKET.IO" },
        { label: "CLIENT", value: "REACT 19" },
      ],
      tags: ["TypeScript", "React 19", "Socket.io", "Express", "Tailwind"],
      featured: false,
    },
    {
      slug: "cicd-todo-pipeline",
      title: "CI/CD Todo Service",
      category: "Platform",
      summary:
        "Containerized React + Vite task service paired with Docker packaging, Vitest suites, oxlint checks, and GitHub Actions CI/CD pipelines for repeatable releases.",
      repoUrl: "https://github.com/AtanuBiswas1/CI_CD_Todo",
      liveUrl: "https://github.com/AtanuBiswas1/CI_CD_Todo#readme",
      metrics: [{ label: "FLOW", value: "CI / CD" }],
      tags: ["Docker", "GitHub Actions", "React", "Vitest"],
      featured: false,
    },
  ],

  skills: {
    primaryColumns: [
      {
        title: "Languages & Frontend",
        items: [
          "TypeScript",
          "JavaScript (ES6+)",
          "React.js",
          "Next.js",
          "Tailwind CSS",
          "Zustand",
          "TanStack Query",
          "Redux Toolkit",
        ],
      },
      {
        title: "Backend & Databases",
        items: [
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "MongoDB",
          "Redis",
          "WebSockets (Socket.io)",
          "RESTful APIs",
          "SQL",
        ],
      },
    ],
    specialized: {
      title: "AI, Agents & Architecture",
      items: [
        "AI Agents & Tool Calling",
        "LangGraph / LangChain",
        "Gemini API (LLM)",
        "Agentic Workflows",
        "Prompt & Context Eng.",
        "JSON Schema Engines",
        "DOM Virtualization",
        "JWT & RBAC",
        "C++",
        "Turborepo",
        "Docker",
        "Jest / Vitest",
        "Postman / OpenAPI",
      ],
    },
  },

  education: [
    {
      institution: "Midnapore City College",
      university: "Vidyasagar University",
      degree: "M.Sc. in Computer Science",
      cgpa: "CGPA: 9.25 / 10.0",
      period: "SEP 2022 :: AUG 2024",
      location: "West Bengal, India",
    },
    {
      institution: "Kharagpur College",
      university: "Vidyasagar University",
      degree: "B.Sc. in Mathematics",
      cgpa: "CGPA: 8.73 / 10.0",
      period: "JUL 2019 :: AUG 2022",
      location: "West Bengal, India",
    },
  ],

  posts: [
    {
      slug: "json-schema-driven-dynamic-form-engine",
      title: "Building a JSON Schema-Driven Dynamic Form Engine for Enterprise Workflows",
      date: "Dec 2026",
      readTime: "4 MIN READ",
      tags: ["React", "TypeScript", "Architecture"],
      summary:
        "How replacing repetitive hand-coded operational and financial forms with a typed JSON schema engine cut UI delivery time by 60–70%.",
      sections: [
        {
          heading: "The Bottleneck in High-Volume Transactional UIs",
          body: [
            "Distributed inventory, financial, and operational workflows share most of their validation, field dependency, and layout mechanics while differing in domain rules.",
            "By modeling field schemas, cross-field validators, and conditional visibility as declarative TypeScript-checked JSON definitions, shipping new workflow screens dropped from days of boilerplate to hours.",
          ],
        },
        {
          heading: "Keeping Virtualized Tables Sub-100ms",
          body: [
            "Pairing normalized Zustand stores and TanStack Query caching with DOM virtualization ensured even 10MB CSV/Excel imports and multi-thousand-row grids stayed responsive without input lag.",
          ],
        },
      ],
    },
    {
      slug: "enforcing-acyclic-boundaries-in-typescript-monorepo",
      title: "Enforcing Acyclic Package Boundaries in a 15-Package TypeScript Monorepo",
      date: "Oct 2026",
      readTime: "5 MIN READ",
      tags: ["TypeScript", "Architecture", "Monorepo"],
      summary:
        "How separating runtime execution, storage adapters, and domain contracts keeps a growing developer tool testable and free of circular imports.",
      sections: [
        {
          heading: "Why UI Components Should Never Call fetch() Directly",
          body: [
            "When building APIForge, putting HTTP execution, variable interpolation, and IndexedDB persistence inside React components quickly leads to untestable coupling. Moving all execution into a transport-agnostic RequestRuntime meant the same pipeline could power both the browser UI and a future CLI runner.",
            "Every package depends strictly downward toward @apiforge/domain and @apiforge/shared.",
          ],
        },
        {
          heading: "Automated Boundary Verification",
          body: [
            "Conventions rot unless automated. Adding a lightweight check-boundaries script alongside tsc -b and Vitest catches forbidden cross-layer imports before they ever land on main.",
          ],
        },
      ],
    },
  ],
};
