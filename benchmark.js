const charset = "abcdefghijklmnopqrstuvwxyz";

const randomCharsOld = (length) => {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += charset[Math.floor(Math.random() * charset.length)];
  }
  return result;
};

const randomCharsNew3 = (length) => {
  let result = new Array(length);
  for (let i = 0; i < length; i++) {
    result[i] = charset[Math.floor(Math.random() * charset.length)];
  }
  return result.join('');
};

const benchmark = (fn, iterations, length) => {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    fn(length);
  }
  return performance.now() - start;
};

const iterations = 10000;
const length = 50;

console.log("Warming up...");
benchmark(randomCharsOld, 1000, length);
benchmark(randomCharsNew3, 1000, length);

console.log(`Old: ${benchmark(randomCharsOld, iterations, length)} ms`);
console.log(`New3 (Array + join): ${benchmark(randomCharsNew3, iterations, length)} ms`);
