"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Flame, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const roasts = [
  {
    title: "The &ldquo;Callback Pyramid&rdquo;",
    language: "JavaScript",
    bad: `getUser(id, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      render(comments);
    });
  });
});`,
    good: `const user = await getUser(id);
const posts = await getPosts(user.id);
const comments = await getComments(posts[0].id);
render(comments);`,
    roast: "This is the callback version of Inception — layers within layers. One more level and you would need a whiteboard to debug it. Async/await was invented exactly for this reason.",
  },
  {
    title: "The &ldquo;Magic Number Factory&rdquo;",
    language: "JavaScript",
    bad: `if (status === 2) {
  // do something
} else if (status === 5) {
  // do something else
} else if (status === 8) {
  // ...
}`,
    good: `const STATUS = { PENDING: 2, SHIPPED: 5, CANCELLED: 8 };

if (status === STATUS.PENDING) { ... }
else if (status === STATUS.SHIPPED) { ... }`,
    roast: "Numbers without names are like inside jokes at a party — only you understand them. Six months from now, even you won't know what 8 means. Name your constants like an adult.",
  },
  {
    title: "The &ldquo;If-Else Chain of Doom&rdquo;",
    language: "JavaScript",
    bad: `function getRole(role) {
  if (role === "admin") return 1;
  else if (role === "editor") return 2;
  else if (role === "viewer") return 3;
  else if (role === "moderator") return 4;
  else if (role === "guest") return 5;
  else return 0;
}`,
    good: `const ROLE_MAP = {
  admin: 1, editor: 2, viewer: 3,
  moderator: 4, guest: 5,
};

const getRole = (role) => ROLE_MAP[role] ?? 0;`,
    roast: "This function has more else-ifs than a teenager has excuses. Use an object map. It is faster, cleaner, and does not need 15 lines to say what could be said in 2.",
  },
  {
    title: "The &ldquo;console.log Debugging Suite&rdquo;",
    language: "JavaScript",
    bad: `function calculateTotal(items) {
  console.log("items:", items);
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    console.log("item:", items[i]);
    total += items[i].price;
    console.log("running total:", total);
  }
  console.log("final total:", total);
  return total;
}`,
    good: `// Use debugger, breakpoints, or a proper logger
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}`,
    roast: "Four console.logs for a 10-line function. This is not debugging — this is journaling. Learn breakpoints. Your console will thank you.",
  },
];

const CodeRoastPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Flame className="h-4 w-4" />
          Code Roast
        </Badge>
        <Heading>Bad Code. Honest Reviews.</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Real code patterns that made me cry. Each one comes with a fix and a roast.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-8 mt-4">
          {roasts.map((r, i) => (
            <section key={i} className="border border-border rounded-xl bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20">
                  {r.language}
                </span>
                <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  Roast #{i + 1}
                </span>
              </div>
              <h2 className="text-lg font-rubik font-bold text-foreground mb-4" dangerouslySetInnerHTML={{ __html: r.title }} />

              <h3 className="text-sm font-rubik font-semibold text-red-500 mb-2">Before (painful)</h3>
              <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-red-400 overflow-x-auto mb-4">{r.bad}</pre>

              <h3 className="text-sm font-rubik font-semibold text-emerald-500 mb-2">After (better)</h3>
              <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto mb-4">{r.good}</pre>

              <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
                <p className="text-sm text-amber-600 font-poppins">{r.roast}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CodeRoastPage;
