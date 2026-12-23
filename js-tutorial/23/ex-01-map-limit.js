// 文件名：ex-01-map-limit.js   运行：node ex-01-map-limit.js
'use strict';

const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  let active = 0;
  let peak = 0;

  async function worker() {
    while (cursor < items.length) {
      const i = cursor++;              // 同步取号，不会抢到同一个
      active++;
      peak = Math.max(peak, active);
      results[i] = await fn(items[i], i);
      active--;
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return { results, peak };
}

const items = Array.from({ length: 12 }, (_, i) => i + 1);

mapLimit(items, 3, (n) => sleep(20, n * 10)).then(({ results, peak }) => {
  console.log('结果:', results.join(','));
  // 结果: 10,20,30,40,50,60,70,80,90,100,110,120
  console.log('峰值并发:', peak);
  // 峰值并发: 3
});