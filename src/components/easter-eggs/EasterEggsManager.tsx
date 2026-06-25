"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { useTheme } from "@/lib/theme";
import { X, Terminal, Sparkles } from "lucide-react";

const VISITOR_KEY = "portfolio-visitor";
const SEEN_KEY = "portfolio-eggs-seen";
const DISABLED_KEY = "portfolio-eggs-disabled";

function getDisabled() {
  if (typeof window === "undefined") return false;
  try { return localStorage.getItem(DISABLED_KEY) === "true"; } catch { return false; }
}

function setDisabled(val: boolean) {
  try { localStorage.setItem(DISABLED_KEY, val ? "true" : "false"); } catch {}
}

function getVisitorData() {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(VISITOR_KEY);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

function saveVisitorData(data: any) {
  try { localStorage.setItem(VISITOR_KEY, JSON.stringify(data)); } catch {}
}

function markEggSeen(id: string) {
  try {
    const seen = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
    if (!seen.includes(id)) {
      seen.push(id);
      localStorage.setItem(SEEN_KEY, JSON.stringify(seen));
    }
  } catch {}
}

export default function EasterEggsManager() {
  const { toggleTheme } = useTheme();
  const [terminal, setTerminal] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "~ $ _",
  ]);
  const [toast, setToast] = useState<{ message: string; type?: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const [batteryBanner, setBatteryBanner] = useState(false);
  const [commandPalette, setCommandPalette] = useState(false);
  const [commandPaletteInput, setCommandPaletteInput] = useState("");
  const [hirePopup, setHirePopup] = useState(false);
  const [scrollMessage, setScrollMessage] = useState("");
  const [cursorSleep, setCursorSleep] = useState(false);
  const [clapCount, setClapCount] = useState(0);
  const [clapTimer, setClapTimer] = useState<NodeJS.Timeout | null>(null);
  const lastClickTime = useRef(0);
  const logoClickCount = useRef(0);
  const logoTimer = useRef<NodeJS.Timeout | null>(null);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);
  const scrollSpeedTimer = useRef<NodeJS.Timeout | null>(null);
  const mouseIdleTimer = useRef<NodeJS.Timeout | null>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [disabled, setDisabledState] = useState(getDisabled);

  // Toggle: Ctrl+Shift+E to enable/disable all easter eggs
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        const next = !disabled;
        setDisabledState(next);
        setDisabled(next);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [disabled]);

  // 1. Konami Code
  useEffect(() => {
    const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let index = 0;
    const handler = (e: KeyboardEvent) => {
      if (e.key === code[index]) {
        index++;
        if (index === code.length) {
          setTerminal(true);
          markEggSeen("konami-code");
          index = 0;
        }
      } else {
        index = 0;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // 2. DevTools Love Letter (one-time, no debugger)
  useEffect(() => {
    console.log("%c💌 Hey there, curious developer! You found the DevTools easter egg.", "color: #00ff88; font-size: 14px; font-weight: bold;");
    console.log("%cThis portfolio was built with Next.js, React, and lots of ☕", "color: #00d4ff; font-size: 12px;");
    markEggSeen("devtools-letter");
  }, []);

  // 5. Idle Tab Title
  useEffect(() => {
    const original = document.title;
    const titles = ["💤 Come back...", "👋 Still here?", "😴 Don't forget about me!", "🪐 Lost in space?"];
    let titleIndex = 0;
    const reset = () => {
      document.title = original;
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        document.title = titles[titleIndex % titles.length];
        titleIndex++;
        markEggSeen("idle-title");
      }, 30000);
    };
    reset();
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    return () => {
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
      document.title = original;
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  // 7. Monday Morning Mode
  useEffect(() => {
    const now = new Date();
    if (now.getDay() === 1 && now.getHours() < 10) {
      setToast({ message: "☕ Good Monday morning! Here's a coffee to start your week.", type: "coffee" });
      markEggSeen("monday-mode");
    }
  }, []);

  // 8. Late Night Bio
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) {
      setToast({ message: "🌙 Late night coding session? I respect the grind.", type: "moon" });
      markEggSeen("late-night-bio");
    }
  }, []);

  // 9. Timezone Greeting
  useEffect(() => {
    const hour = new Date().getHours();
    let greeting = "";
    if (hour >= 5 && hour < 12) greeting = "☀️ Good morning!";
    else if (hour >= 12 && hour < 17) greeting = "🌤️ Good afternoon!";
    else if (hour >= 17 && hour < 21) greeting = "🌅 Good evening!";
    else greeting = "🌙 Good night!";
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setToast({ message: `${greeting} ( Timezone: ${zone} )` });
    markEggSeen("timezone-greeting");
  }, []);

  // 10. Scroll Speed Personality
  useEffect(() => {
    let lastScroll = 0;
    let lastTime = Date.now();
    const handler = () => {
      const now = Date.now();
      const dt = now - lastTime;
      if (dt > 0) {
        const speed = Math.abs(window.scrollY - lastScroll) / dt;
        if (speed > 5) {
          setScrollMessage(speed > 10 ? "🏎️ Speed demon!" : "🏃 Fast scroller!");
          if (scrollSpeedTimer.current) clearTimeout(scrollSpeedTimer.current);
          scrollSpeedTimer.current = setTimeout(() => setScrollMessage(""), 2000);
          markEggSeen("scroll-speed");
        }
      }
      lastScroll = window.scrollY;
      lastTime = now;
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // 13. Battery Low
  useEffect(() => {
    const checkBattery = async () => {
      try {
        const battery: any = await (navigator as any).getBattery?.();
        if (battery) {
          battery.addEventListener("levelchange", () => {
            if (battery.level < 0.2) {
              setBatteryBanner(true);
              markEggSeen("battery-low");
            }
          });
          if (battery.level < 0.2) {
            setBatteryBanner(true);
            markEggSeen("battery-low");
          }
        }
      } catch {}
    };
    checkBattery();
  }, []);

  // 14. Cursor Sleep
  useEffect(() => {
    const reset = () => {
      setCursorSleep(false);
      if (mouseIdleTimer.current) clearTimeout(mouseIdleTimer.current);
      mouseIdleTimer.current = setTimeout(() => {
        setCursorSleep(true);
        markEggSeen("cursor-sleep");
      }, 60000);
    };
    reset();
    window.addEventListener("mousemove", reset);
    return () => {
      window.removeEventListener("mousemove", reset);
      if (mouseIdleTimer.current) clearTimeout(mouseIdleTimer.current);
    };
  }, []);

  // 15. New Year Countdown
  useEffect(() => {
    const now = new Date();
    if (now.getMonth() === 11 && now.getDate() === 31) {
      markEggSeen("new-year");
    }
  }, []);

  // 16. Visitor Anniversary
  useEffect(() => {
    const data = getVisitorData();
    const now = Date.now();
    if (data && data.firstVisit) {
      const days = Math.floor((now - data.firstVisit) / (1000 * 60 * 60 * 24));
      if (days >= 1) {
        setToast({ message: `🎉 Welcome back! You've visited ${days} day${days > 1 ? "s" : ""} ago.` });
        markEggSeen("visitor-anniversary");
      }
    } else {
      saveVisitorData({ firstVisit: now });
    }
  }, []);

  // 18. Dark Mode OS Switch
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      setToast({ message: e.matches ? "🌙 System switched to dark mode" : "☀️ System switched to light mode" });
      markEggSeen("dark-mode-toast");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // 11. Alt+H Hire Me
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "h") {
        e.preventDefault();
        setHirePopup(true);
        markEggSeen("alt-h-hire");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // 12. ? Command Palette
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "?" && !e.ctrlKey && !e.metaKey && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        setCommandPalette(true);
        markEggSeen("question-mark");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // 20. Clap Theme Toggle
  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let detecting = false;

    const startClapDetection = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioCtx = new AudioContext();
        const source = audioCtx.createMediaStreamSource(stream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 512;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        let lastClap = 0;
        let clapCountLocal = 0;

        const detect = () => {
          if (!analyser) return;
          analyser.getByteFrequencyData(data);
          const volume = data.reduce((a, b) => a + b, 0) / data.length;
          const now = Date.now();
          if (volume > 80 && now - lastClap > 300 && now - lastClap < 1000) {
            clapCountLocal++;
            if (clapCountLocal >= 2) {
              toggleTheme();
              setToast({ message: "👏 Theme toggled by clapping!" });
              markEggSeen("clap-theme");
              clapCountLocal = 0;
            }
          } else if (volume > 80 && now - lastClap > 1000) {
            clapCountLocal = 1;
          }
          lastClap = now;
          requestAnimationFrame(detect);
        };
        detect();
        detecting = true;
      } catch {}
    };

    const timer = setTimeout(startClapDetection, 3000);
    return () => {
      clearTimeout(timer);
      if (audioCtx) audioCtx.close();
    };
  }, [toggleTheme]);

  // Terminal commands
  const handleTerminalCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const responses: Record<string, string> = {
      help: "Available: help, whoami, skills, projects, clear, exit",
      whoami: "A curious developer exploring this portfolio 👋",
      skills: "React, Next.js, TypeScript, Node.js, MongoDB, Tailwind CSS",
      projects: "200+ developer tools, cheat sheets, and easter eggs!",
      clear: "__CLEAR__",
      exit: "__EXIT__",
      ":wq": "Nice try, Vim user! 😄 That's an easter egg trigger.",
    };
    const response = responses[trimmed] || `Command not found: ${cmd}. Type "help" for options.`;
    if (response === "__CLEAR__") {
      setTerminalOutput(["~ $ _"]);
    } else if (response === "__EXIT__") {
      setTerminal(false);
    } else {
      setTerminalOutput((prev) => [...prev.slice(0, -1), `~ $ ${cmd}`, response, "~ $ _"]);
    }
    markEggSeen("vim-easter-egg");
  };

  // Command palette navigation
  const commands = [
    { label: "Home", action: () => window.location.href = "/" },
    { label: "About", action: () => window.location.href = "/about" },
    { label: "Projects", action: () => window.location.href = "/projects" },
    { label: "Tools", action: () => window.location.href = "/tools" },
    { label: "Blogs", action: () => window.location.href = "/blogs" },
    { label: "Tips", action: () => window.location.href = "/tips" },
    { label: "Contact", action: () => window.location.href = "/contact" },
    { label: "Toggle Theme", action: () => { toggleTheme(); setCommandPalette(false); } },
  ];

  const filteredCommands = commands.filter((c) =>
    c.label.toLowerCase().includes(commandPaletteInput.toLowerCase())
  );

  if (disabled) {
    return (
      <>
        <button
          onClick={() => {
            setDisabledState(false);
            setDisabled(false);
          }}
          className="fixed bottom-20 right-6 z-[9999] w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-[9px] text-muted-foreground/40 hover:text-foreground hover:opacity-100 opacity-30 transition-all"
          title="Enable Easter Eggs"
        >
          +
        </button>
      </>
    );
  }

  return (
    <>
      {/* Easter Eggs Toggle */}
      <button
        onClick={() => {
          setDisabledState(true);
          setDisabled(true);
        }}
        className="fixed bottom-20 right-6 z-[9999] w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-[9px] text-muted-foreground/40 hover:text-foreground hover:opacity-100 opacity-30 transition-all"
        title="Disable Easter Eggs (Ctrl+Shift+E)"
      >
        🥚
      </button>

      {/* Toast notifications */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-[9999] max-w-sm animate-in slide-in-from-bottom-5">
          <div className="bg-card border border-border rounded-xl p-4 shadow-2xl flex items-start gap-3">
            <span className="text-lg">{toast.type === "coffee" ? "☕" : toast.type === "moon" ? "🌙" : "✨"}</span>
            <p className="text-sm font-poppins text-foreground flex-1">{toast.message}</p>
            <button onClick={() => setToast(null)} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      {/* Battery Low Banner */}
      {batteryBanner && (
        <div className="fixed top-0 left-0 right-0 z-[9999] bg-amber-500/10 border-b border-amber-500/30 p-2 text-center">
          <span className="text-xs font-poppins text-amber-600">🔋 Battery low! Consider saving your work.</span>
          <button onClick={() => setBatteryBanner(false)} className="ml-2 text-amber-600 hover:text-amber-800"><X className="w-3 h-3 inline" /></button>
        </div>
      )}

      {/* Cursor Sleep */}
      {cursorSleep && (
        <div className="fixed bottom-4 left-4 z-[9999] bg-card border border-border rounded-full px-3 py-1.5 shadow-lg animate-bounce">
          <span className="text-xs font-poppins text-muted-foreground">💤 zzz...</span>
        </div>
      )}

      {/* Scroll Speed Message */}
      {scrollMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[9999] bg-card border border-border rounded-full px-4 py-2 shadow-lg">
          <span className="text-sm font-poppins font-medium">{scrollMessage}</span>
        </div>
      )}

      {/* Hire Popup */}
      {hirePopup && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4" onClick={() => setHirePopup(false)}>
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-center">
              <Sparkles className="w-10 h-10 text-[hsl(var(--primary-sky))] mx-auto mb-4" />
              <h2 className="font-poppins font-bold text-xl mb-2">Interested in Hiring?</h2>
              <p className="text-sm text-muted-foreground mb-6">I'm open to opportunities! Let's connect.</p>
              <div className="flex gap-3 justify-center">
                <a href="mailto:hello@example.com" className="px-4 py-2 bg-[hsl(var(--primary-sky))] text-white rounded-lg text-sm font-medium hover:opacity-90">Email Me</a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary">LinkedIn</a>
              </div>
            </div>
            <button onClick={() => setHirePopup(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      {/* Command Palette */}
      {commandPalette && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-start justify-center pt-[20vh] p-4" onClick={() => setCommandPalette(false)}>
          <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-3 border-b border-border">
              <input
                autoFocus
                value={commandPaletteInput}
                onChange={(e) => setCommandPaletteInput(e.target.value)}
                placeholder="Type a command..."
                className="w-full bg-transparent text-sm font-poppins text-foreground placeholder:text-muted-foreground outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setCommandPalette(false);
                  if (e.key === "Enter" && filteredCommands.length > 0) {
                    filteredCommands[0].action();
                    setCommandPalette(false);
                  }
                }}
              />
            </div>
            <div className="max-h-[300px] overflow-y-auto p-2">
              {filteredCommands.map((cmd, i) => (
                <button
                  key={cmd.label}
                  onClick={() => { cmd.action(); setCommandPalette(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-poppins text-foreground hover:bg-secondary transition-colors"
                >
                  {cmd.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Terminal Overlay */}
      {terminal && (
        <div className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4" onClick={() => setTerminal(false)}>
          <div
            ref={terminalRef}
            className="w-full max-w-2xl h-[70vh] bg-[#1a1a2e] rounded-xl border border-[#333] overflow-hidden shadow-2xl font-mono text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#16213e] border-b border-[#333]">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-gray-400">terminal — easter egg</span>
              <button onClick={() => setTerminal(false)} className="ml-auto text-gray-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 h-full overflow-y-auto text-green-400">
              <div className="text-cyan-400 mb-2">Welcome to the hidden terminal! 🎉</div>
              <div className="text-gray-500 mb-4">Type "help" for available commands.</div>
              {terminalOutput.map((line, i) => (
                <div key={i} className={line.startsWith("~ $") ? "text-green-400" : "text-gray-300"}>
                  {line}
                </div>
              ))}
              <div className="flex items-center text-green-400">
                <span>~ $ </span>
                <input
                  autoFocus
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && terminalInput.trim()) {
                      handleTerminalCommand(terminalInput);
                      setTerminalInput("");
                    }
                  }}
                  className="flex-1 bg-transparent outline-none text-green-400 caret-green-400"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
