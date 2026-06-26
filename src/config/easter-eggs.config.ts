export interface EasterEgg {
  id: string;
  title: string;
  description: string;
  trigger: string;
  category: "keyboard" | "mouse" | "time" | "hidden" | "audio";
  hint?: string;
}

export const easterEggs: EasterEgg[] = [
  {
    id: "logo-unlock",
    title: "Logo Secret",
    description: "Click the logo 7 times quickly",
    trigger: "Click logo 7 times",
    category: "mouse",
    hint: "7 clicks on the right spot...",
  },
  {
    id: "right-click-menu",
    title: "Custom Context Menu",
    description: "Right-click reveals a custom menu",
    trigger: "Right-click anywhere",
    category: "mouse",
  },
  {
    id: "idle-title",
    title: "Bored Tab",
    description: "Tab title changes when you're away",
    trigger: "Stay idle for 30 seconds",
    category: "time",
    hint: "Leave the tab open...",
  },
  {
    id: "vim-easter-egg",
    title: "Vim Mode",
    description: "Type :wq in the search bar",
    trigger: "Type :wq in search",
    category: "keyboard",
    hint: "Vim users will understand...",
  },
  {
    id: "monday-mode",
    title: "Monday Morning Mode",
    description: "Special greeting on Monday mornings",
    trigger: "Visit on Monday before 10am",
    category: "time",
  },
  {
    id: "late-night-bio",
    title: "Late Night Confessions",
    description: "Honest bio after midnight",
    trigger: "Visit after midnight",
    category: "time",
  },
  {
    id: "alt-h-hire",
    title: "Hire Me Shortcut",
    description: "Alt+H shows a hire me popup",
    trigger: "Press Alt+H",
    category: "keyboard",
  },
  {
    id: "question-mark",
    title: "Command Palette",
    description: "Press ? for quick navigation",
    trigger: "Press ?",
    category: "keyboard",
  },
  {
    id: "battery-low",
    title: "Battery Alert",
    description: "Shows alert when battery is low",
    trigger: "Battery below 20%",
    category: "hidden",
  },
  {
    id: "visitor-anniversary",
    title: "Welcome Back",
    description: "Special message for returning visitors",
    trigger: "Visit the site again",
    category: "hidden",
    hint: "Come back tomorrow...",
  },
  {
    id: "secret-page",
    title: "Secret Page",
    description: "Hidden page with a surprise",
    trigger: "Navigate to /secret",
    category: "hidden",
  },
  {
    id: "devtools-love",
    title: "Console Art",
    description: "Beautiful ASCII art in console",
    trigger: "Open console on load",
    category: "hidden",
  },
];
