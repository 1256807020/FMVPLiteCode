// 文件名：pit-04-serial-vs-pool.js   运行：node pit-04-serial-vs-pool.js
'use strict';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ids = Array.from({ length: 12 }, (_, i) => i + 1);

async function mapLimit(items, limit, fn) {
  let cursor = 0;
  const worker = async () => { while (cursor < items.length) { await fn(items[cursor++]); } };
  await Promise.all(Array.from({ length: limit }, worker));
}

(async () => {
  let t = Date.now();
  for (const id of ids) await sleep(20);
  console.log('串行 12 个 × 20ms:', Date.now() - t, 'ms');      // 约 370ms

  t = Date.now();
  await mapLimit(ids, 3, () => sleep(20));
  console.log('并发 3 的 12 个 × 20ms:', Date.now() - t, 'ms');  // 约 120ms
})();