"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Users, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const CollabCornerPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Users className="h-4 w-4" />
          Collab Corner
        </Badge>
        <Heading>Pull Request Etiquette</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Rules for sending and reviewing PRs without burning bridges.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">For the PR Author</h2>
            <div className="space-y-4">
              {[
                { rule: "Keep PRs small", why: "A 200-line PR gets reviewed. A 2000-line PR gets skimmed and merged with bugs." },
                { rule: "Write a good title", why: "Fix bug should be Fix login crash on empty email field. Be specific." },
                { rule: "Describe what and why", why: "Tell the reviewer what changed and why. Context saves hours of back-and-forth." },
                { rule: "Link the issue", why: "If there is a ticket or issue, link it. The reviewer shouldn't have to search." },
                { rule: "Screenshot UI changes", why: "A picture of the new button is worth 100 words of description." },
                { rule: "Mark draft PRs clearly", why: "Use GitHub Draft PR or prefix with [WIP] so nobody wastes time reviewing unfinished code." },
              ].map(({ rule, why }) => (
                <div key={rule}>
                  <h3 className="text-sm font-rubik font-semibold text-foreground">{rule}</h3>
                  <p className="text-sm text-muted-foreground">{why}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">For the Reviewer</h2>
            <div className="space-y-4">
              {[
                { rule: "Review within 24 hours", why: "Blocked PRs kill momentum. If you cannot review, say so." },
                { rule: "Focus on logic, not style", why: "If the team has a formatter, let it handle style. Review what matters." },
                { rule: "Ask questions, don't demand", why: "Instead of This is wrong, say Have you considered X? It changes the tone completely." },
                { rule: "Praise good code", why: "A quick Nice approach on a well-written function makes the author's day." },
                { rule: "Be specific about issues", why: "This doesn't work is useless. Line 42 will throw if users is empty is actionable." },
              ].map(({ rule, why }) => (
                <div key={rule}>
                  <h3 className="text-sm font-rubik font-semibold text-foreground">{rule}</h3>
                  <p className="text-sm text-muted-foreground">{why}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Git Branch Naming Convention</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Prefix</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">Use For</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4 font-mono text-xs">feat/</td><td className="py-2">New feature (e.g. feat/add-login-page)</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4 font-mono text-xs">fix/</td><td className="py-2">Bug fix</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4 font-mono text-xs">refactor/</td><td className="py-2">Code cleanup without changing behavior</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4 font-mono text-xs">docs/</td><td className="py-2">Documentation changes</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4 font-mono text-xs">chore/</td><td className="py-2">Build, config, dependencies</td></tr>
                  <tr><td className="py-2 pr-4 font-mono text-xs">test/</td><td className="py-2">Adding or updating tests</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The Golden Rule</h2>
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-4">
              <p className="text-sm text-emerald-600 font-poppins font-medium">
                Review code the way you want your code to be reviewed. Kind. Specific. Timely.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CollabCornerPage;
