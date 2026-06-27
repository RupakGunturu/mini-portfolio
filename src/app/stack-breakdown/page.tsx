"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import {
  Layers,
  ArrowLeft,
  Globe,
  Server,
  Cloud,
  Database,
  Lightbulb,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const sections = [
  {
    index: "01",
    Icon: Globe,
    title: "Frontend",
    accent: "hsl(var(--primary-sky))",
    items: [
      {
        name: "React.js",
        desc: "Component-based UI with Redux for global state and TypeScript for end-to-end type safety across the codebase.",
      },
      {
        name: "React Native",
        desc: "Shared business logic across iOS and Android, with native Kotlin and Swift modules for performance-critical paths.",
      },
    ],
  },
  {
    index: "02",
    Icon: Server,
    title: "Backend",
    accent: "hsl(var(--primary-sky))",
    items: [
      {
        name: "Node.js + Express",
        desc: "Fast, non-blocking API servers built for high-concurrency request volumes.",
      },
      {
        name: "Python",
        desc: "Powers ML models, data pipelines, and the recommendation engine for personalised feeds.",
      },
      {
        name: "Java / Go",
        desc: "High-throughput microservices handling order processing and real-time delivery assignment.",
      },
      {
        name: "GraphQL",
        desc: "Declarative, flexible data-fetching layer consumed directly by the client apps.",
      },
      {
        name: "gRPC",
        desc: "Low-latency binary protocol for internal microservice-to-microservice communication.",
      },
    ],
  },
  {
    index: "03",
    Icon: Cloud,
    title: "Infrastructure & DevOps",
    accent: "hsl(var(--primary-sky))",
    items: [
      {
        name: "AWS",
        desc: "Primary cloud — EC2, S3, RDS, and Lambda for serverless compute at scale.",
      },
      {
        name: "Kubernetes",
        desc: "Container orchestration managing hundreds of microservices across availability zones.",
      },
      {
        name: "Docker",
        desc: "Containerisation ensuring consistent, reproducible deployments at every environment.",
      },
      {
        name: "CI/CD",
        desc: "Automated testing and deployment pipelines via Jenkins and GitHub Actions.",
      },
      {
        name: "CDN",
        desc: "CloudFront and Akamai for edge-cached static asset delivery across geographies.",
      },
    ],
  },
];

const dbRows = [
  {
    db: "PostgreSQL",
    use: "Structured data — user accounts, orders, restaurant records",
  },
  {
    db: "MongoDB",
    use: "Flexible schema data — menus, dynamic item metadata",
  },
  {
    db: "Redis",
    use: "Caching, session storage, and real-time leaderboard operations",
  },
  {
    db: "Elasticsearch",
    use: "Restaurant and food search — fast, ranked full-text queries",
  },
  {
    db: "Apache Kafka",
    use: "Event streaming — order lifecycle events and live location updates",
  },
];

const takeaways = [
  {
    n: "01",
    title: "Cache with Redis",
    desc: "Even a small app benefits from caching frequent DB queries. Start with the most-read data.",
  },
  {
    n: "02",
    title: "Elasticsearch for Search",
    desc: "If you're filtering in the database for every search query, you're doing it wrong. Elasticsearch is purpose-built for this.",
  },
  {
    n: "03",
    title: "Event-Driven Architecture",
    desc: "An order triggers events that other services listen to. Design your app to think in events, not sequential calls.",
  },
  {
    n: "04",
    title: "Separate Read / Write DBs",
    desc: "When reads are 90% of traffic, read replicas and CQRS patterns change everything about your optimization strategy.",
  },
  {
    n: "05",
    title: "WebSockets, Not Polling",
    desc: "Calling an API every 2 seconds for updates is wasteful. WebSockets give real-time push with a fraction of the overhead.",
  },
];

const studentScale = [
  ["React + Redux", "React + Context API or Zustand"],
  ["Node.js microservices", "Single Node.js + Express REST API"],
  ["PostgreSQL + MongoDB", "PostgreSQL or MongoDB — pick one"],
  ["Redis caching", "Simple in-memory cache or basic Redis"],
  ["Kafka event streaming", "Skip — unnecessary at small scale"],
  ["Kubernetes", "Docker Compose is enough"],
  ["Google Maps Platform", "Leaflet.js (free) or Google Maps free tier"],
];

