"use client";
import { useEffect } from "react";
import { portfolioConfig } from "@/config/portfolio.config";

let logged = false;

export default function ConsoleEasterEgg() {
  useEffect(() => {
    if (logged) return;
    logged = true;
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const c = {
      green:    "#00ff88",
      cyan:     "#00d4ff",
      gold:     "#ffd700",
      divider:  isDark ? "#1e1e1e" : "#999",
      muted:    isDark ? "#aaa"    : "#666",
      label:    isDark ? "#444"    : "#777",
      subtle:   isDark ? "#2a2a2a" : "#bbb",
      footer:   isDark ? "#2a2a2a" : "#888",
    };

    const mono = "font-family: 'Courier New', monospace";

    const ascii = `
 ____  _   _ ____   _    _  __
|  _ \\| | | |  _ \\ / \\  | |/ /
| |_) | | | | |_) / _ \\ | ' / 
|  _ <| |_| |  __/ ___ \\| . \\ 
|_| \\_\\\\___/|_| /_/   \\_\\_|\\_\\`;

    const gName = `
  ____  _   _ _   _ _____ _   _ ____  _   _ 
 / ___|| | | | \\ | |_   _| | | |  _ \\| | | |
| |  _ | | | |  \\| | | | | | | | |_) | | | |
| |_| || |_| | |\\  | | | | |_| |  _ <| |_| |
 \\____|\\___/|_| \\_| |_|  \\___/|_| \\_\\\\___/ `;

    // ASCII — green glow
    console.log(
      `%c${ascii}`,
      `color: ${c.green}; text-shadow: 0 0 10px rgba(0,255,136,0.5); ${mono}; font-size: 11px; line-height: 1.3`
    );

    // Last name — cyan
    console.log(
      `%c${gName}`,
      `color: ${c.cyan}; text-shadow: 0 0 10px rgba(0,212,255,0.4); ${mono}; font-size: 11px; line-height: 1.3`
    );

    // Divider
    console.log(
      "%c──────────────────────────────────────────────────────────",
      `color: ${c.divider}; font-family: monospace`
    );

    // Greeting
    console.log(
      "%c  👋  Hey there, curious developer — I see you inspecting things.",
      `color: ${c.muted}; ${mono}; font-size: 12px`
    );

    console.log(
      "%c──────────────────────────────────────────────────────────",
      `color: ${c.divider}; font-family: monospace`
    );

    // Info table
    const info: [string, string][] = [
      ["  Role   ", portfolioConfig.title + " · Full Stack (MERN)"],
      ["  Stack  ", "React · Next.js · Node.js · TypeScript · MongoDB"],
      ["  Based  ", portfolioConfig.location],
      ["  Status ", "● Open to opportunities"],
      ["  GitHub ", portfolioConfig.socialLinks.github?.replace("https://", "") ?? ""],
      ["  LinkedIn", portfolioConfig.socialLinks.linkedin?.replace("https://", "") ?? ""],
      ["  Email  ", portfolioConfig.email],
    ];

    info.forEach(([label, val]) => {
      console.log(
        `%c${label}%c →  %c${val}`,
        `color: ${c.label}; ${mono}; font-size: 12px`,
        `color: ${c.subtle}; ${mono}; font-size: 12px`,
        `color: ${c.cyan}; ${mono}; font-size: 12px`
      );
    });

    console.log(
      "%c──────────────────────────────────────────────────────────",
      `color: ${c.divider}; font-family: monospace`
    );

    // Warning
    console.log(
      "%c⚠  Inspecting my code? Just ask me directly — I'm nicer than you think 😄",
      `color: ${c.gold}; ${mono}; font-size: 11px`
    );

    // Hire CTA
    console.log(
      `%c\n// ARE YOU HIRING?\nI build fast, accessible, and beautiful digital products.\nIf you like what you see — let's talk.\n\n→ ${portfolioConfig.email}\n→ ${portfolioConfig.socialLinks.linkedin}\n`,
      `color: ${c.green}; ${mono}; font-size: 11px; line-height: 1.8`
    );

    console.log(
      "%c  Built with Next.js · Deployed on Vercel · Made with lots of ☕",
      `color: ${c.footer}; ${mono}; font-size: 10px`
    );
  }, []);

  return null;
}
