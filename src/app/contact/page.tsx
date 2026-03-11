import ContactForm from "@/components/ContactForm";
import { portfolioConfig } from "@/config/portfolio.config";
import Link from "next/link";
import { Mail, MapPin, Clock, Briefcase } from "lucide-react";

/* ── Marquee items ── */
const MARQUEE_ITEMS = [
  "Open to Work",
  "Let's Build Something",
  "Available Worldwide",
  "Say Hello",
  "Creative Partnerships",
  "New Projects",
];
const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

/* ── Info cards ── */
const INFO = [
  { icon: Mail,      label: "Email",         value: portfolioConfig.email,                    href: `mailto:${portfolioConfig.email}` },
  { icon: MapPin,    label: "Location",      value: portfolioConfig.location,                 href: null },
  { icon: Clock,     label: "Response Time", value: "Usually within 24 hours",               href: null },
  { icon: Briefcase, label: "Open For",      value: "Freelance · Full-time · Collaboration", href: null },
];

export default function ContactPage() {
  return (
    <div className="w-full pt-14 max-sm:pt-20">

      {/* ── Marquee strip ── */}
      <div className="border-y border-border bg-background overflow-hidden py-3 shrink-0">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "mq 28s linear infinite" }}
        >
          {doubled.map((item, i) => (
            <span
              key={i}
              className="font-poppins text-[10px] tracking-[0.28em] uppercase text-muted-foreground px-7"
            >
              {item}
              <span className="text-[hsl(var(--primary-sky))] ml-1">✦</span>
            </span>
          ))}
        </div>
        <style>{`@keyframes mq{from{transform:translateX(0);}to{transform:translateX(-50%);}}`}</style>
      </div>

      {/* ── Main grid ── */}
      <main className="grid grid-cols-[1fr_380px] gap-x-16 gap-y-16 px-20 py-14
                       xl:grid-cols-[1fr_400px] xl:px-24
                       lg:grid-cols-[1fr_340px] lg:px-14 lg:gap-x-12
                       max-lg:grid-cols-1 max-lg:px-10 max-lg:py-10
                       max-md:px-6 max-sm:px-4 max-sm:py-8">

        {/* ── LEFT: eyebrow + title + form ── */}
        <div
          className="flex flex-col gap-7"
          style={{ animation: "ctUp .8s .1s cubic-bezier(.16,1,.3,1) both" }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-px bg-[hsl(var(--primary-sky))]" />
            <span className="font-poppins text-[10px] tracking-[0.42em] uppercase text-[hsl(var(--primary-sky))]">
              Let&apos;s connect
            </span>
          </div>

          {/* Title */}
          <h1 className="font-rubik font-light text-[clamp(2.6rem,5vw,5.5rem)] leading-[.9] tracking-tight">
            Get in<br />
            <em className="italic text-[hsl(var(--primary-sky))]">Touch.</em>
          </h1>

          {/* Available badge */}
          <div className="inline-flex items-center gap-2.5 border border-border bg-background px-4 py-2.5 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-poppins text-[10px] tracking-[0.22em] uppercase text-muted-foreground">
              Available for new projects
            </span>
          </div>

          {/* Form */}
          <div className="w-full">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-poppins text-[9px] tracking-[0.4em] uppercase text-muted-foreground">
                Send a Message
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <ContactForm />
          </div>
        </div>

        {/* ── RIGHT: info + quote + socials ── */}
        <div
          className="flex flex-col gap-10 max-lg:border-t max-lg:border-border max-lg:pt-10"
          style={{ animation: "ctRight .9s .4s cubic-bezier(.16,1,.3,1) both" }}
        >
          {/* Info cards */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="font-poppins text-[9px] tracking-[0.4em] uppercase text-muted-foreground">
                Contact Info
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="flex flex-col">
              {INFO.map(({ icon: Icon, label, value, href }, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 py-4 border-t border-border last:border-b group transition-all duration-200 hover:pl-2"
                >
                  <div className="w-9 h-9 shrink-0 bg-secondary flex items-center justify-center group-hover:bg-[hsl(var(--primary-sky))] group-hover:text-white transition-all duration-200">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-poppins text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-1">
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="font-poppins text-[13px] text-primary hover:text-[hsl(var(--primary-sky))] transition-colors duration-200 break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="font-poppins text-[13px] text-primary leading-snug">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="border-l-2 border-[hsl(var(--primary-sky))] pl-5">
            <p className="font-rubik italic font-light text-lg leading-relaxed text-primary mb-2">
              &ldquo;Great things are built through great conversations — let&apos;s start one.&rdquo;
            </p>
            <span className="font-poppins text-[9px] tracking-[0.28em] uppercase text-muted-foreground">
              — Rupak Gunturu
            </span>
          </div>

          {/* Social links */}
          <div>
            <div className="font-poppins text-[9px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Find me on
            </div>
            <div className="flex gap-3 flex-wrap">
              {portfolioConfig.socialLinks.linkedin && (
                <Link
                  href={portfolioConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-poppins text-[9px] tracking-[0.18em] uppercase border border-border px-5 py-2.5 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] hover:-translate-y-0.5 transition-all duration-200"
                >
                  LinkedIn
                </Link>
              )}
              {portfolioConfig.socialLinks.github && (
                <Link
                  href={portfolioConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-poppins text-[9px] tracking-[0.18em] uppercase border border-border px-5 py-2.5 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] hover:-translate-y-0.5 transition-all duration-200"
                >
                  GitHub
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>

      <div className="pb-16" />

      <style>{`
        @keyframes ctUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes ctRight{ from { opacity:0; transform:translateX(30px); } to { opacity:1; transform:translateX(0); } }
      `}</style>
    </div>
  );
}


