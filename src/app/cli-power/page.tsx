"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Terminal, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const commands = [
  { cmd: "ctrl + r", desc: "Reverse search through your command history. Start typing and matching commands appear. Saves hours of pressing up-arrow." },
  { cmd: "ctrl + w", desc: "Delete the word before the cursor. Faster than holding backspace." },
  { cmd: "ctrl + u", desc: "Clear the entire line before the cursor. Useful when you mess up a long command." },
  { cmd: "ctrl + a / ctrl + e", desc: "Jump to the beginning (A) or end (E) of the line. Stops you from holding arrow keys." },
  { cmd: "!!", desc: "Re-run the last command. Great for: `sudo !!` when you forget to sudo." },
  { cmd: "!$", desc: "Reuse the last argument of the previous command. `mkdir new-project && cd !$`" },
];

const powerCommands = [
  { cmd: "grep -r", desc: "Search recursively in files. `grep -ri 'function' src/` — case-insensitive search across all files." },
  { cmd: "find", desc: "Find files by name. `find . -name '*.tsx'` — list all TSX files in current directory." },
  { cmd: "sed", desc: "Find and replace across files. `sed -i 's/old/new/g' file.txt` — replace all occurrences." },
  { cmd: "curl", desc: "Make HTTP requests from the terminal. `curl -I https://example.com` — check response headers." },
  { cmd: "history | grep", desc: "Search your command history. `history | grep docker` — find that docker command you ran yesterday." },
  { cmd: "ps aux | grep", desc: "Find running processes. `ps aux | grep node` — check if your Node server is still running." },
];

const CliPowerPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Terminal className="h-4 w-4" />
          CLI Power
        </Badge>
        <Heading>Terminal Shortcuts Every Dev Should Know</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Stop clicking. Start flying.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">⌨️ Essential Shortcuts</h2>
            <div className="space-y-4">
              {commands.map(({ cmd, desc }) => (
                <div key={cmd}>
                  <code className="text-xs bg-secondary px-2 py-0.5 rounded font-mono text-[hsl(var(--primary-sky))]">{cmd}</code>
                  <p className="text-sm text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">🛠️ Power Commands</h2>
            <div className="space-y-4">
              {powerCommands.map(({ cmd, desc }) => (
                <div key={cmd}>
                  <code className="text-xs bg-secondary px-2 py-0.5 rounded font-mono text-[hsl(var(--primary-sky))]">{cmd}</code>
                  <p className="text-sm text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">One-Liner Tricks</h2>
            <div className="space-y-3">
              <div>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-2">find . -type f -name "*.log" -exec rm {} \;</pre>
                <p className="text-xs text-muted-foreground">Delete all .log files in the current directory tree.</p>
              </div>
              <div>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-2">tar -czf archive.tar.gz folder/</pre>
                <p className="text-xs text-muted-foreground">Compress a folder into a .tar.gz archive.</p>
              </div>
              <div>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-2">alias gs="git status"</pre>
                <p className="text-xs text-muted-foreground">Create a permanent shortcut. Add to your ~/.bashrc or ~/.zshrc.</p>
              </div>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The One Tool Worth Installing</h2>
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-4">
              <p className="text-sm text-emerald-600 font-poppins font-medium">
                Install <strong>fzf</strong> (fuzzy finder). Press ctrl+r and start typing — it searches your entire command history with fuzzy matching.
                Life changing.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CliPowerPage;
