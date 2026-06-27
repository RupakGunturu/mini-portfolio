"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Globe, ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const apis = [
  {
    name: "OpenWeatherMap",
    url: "https://openweathermap.org/api",
    desc: "Current weather, forecasts, and historical data for any location on Earth. Free tier gives 1,000 calls/day.",
    example: "GET api.openweathermap.org/data/2.5/weather?q=London",
    build: "A weather dashboard, travel planner, or gardening app.",
  },
  {
    name: "Pokémon API",
    url: "https://pokeapi.co",
    desc: "Complete Pokémon data — species, abilities, moves, types, and sprites. Completely free, no key needed.",
    example: "GET pokeapi.co/api/v2/pokemon/pikachu",
    build: "A Pokédex app, battle simulator, or team builder.",
  },
  {
    name: "REST Countries",
    url: "https://restcountries.com",
    desc: "Country data — name, capital, population, flag, currencies, languages, and more.",
    example: "GET restcountries.com/v3.1/name/india",
    build: "A country explorer, flag quiz game, or travel app.",
  },
  {
    name: "NASA Open APIs",
    url: "https://api.nasa.gov",
    desc: "Astronomy Picture of the Day, Mars Rover photos, near-earth object data, and satellite imagery.",
    example: "GET api.nasa.gov/planetary/apod?api_key=DEMO_KEY",
    build: "A space gallery, daily space facts app, or Mars photo viewer.",
  },
  {
    name: "GitHub REST API",
    url: "https://docs.github.com/en/rest",
    desc: "Access repos, users, issues, commits, and more. 5,000 requests/hour authenticated.",
    example: "GET api.github.com/users/octocat/repos",
    build: "A portfolio generator, repo stats dashboard, or contribution tracker.",
  },
  {
    name: "JokeAPI",
    url: "https://v2.jokeapi.dev",
    desc: "Programming, dark, and general jokes with optional filtering. No auth needed.",
    example: "GET v2.jokeapi.dev/joke/Programming?type=single",
    build: "A joke generator, icebreaker app, or slack bot.",
  },
];

const ApiExplorerPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Globe className="h-4 w-4" />
          API Explorer
        </Badge>
        <Heading>Free APIs for Projects</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Public APIs that actually work. No auth required (or free tier available).
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          {apis.map((api) => (
            <section key={api.name} className="border border-border rounded-xl bg-card p-6">
              <h2 className="text-lg font-rubik font-bold text-foreground mb-2">{api.name}</h2>
              <a
                href={api.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[hsl(var(--primary-sky))] hover:underline mb-3"
              >
                {api.url.replace("https://", "")}
                <ExternalLink className="w-3 h-3" />
              </a>
              <p className="text-sm text-muted-foreground mb-3">{api.desc}</p>
              <pre className="bg-secondary/50 rounded-lg p-3 text-xs font-mono text-foreground overflow-x-auto mb-3">{api.example}</pre>
              <p className="text-xs text-muted-foreground/60"><strong>What to build:</strong> {api.build}</p>
            </section>
          ))}

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Quick Start Pattern</h2>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto">
{`const res = await fetch("https://api.example.com/data");
const data = await res.json();
console.log(data);`}
            </pre>
            <p className="text-sm text-muted-foreground mt-2">
              Always wrap in try/catch and handle loading/error states. Free APIs can be unreliable.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ApiExplorerPage;
