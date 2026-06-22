'use client';

import { useState, useEffect, useRef } from 'react';
import { Badge } from '@/components/ui/badge';
import { User2, GraduationCap, Zap, Globe, Wrench, MapPin, Users } from 'lucide-react';

/* ─── Data ──────────────────────────────────────────────── */
const tldrFacts = [
  { icon: GraduationCap, title: 'B.Tech Student',      subtitle: 'SRKR College, Bhimavaram' },
  { icon: Zap,           title: '2+ Years Building',   subtitle: 'Learning by shipping' },
  { icon: Globe,         title: 'MERN Stack',           subtitle: 'React · Node.js · MongoDB · Express' },
  { icon: Wrench,        title: '10+ Projects',         subtitle: 'From solo to freelance' },
  { icon: MapPin,        title: 'Gudivada, AP',         subtitle: 'India' },
  { icon: Users,         title: 'Open to Work',         subtitle: 'Full-time & freelance roles' },
];

const milestones = [
  {
    year: '2023 – Present',
    role: 'B.Tech Student',
    org: 'SRKR College',
    desc: 'Pursuing Computer Science while building web projects and freelancing.',
  },
  {
    year: '2024',
    role: 'Freelance Developer',
    org: 'Independent',
    desc: 'Delivered web applications for clients, built DevDesk and Mailcraft Unleashed.',
  },
];

type TabId = 'story' | 'tldr' | 'timeline';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'story',    label: 'Story',    icon: '☰' },
  { id: 'tldr',     label: 'TL;DR',    icon: '≡' },
  { id: 'timeline', label: 'Timeline', icon: '◎' },
];

