import { performance } from "perf_hooks";

const links = [
  { name: "Linkedin", link: "https://linkedin.com", icon: "Linkedin" },
  { name: "Github", link: "https://github.com", icon: "Github" },
  { name: "Twitter", link: "", icon: "Twitter" },
];

function testFilterMap() {
  return links
    .filter((itm) => itm.link)
    .map((itm, indx) => {
      const timing = 0.55 + indx * 0.125;
      return { name: itm.name, timing, link: itm.link };
    });
}

function testReduce() {
  return links.reduce((acc, itm) => {
    if (itm.link) {
      const indx = acc.length;
      const timing = 0.55 + indx * 0.125;
      acc.push({ name: itm.name, timing, link: itm.link });
    }
    return acc;
  }, [] as any[]);
}

function runBenchmark(name: string, fn: () => void, iterations: number = 1000000) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    fn();
  }
  const end = performance.now();
  console.log(`${name}: ${end - start} ms for ${iterations} iterations`);
  return end - start;
}

// Warmup
for (let i = 0; i < 10000; i++) {
  testFilterMap();
  testReduce();
}

console.log("Starting benchmark...");
const t1 = runBenchmark("filter().map()", testFilterMap);
const t2 = runBenchmark("reduce()", testReduce);

const improvement = ((t1 - t2) / t1) * 100;
console.log(`Improvement: ${improvement.toFixed(2)}%`);
