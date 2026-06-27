"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { BookMarked, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const terms = [
  { term: "API", def: "Application Programming Interface — a set of rules that lets one piece of software talk to another." },
  { term: "Async / Await", def: "A modern JavaScript syntax for handling promises. Makes async code read like sync code." },
  { term: "Bundle Size", def: "The total size of all JavaScript your app ships to the browser. Smaller = faster load times." },
  { term: "CDN", def: "Content Delivery Network — a network of servers that serve static files from the location nearest to the user." },
  { term: "Closure", def: "A function that remembers the variables from where it was defined, even after the outer function has returned." },
  { term: "CORS", def: "Cross-Origin Resource Sharing — a browser security mechanism that controls which domains can access your server." },
  { term: "CRUD", def: "Create, Read, Update, Delete — the four basic operations for any persistent storage system." },
  { term: "DOM", def: "Document Object Model — the browser's tree representation of your HTML that JavaScript manipulates." },
  { term: "DRY", def: "Don't Repeat Yourself — the principle of reducing code duplication by abstracting repeated logic." },
  { term: "Endpoint", def: "A specific URL your API exposes. Each endpoint handles one type of request (e.g. GET /users)." },
  { term: "ESLint", def: "A static analysis tool that catches syntax errors, enforces code style, and prevents bugs before runtime." },
  { term: "Git", def: "A version control system that tracks changes to your code. The industry standard for collaboration." },
  { term: "Hoisting", def: "JavaScript's behavior of moving variable and function declarations to the top of their scope before execution." },
  { term: "IIFE", def: "Immediately Invoked Function Expression — a function that runs the moment it's defined." },
  { term: "JSON", def: "JavaScript Object Notation — a lightweight text format for storing and transporting data." },
  { term: "JWT", def: "JSON Web Token — a compact, self-contained token for securely transmitting information between parties." },
  { term: "Middleware", def: "A function that runs between the request and the response. Common in Express for logging, auth, etc." },
  { term: "Monorepo", def: "A single repository that contains multiple projects or packages. Popularized by Google and Meta." },
  { term: "Polyfill", def: "A piece of code that adds modern functionality to older browsers that don't natively support it." },
  { term: "Promise", def: "An object representing the eventual completion (or failure) of an asynchronous operation." },
  { term: "REST", def: "Representational State Transfer — an architectural style for designing networked APIs using HTTP methods." },
  { term: "SDK", def: "Software Development Kit — a collection of tools, libraries, and docs for building on a specific platform." },
  { term: "SSR / CSR", def: "Server-Side Rendering renders pages on the server. Client-Side Rendering renders them in the browser." },
  { term: "Tree Shaking", def: "A build step that removes unused exports from your final bundle. Smaller code, faster apps." },
  { term: "Webhook", def: "An HTTP callback that automatically sends data to another system when an event occurs." },
];

const DevVocabularyPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <BookMarked className="h-4 w-4" />
          Dev Vocabulary
        </Badge>
        <Heading>Speak the Language</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Every developer term you will hear — explained in one clear sentence. No jargon.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">A–Z of Dev Terms</h2>
            <div className="space-y-5">
              {terms.map(({ term, def }) => (
                <div key={term} className="flex items-start gap-4">
                  <span className="font-rubik font-bold text-sm text-[hsl(var(--primary-sky))] whitespace-nowrap min-w-[120px]">
                    {term}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{def}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">How to Use This</h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
              <li>Heard a term you don't know? Come here first.</li>
              <li>Each definition is exactly one sentence — because you don't need a paragraph.</li>
              <li>Terms are updated as I encounter new ones in the wild.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DevVocabularyPage;