export default function StackBreakdownPage() {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-16 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-start gap-6">

        {/* ── Back nav ── */}
        <Link
          href="/more"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to More
        </Link>

        {/* ── Page header ── */}
        <div className="w-full flex flex-col gap-3">
          <Badge variant="secondary" className="gap-1.5 py-1 w-fit">
            <Layers className="h-3.5 w-3.5" />
            Stack Breakdown
          </Badge>

          <Heading>Swiggy</Heading>

          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Real product. What tech probably powers it. And what you can learn from it.
            </p>
          </FramerWrapper>
        </div>

        {/* ── Context strip ── */}
        <FramerWrapper y={20} x={0} className="w-full">
          <div className="w-full rounded-xl border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Swiggy is one of India&apos;s largest food delivery platforms — handling millions of orders
              daily across real-time location tracking, dynamic pricing, restaurant discovery, and
              payment flows, all at once. Here&apos;s what likely powers it.
            </p>
          </div>
        </FramerWrapper>

        {/* ── Divider label ── */}
        <SectionLabel label="Architecture" />

        {/* ── Frontend / Backend / Infra sections ── */}
        <div className="w-full flex flex-col gap-4">
          {sections.map((s, i) => (
            <FramerWrapper key={s.index} y={30} x={0} delay={i * 0.07}>
              <div className="w-full rounded-xl border border-border bg-card overflow-hidden">
                {/* Header row */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
                  <span
                    className="font-mono text-xs font-semibold tracking-widest"
                    style={{ color: "hsl(var(--primary-sky))" }}
                  >
                    {s.index}
                  </span>
                  <div
                    className="w-px h-4 opacity-30"
                    style={{ background: "hsl(var(--primary-sky))" }}
                  />
                  <s.Icon
                    className="w-4 h-4"
                    style={{ color: "hsl(var(--primary-sky))" }}
                  />
                  <h2 className="font-rubik font-semibold text-sm text-foreground tracking-wide uppercase">
                    {s.title}
                  </h2>
                </div>

                {/* Items grid */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {s.items.map((item) => (
                    <div key={item.name} className="flex flex-col gap-0.5">
                      <span className="font-mono text-xs font-semibold text-foreground">
                        {item.name}
                      </span>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FramerWrapper>
          ))}
        </div>

        {/* ── Database section ── */}
        <FramerWrapper y={30} x={0} className="w-full">
          <div className="w-full rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <span
                className="font-mono text-xs font-semibold tracking-widest"
                style={{ color: "hsl(var(--primary-sky))" }}
              >
                04
              </span>
              <div
                className="w-px h-4 opacity-30"
                style={{ background: "hsl(var(--primary-sky))" }}
              />
              <Database
                className="w-4 h-4"
                style={{ color: "hsl(var(--primary-sky))" }}
              />
              <h2 className="font-rubik font-semibold text-sm text-foreground tracking-wide uppercase">
                Database Layer
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left font-rubik font-semibold text-xs text-muted-foreground uppercase tracking-wider px-5 py-3 w-40">
                      Technology
                    </th>
                    <th className="text-left font-rubik font-semibold text-xs text-muted-foreground uppercase tracking-wider px-5 py-3">
                      Role
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {dbRows.map((row, i) => (
                    <tr
                      key={row.db}
                      className={`border-b border-border/50 transition-colors hover:bg-muted/20 ${
                        i === dbRows.length - 1 ? "border-b-0" : ""
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-xs font-semibold text-foreground">
                          {row.db}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-muted-foreground leading-relaxed">
                        {row.use}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FramerWrapper>

        {/* ── Divider label ── */}
        <SectionLabel label="Takeaways" />

        {/* ── Takeaways ── */}
        <FramerWrapper y={20} x={0} className="w-full">
          <div className="w-full rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <span
                className="font-mono text-xs font-semibold tracking-widest"
                style={{ color: "hsl(var(--primary-sky))" }}
              >
                05
              </span>
              <div
                className="w-px h-4 opacity-30"
                style={{ background: "hsl(var(--primary-sky))" }}
              />
              <Lightbulb
                className="w-4 h-4"
                style={{ color: "hsl(var(--primary-sky))" }}
              />
              <h2 className="font-rubik font-semibold text-sm text-foreground tracking-wide uppercase">
                What you can take away
              </h2>
            </div>

            <div className="divide-y divide-border/50">
              {takeaways.map((t) => (
                <div key={t.n} className="flex gap-4 px-5 py-4 hover:bg-muted/20 transition-colors">
                  <span
                    className="font-mono text-xs font-bold mt-0.5 shrink-0 w-5 text-right opacity-40"
                    style={{ color: "hsl(var(--primary-sky))" }}
                  >
                    {t.n}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-rubik font-semibold text-sm text-foreground">
                      {t.title}
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FramerWrapper>

        {/* ── Student Scale section ── */}
        <FramerWrapper y={20} x={0} className="w-full">
          <div className="w-full rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
              <span
                className="font-mono text-xs font-semibold tracking-widest"
                style={{ color: "hsl(var(--primary-sky))" }}
              >
                06
              </span>
              <div
                className="w-px h-4 opacity-30"
                style={{ background: "hsl(var(--primary-sky))" }}
              />
              <GraduationCap
                className="w-4 h-4"
                style={{ color: "hsl(var(--primary-sky))" }}
              />
              <h2 className="font-rubik font-semibold text-sm text-foreground tracking-wide uppercase">
                Student Scale Version
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left font-rubik font-semibold text-xs text-muted-foreground uppercase tracking-wider px-5 py-3">
                      Swiggy&apos;s Stack
                    </th>
                    <th className="text-left font-rubik font-semibold text-xs text-muted-foreground uppercase tracking-wider px-5 py-3">
                      Your Version
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {studentScale.map(([prod, student], i) => (
                    <tr
                      key={prod}
                      className={`border-b border-border/50 transition-colors hover:bg-muted/20 ${
                        i === studentScale.length - 1 ? "border-b-0" : ""
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-xs text-muted-foreground">{prod}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-xs font-semibold text-foreground">{student}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FramerWrapper>

      </div>
    </div>
  );
}

/* ── Helpers ── */
function SectionLabel({ label }: { label: string }) {
  return (
    <div className="w-full flex items-center gap-3 py-1">
      <div className="h-px flex-1 bg-border" />
      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground/60">
        {label}
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}