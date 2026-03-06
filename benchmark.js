const { performance } = require('perf_hooks');

const hobbies = [
  "Coding",
  "Playing Games",
  "Watching Anime",
  "Content Writing",
  "Creating Cool Projects",
];

const ITERATIONS = 1000000;

function withObjects() {
  let count = 0;
  for (let i = 0; i < ITERATIONS; i++) {
    const items = hobbies.map((hobby) => ({ hobby }));
    for (let j = 0; j < items.length; j++) {
      count += items[j].hobby.length;
    }
  }
  return count;
}

function directly() {
  let count = 0;
  for (let i = 0; i < ITERATIONS; i++) {
    const items = hobbies;
    for (let j = 0; j < items.length; j++) {
      count += items[j].length;
    }
  }
  return count;
}

// Warm up
withObjects();
directly();

const startObjects = performance.now();
withObjects();
const endObjects = performance.now();

const startDirect = performance.now();
directly();
const endDirect = performance.now();

console.log(`With Object Creation: ${(endObjects - startObjects).toFixed(2)} ms`);
console.log(`Direct Mapping: ${(endDirect - startDirect).toFixed(2)} ms`);
console.log(`Improvement: ${(((endObjects - startObjects) - (endDirect - startDirect)) / (endObjects - startObjects) * 100).toFixed(2)}%`);
