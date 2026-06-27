"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { FileWarning, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const statusCodes = [
  { code: 200, name: "OK", meaning: "Everything worked. The request succeeded.", color: "text-emerald-500" },
  { code: 201, name: "Created", meaning: "A new resource was successfully created (usually after a POST).", color: "text-emerald-500" },
  { code: 204, name: "No Content", meaning: "The request succeeded but there is nothing to send back.", color: "text-emerald-500" },
  { code: 301, name: "Moved Permanently", meaning: "The resource has a new permanent URL. Browsers auto-redirect.", color: "text-blue-500" },
  { code: 302, name: "Found (Temporary Redirect)", meaning: "The resource is temporarily at another URL.", color: "text-blue-500" },
  { code: 400, name: "Bad Request", meaning: "The server couldn't understand the request. Usually malformed syntax.", color: "text-amber-500" },
  { code: 401, name: "Unauthorized", meaning: "You need to authenticate first. No token or invalid credentials.", color: "text-amber-500" },
  { code: 403, name: "Forbidden", meaning: "You are authenticated but don't have permission to access this.", color: "text-amber-500" },
  { code: 404, name: "Not Found", meaning: "The requested resource doesn't exist on the server.", color: "text-amber-500" },
  { code: 405, name: "Method Not Allowed", meaning: "The HTTP method used (e.g. DELETE) isn't supported for this endpoint.", color: "text-amber-500" },
  { code: 408, name: "Request Timeout", meaning: "The server timed out waiting for the client to send a request.", color: "text-amber-500" },
  { code: 429, name: "Too Many Requests", meaning: "You hit the rate limit. Slow down.", color: "text-red-500" },
  { code: 500, name: "Internal Server Error", meaning: "Something went wrong on the server. The generic catch-all.", color: "text-red-500" },
  { code: 502, name: "Bad Gateway", meaning: "A server acting as a gateway got an invalid response from the upstream server.", color: "text-red-500" },
  { code: 503, name: "Service Unavailable", meaning: "The server is temporarily overloaded or down for maintenance.", color: "text-red-500" },
  { code: 504, name: "Gateway Timeout", meaning: "The upstream server didn't respond in time.", color: "text-red-500" },
];

const BehindTheErrorPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <FileWarning className="h-4 w-4" />
          Behind the Error
        </Badge>
        <Heading>HTTP Status Codes Decoded</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Every status code tells a story. Here is what each one is really saying.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">2xx — Success</h2>
            <div className="space-y-3">
              {statusCodes.filter(s => s.code < 300).map(s => (
                <div key={s.code} className="flex items-start gap-4">
                  <span className={`font-mono text-sm font-bold ${s.color} min-w-[60px]`}>{s.code}</span>
                  <div>
                    <span className="text-sm font-rubik font-semibold text-foreground">{s.name}</span>
                    <p className="text-sm text-muted-foreground">{s.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">3xx — Redirection</h2>
            <div className="space-y-3">
              {statusCodes.filter(s => s.code >= 300 && s.code < 400).map(s => (
                <div key={s.code} className="flex items-start gap-4">
                  <span className={`font-mono text-sm font-bold ${s.color} min-w-[60px]`}>{s.code}</span>
                  <div>
                    <span className="text-sm font-rubik font-semibold text-foreground">{s.name}</span>
                    <p className="text-sm text-muted-foreground">{s.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">4xx — Client Error</h2>
            <div className="space-y-3">
              {statusCodes.filter(s => s.code >= 400 && s.code < 500).map(s => (
                <div key={s.code} className="flex items-start gap-4">
                  <span className={`font-mono text-sm font-bold ${s.color} min-w-[60px]`}>{s.code}</span>
                  <div>
                    <span className="text-sm font-rubik font-semibold text-foreground">{s.name}</span>
                    <p className="text-sm text-muted-foreground">{s.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">5xx — Server Error</h2>
            <div className="space-y-3">
              {statusCodes.filter(s => s.code >= 500).map(s => (
                <div key={s.code} className="flex items-start gap-4">
                  <span className={`font-mono text-sm font-bold ${s.color} min-w-[60px]`}>{s.code}</span>
                  <div>
                    <span className="text-sm font-rubik font-semibold text-foreground">{s.name}</span>
                    <p className="text-sm text-muted-foreground">{s.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Quick Rule of Thumb</h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
              <li><strong className="text-emerald-500">2xx</strong> — Everything is fine. Move along.</li>
              <li><strong className="text-blue-500">3xx</strong> — You are being redirected somewhere.</li>
              <li><strong className="text-amber-500">4xx</strong> — You messed up. Check your request.</li>
              <li><strong className="text-red-500">5xx</strong> — The server messed up. Not your fault.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default BehindTheErrorPage;