/* ─── Component ─────────────────────────────────────────── */
export default function About() {
  const [activeTab, setActiveTab] = useState<TabId>('story');
  const containerRef = useRef<HTMLDivElement>(null);

  /* Reveal observer – for tldr cards and timeline items */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 },
    );

    const timerId = setTimeout(() => {
      container.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    }, 50);

    return () => {
      clearTimeout(timerId);
      obs.disconnect();
    };
  }, [activeTab]);

  return (
    <div className="h-dvh max-md:h-auto flex flex-col px-40 pt-14 pb-4 max-md:p-4 max-sm:pt-20 overflow-hidden max-md:overflow-y-auto">
    <div className="h-full max-md:h-auto w-full relative flex flex-col items-start gap-8 overflow-hidden max-md:overflow-visible mt-2 max-md:mt-0 max-md:pb-8">

      {/* ── Section label ── */}
      <Badge variant="secondary" className="gap-1.5 py-1">
        <User2 className="h-4 w-4" />
        About me
      </Badge>

      {/* ── Tab bar ── */}
      <div
        style={{
          display: 'flex',
          gap: '4px',
          background: 'hsl(var(--secondary))',
          borderRadius: '14px',
          padding: '5px',
          width: 'fit-content',
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-selected={isActive}
              className="tab-btn"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '10px 20px',
                borderRadius: '10px',
                border: 'none',
                background: isActive ? 'hsl(var(--background))' : 'transparent',
                boxShadow: isActive ? '0 1px 6px rgba(0,0,0,0.08)' : 'none',
                color: isActive ? 'hsl(var(--primary-sky))' : 'hsl(var(--muted-foreground))',
                fontFamily: 'var(--font-poppins)',
                fontSize: '0.9rem',
                fontWeight: isActive ? 500 : 400,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: '14px', opacity: isActive ? 1 : 0.5 }}>{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Tab content ── */}
      <div ref={containerRef} key={activeTab} style={{ animation: 'tabFadeIn 0.35s ease', width: '100%' }}>

        {/* ════ STORY ════ */}
        {activeTab === 'story' && (
          <div>
            <style>{`
              @keyframes tabFadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
              @media (max-width: 640px) {
                .tab-btn { padding: 6px 12px !important; font-size: 0.8rem !important; }
              }
              .story-grid {
                display: grid;
                grid-template-columns: 42% 1fr;
                gap: 64px;
                align-items: start;
              }
              @media (max-width: 768px) {
                .story-grid { grid-template-columns: 1fr; gap: 32px; }
              }
            `}</style>
            <div className="story-grid">

              {/* Pull quote */}
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-rubik)',
                    fontStyle: 'italic',
                    fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                    fontWeight: 400,
                    color: 'hsl(var(--primary))',
                    lineHeight: 1.25,
                    marginBottom: '32px',
                  }}
                >
                  I don&apos;t just write code&nbsp;—
                  <br />I engineer experiences.
                </p>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['React', 'Node.js', 'TypeScript', 'MongoDB', 'Next.js'].map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: 'monospace',
                        fontSize: '11px',
                        background: 'hsl(var(--secondary))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '100px',
                        padding: '4px 12px',
                        color: 'hsl(var(--muted-foreground))',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Paragraphs */}
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-poppins)',
                    fontSize: '1.05rem',
                    fontWeight: 300,
                    lineHeight: 1.85,
                    color: 'hsl(var(--foreground))',
                    marginBottom: '1.4rem',
                  }}
                >
                  I&apos;m a Full Stack Developer from Gudivada, Andhra Pradesh — currently
                  pursuing my B.Tech while shipping real products. I specialize in the MERN
                  stack and love turning ideas into fast, accessible web experiences.
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-poppins)',
                    fontSize: '1.05rem',
                    fontWeight: 300,
                    lineHeight: 1.85,
                    color: 'hsl(var(--foreground))',
                    marginBottom: '2rem',
                  }}
                >
                  When I&apos;m not pushing commits, I&apos;m gaming, watching anime, or
                  thinking up the next thing to build. I believe great software is as much
                  about craft as it is about code.
                </p>

                {/* Stat row */}
                <div
                  style={{
                    display: 'flex',
                    gap: '32px',
                    paddingTop: '24px',
                    borderTop: '1px solid hsl(var(--border))',
                    flexWrap: 'wrap',
                  }}
                >
                  {[
                    { n: '10+', label: 'Projects shipped' },
                    { n: '2+',  label: 'Years building' },
                    { n: '∞',   label: 'Coffee consumed' },
                  ].map((s) => (
                    <div key={s.label}>
                      <p
                        style={{
                          fontFamily: 'var(--font-rubik)',
                          fontSize: '1.6rem',
                          fontWeight: 700,
                          color: 'hsl(var(--primary-sky))',
                          lineHeight: 1,
                          marginBottom: '4px',
                        }}
                      >
                        {s.n}
                      </p>
                      <p
                        style={{
                          fontFamily: 'var(--font-poppins)',
                          fontSize: '0.8rem',
                          fontWeight: 300,
                          color: 'hsl(var(--muted-foreground))',
                        }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ════ TL;DR ════ */}
        {activeTab === 'tldr' && (
          <div>
            <style>{`
              @keyframes tabFadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
              @media (max-width: 640px) {
                .tab-btn { padding: 6px 12px !important; font-size: 0.8rem !important; }
              }
              .reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.5s ease, transform 0.5s ease; }
              .reveal.visible { opacity: 1; transform: translateY(0); }
              .tldr-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 14px;
              }
              @media (max-width: 900px) {
                .tldr-grid { grid-template-columns: repeat(2, 1fr); }
              }
              @media (max-width: 540px) {
                .tldr-grid { grid-template-columns: 1fr; }
              }
              .tldr-card {
                background: hsl(var(--background));
                border: 1px solid hsl(var(--border));
                border-radius: 16px;
                padding: 24px;
                transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
                cursor: default;
              }
              .tldr-card:hover {
                transform: translateY(-4px);
                box-shadow: 0 12px 40px rgba(0,0,0,0.07);
                border-color: hsl(var(--primary-sky) / 0.4);
              }
            `}</style>
            <div className="tldr-grid">
              {tldrFacts.map((fact, i) => (
                <div key={fact.title}
                  className="tldr-card reveal"
                  style={{ transitionDelay: `${i * 0.07}s` }}
                >
                  <fact.icon
                    style={{ width: '28px', height: '28px', marginBottom: '12px', color: 'hsl(var(--primary-sky))' }}
                    strokeWidth={1.5}
                  />
                  <p
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      color: 'hsl(var(--primary))',
                      marginBottom: '4px',
                    }}
                  >
                    {fact.title}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-poppins)',
                      fontWeight: 300,
                      fontSize: '0.82rem',
                      color: 'hsl(var(--muted-foreground))',
                      lineHeight: 1.5,
                    }}
                  >
                    {fact.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════ TIMELINE ════ */}
        {activeTab === 'timeline' && (
          <div>
            <style>{`
              @keyframes tabFadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
              @media (max-width: 640px) {
                .tab-btn { padding: 6px 12px !important; font-size: 0.8rem !important; }
              }
              .reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.5s ease, transform 0.5s ease; }
              .reveal.visible { opacity: 1; transform: translateY(0); }
              .tl-wrapper { position: relative; padding-left: 32px; }
              .tl-line {
                position: absolute;
                left: 9px;
                top: 0;
                bottom: 0;
                width: 2px;
                background: linear-gradient(to bottom, hsl(var(--border)), transparent);
              }
              .tl-item {
                position: relative;
                padding-bottom: 40px;
              }
              .tl-item:last-child { padding-bottom: 0; }
              .tl-dot {
                position: absolute;
                left: -27px;
                top: 6px;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: hsl(var(--primary-sky));
                border: 2px solid hsl(var(--background));
                box-shadow: 0 0 0 2px hsl(var(--primary-sky));
              }
              .tl-card {
                background: hsl(var(--background));
                border: 1px solid hsl(var(--border));
                border-radius: 14px;
                padding: 20px 24px;
                transition: box-shadow 0.2s ease, border-color 0.2s ease;
              }
              .tl-card:hover {
                box-shadow: 0 8px 32px rgba(0,0,0,0.06);
                border-color: hsl(var(--primary-sky) / 0.4);
              }
            `}</style>

            <div className="tl-wrapper">
              <div className="tl-line" />
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className="tl-item reveal"
                  style={{ transitionDelay: `${i * 0.12}s` }}
                >
                  <div className="tl-dot" />
                  <div className="tl-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: 'monospace',
                          fontSize: '0.7rem',
                          background: 'hsl(var(--primary))',
                          color: 'hsl(var(--primary-foreground))',
                          padding: '3px 12px',
                          borderRadius: '100px',
                        }}
                      >
                        {m.year}
                      </span>
                      <span
                        style={{
                          fontFamily: 'monospace',
                          fontSize: '0.7rem',
                          color: 'hsl(var(--muted-foreground))',
                        }}
                      >
                        {m.org}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-poppins)',
                        fontWeight: 600,
                        fontSize: '1.05rem',
                        color: 'hsl(var(--primary))',
                        marginBottom: '6px',
                      }}
                    >
                      {m.role}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-poppins)',
                        fontWeight: 300,
                        fontSize: '0.9rem',
                        color: 'hsl(var(--muted-foreground))',
                        lineHeight: 1.7,
                      }}
                    >
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
    </div>
  );
}
