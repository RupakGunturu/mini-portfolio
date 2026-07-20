"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { useTheme } from "@/lib/theme";
import { X, Sparkles } from "lucide-react";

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
  const [isMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);
  const { toggleTheme } = useTheme();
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

  const lastClickTime = useRef(0);
  const logoClickCount = useRef(0);
  const logoTimer = useRef<NodeJS.Timeout | null>(null);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);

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

  // 5. Idle Tab Title
  useEffect(() => {
    const original = document.title;
    const titles = ["💤 Come back...", "👋 Still here?", "😴 Don't forget about me!", "🪐 Lost in space?"];
    let titleIndex = 0;
    let lastReset = 0;
    const reset = () => {
      // Optimization: Throttle the idle timer reset to run at most once per second.
      // Expected Performance Impact: Significantly reduces main thread CPU usage, prevents excessive garbage collection,
      // and avoids layout thrashing by eliminating thousands of redundant DOM writes to `document.title` and `setTimeout`/`clearTimeout`
      // calls during standard mouse movements and keystrokes.
      const now = Date.now();
      if (now - lastReset < 1000) return;
      lastReset = now;

      if (document.title !== original) {
        document.title = original;
      }

      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        document.title = titles[titleIndex % titles.length];
        titleIndex++;
        markEggSeen("idle-title");
      }, 30000);
    };
    reset();
    window.addEventListener("mousemove", reset, { passive: true });
    window.addEventListener("keydown", reset, { passive: true });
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

  if (isMobile) return null;

  return (
    <>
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

    </>
  );
}
