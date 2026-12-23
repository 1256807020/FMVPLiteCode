// 文件名：pit-03-unbounded.js   运行：node pit-03-unbounded.js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let active = 0;
let peak = 0;

const task = async (id) => {
  active++;
  peak = Math.max(peak, active);
  await sleep(20);
  active--;
  return id;
};

Promise.all(Array.from({ length: 50 }, (_, i) => task(i))).then(() => {
  console.log('峰值并发:', peak);     // 峰值并发: 50
});