const { performance } = require('node:perf_hooks');

const TAG_STYLES = {
  'Next.js': 'bg-slate-100 text-slate-700 border-slate-200',
  'Nextjs': 'bg-slate-100 text-slate-700 border-slate-200',
  'AI': 'bg-purple-50 text-purple-700 border-purple-200',
  'Freelancing': 'bg-amber-50 text-amber-700 border-amber-200',
  'Shadcn UI': 'bg-blue-50 text-blue-700 border-blue-200',
  'Shadcn Ui': 'bg-blue-50 text-blue-700 border-blue-200',
  'Shadcnui': 'bg-blue-50 text-blue-700 border-blue-200',
  'Tailwind CSS': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'Typescript': 'bg-rose-50 text-rose-700 border-rose-200',
  'MySQL': 'bg-orange-50 text-orange-700 border-orange-200',
  'Zustand': 'bg-violet-50 text-violet-700 border-violet-200',
  'Supabase': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Npx': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Library': 'bg-pink-50 text-pink-700 border-pink-200',
  'Zod': 'bg-teal-50 text-teal-700 border-teal-200',
  'React Hook Form': 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  'Redis': 'bg-red-50 text-red-700 border-red-200',
  'Authjs': 'bg-green-50 text-green-700 border-green-200',
  'Reactjs': 'bg-blue-50 text-blue-700 border-blue-200',
  'Javascript': 'bg-yellow-50 text-yellow-700 border-yellow-200',
  'Tailwindcss': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'jsPDF': 'bg-gray-50 text-gray-700 border-gray-200',
  'html2canvas': 'bg-gray-50 text-gray-700 border-gray-200'
};

const ITERATIONS = 1000000;
const TAG_TO_LOOKUP = 'Reactjs'; // A tag present in the map

function runUnoptimized() {
  const start = performance.now();
  for (let i = 0; i < ITERATIONS; i++) {
    const tagStyles = {
      'Next.js': 'bg-slate-100 text-slate-700 border-slate-200',
      'Nextjs': 'bg-slate-100 text-slate-700 border-slate-200',
      'AI': 'bg-purple-50 text-purple-700 border-purple-200',
      'Freelancing': 'bg-amber-50 text-amber-700 border-amber-200',
      'Shadcn UI': 'bg-blue-50 text-blue-700 border-blue-200',
      'Shadcn Ui': 'bg-blue-50 text-blue-700 border-blue-200',
      'Shadcnui': 'bg-blue-50 text-blue-700 border-blue-200',
      'Tailwind CSS': 'bg-cyan-50 text-cyan-700 border-cyan-200',
      'Typescript': 'bg-rose-50 text-rose-700 border-rose-200',
      'MySQL': 'bg-orange-50 text-orange-700 border-orange-200',
      'Zustand': 'bg-violet-50 text-violet-700 border-violet-200',
      'Supabase': 'bg-emerald-50 text-emerald-700 border-emerald-200',
      'Npx': 'bg-indigo-50 text-indigo-700 border-indigo-200',
      'Library': 'bg-pink-50 text-pink-700 border-pink-200',
      'Zod': 'bg-teal-50 text-teal-700 border-teal-200',
      'React Hook Form': 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
      'Redis': 'bg-red-50 text-red-700 border-red-200',
      'Authjs': 'bg-green-50 text-green-700 border-green-200',
      'Reactjs': 'bg-blue-50 text-blue-700 border-blue-200',
      'Javascript': 'bg-yellow-50 text-yellow-700 border-yellow-200',
      'Tailwindcss': 'bg-cyan-50 text-cyan-700 border-cyan-200',
      'jsPDF': 'bg-gray-50 text-gray-700 border-gray-200',
      'html2canvas': 'bg-gray-50 text-gray-700 border-gray-200'
    };
    const style = tagStyles[TAG_TO_LOOKUP];
  }
  const end = performance.now();
  return end - start;
}

function runOptimized() {
  const start = performance.now();
  for (let i = 0; i < ITERATIONS; i++) {
    const style = TAG_STYLES[TAG_TO_LOOKUP];
  }
  const end = performance.now();
  return end - start;
}

console.log(`Running benchmark with ${ITERATIONS} iterations...`);

// Warmup
runUnoptimized();
runOptimized();

const unoptimizedTime = runUnoptimized();
const optimizedTime = runOptimized();

console.log(`Unoptimized (object creation in loop): ${unoptimizedTime.toFixed(2)}ms`);
console.log(`Optimized (static object lookup):      ${optimizedTime.toFixed(2)}ms`);
console.log(`Improvement: ${(unoptimizedTime / optimizedTime).toFixed(2)}x faster`);
