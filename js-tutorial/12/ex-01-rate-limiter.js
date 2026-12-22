// 文件名：ex-01-rate-limiter.js   运行：node ex-01-rate-limiter.js
'use strict';

function createRateLimiter({ limit, windowMs }) {
  const buckets = new Map();   // 闭包持有，外部拿不到

  return function hit(key) {
    const now = Date.now();
    const bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, remaining: limit - 1 };
    }

    if (bucket.count >= limit) {
      return { allowed: false, remaining: 0, retryAfterMs: bucket.resetAt - now };
    }

    bucket.count++;
    return { allowed: true, remaining: limit - bucket.count };
  };
}

const limiter = createRateLimiter({ limit: 3, windowMs: 1000 });

for (let i = 1; i <= 4; i++) {
  const r = limiter('1.2.3.4');
  console.log(`第 ${i} 次`, r.allowed ? `允许，剩 ${r.remaining}` : `拒绝，${r.retryAfterMs}ms 后再试`);
}
// 第 1 次 允许，剩 2
// 第 2 次 允许，剩 1
// 第 3 次 允许，剩 0
// 第 4 次 拒绝，约 1000ms 后再试（实际是剩余毫秒数，每次跑略有差异）

console.log('另一个 IP 不受影响:', limiter('5.6.7.8').allowed);   // true