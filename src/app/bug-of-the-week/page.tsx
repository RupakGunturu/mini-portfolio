"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const BugOfTheWeekPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <AlertTriangle className="h-4 w-4" />
          Bug of the Week
        </Badge>
        <Heading>Cannot read properties of undefined (reading &apos;map&apos;)</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            One bug. Why it happens. How to fix it. What to never forget.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-500 border border-sky-500/20">JavaScript</span>
              <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">React</span>
              <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Difficulty: Beginner</span>
            </div>
            <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm text-red-400">
              TypeError: Cannot read properties of undefined (reading &apos;map&apos;)
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              You&apos;ve seen this. You&apos;ve stared at it at 1am wondering why your perfectly written <code className="text-xs bg-secondary px-1 py-0.5 rounded">.map()</code> is somehow broken.
            </p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">What&apos;s Actually Happening</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              JavaScript is trying to call <code className="text-xs bg-secondary px-1 py-0.5 rounded">.map()</code> on a value that is <code className="text-xs bg-secondary px-1 py-0.5 rounded">undefined</code>.
              The <code className="text-xs bg-secondary px-1 py-0.5 rounded">.map()</code> method only works on arrays. If the variable you&apos;re calling it on hasn&apos;t loaded yet,
              or came back as <code className="text-xs bg-secondary px-1 py-0.5 rounded">undefined</code> from an API, JavaScript throws this error.
            </p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The Code That Breaks</h2>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-3">
{`function ProductList() {
  const [products, setProducts] = useState();  // ← undefined by default

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    &lt;div&gt;
      {products.map(p => (   // ← ERROR on first render
        &lt;p key={p.id}&gt;{p.name}&lt;/p&gt;
      ))}
    &lt;/div&gt;
  );
}`}
            </pre>
            <p className="text-sm text-muted-foreground">
              <strong>Why it breaks:</strong> On the very first render, <code className="text-xs bg-secondary px-1 py-0.5 rounded">products</code> is <code className="text-xs bg-secondary px-1 py-0.5 rounded">undefined</code> because the API call hasn&apos;t finished yet.
            </p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The Fix</h2>
            <h3 className="text-sm font-rubik font-semibold text-foreground mb-2">Option 1 — Initialize with an empty array</h3>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto mb-4">
const [products, setProducts] = useState([]);  // ✅ empty array, not undefined
            </pre>

            <h3 className="text-sm font-rubik font-semibold text-foreground mb-2">Option 2 — Guard with optional chaining</h3>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto mb-4">
{`{products?.map(p => (
  &lt;p key={p.id}&gt;{p.name}&lt;/p&gt;
))}`}
            </pre>

            <h3 className="text-sm font-rubik font-semibold text-foreground mb-2">Option 3 — Loading state (best practice)</h3>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto">
{`function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return &lt;p&gt;Loading...&lt;/p&gt;;

  return (
    &lt;div&gt;
      {products.map(p => (
        &lt;p key={p.id}&gt;{p.name}&lt;/p&gt;
      ))}
    &lt;/div&gt;
  );
}`}
            </pre>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Prevention Rule</h2>
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-4">
              <p className="text-sm text-emerald-600 font-poppins font-medium">
                Never initialize state that will be an array as anything other than <code className="text-xs bg-emerald-500/10 px-1 py-0.5 rounded">[]</code>.
              </p>
            </div>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mt-3">
{`const [items, setItems] = useState([]);
const [user, setUser] = useState(null);
const [count, setCount] = useState(0);`}
            </pre>
          </section>
        </div>
      </div>
    </div>
  );
};

export default BugOfTheWeekPage;
