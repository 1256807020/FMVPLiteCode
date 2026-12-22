// 文件名：pit-03-cache-leak.js   运行：node pit-03-cache-leak.js
function makeCache() {
  const map = new Map();
  return {
    set: (k, v) => map.set(k, v),
    size: () => map.size,
  };
}

const cache = makeCache();
for (let i = 0; i < 100000; i++) cache.set('key' + i, i);
console.log('无上限缓存条目:', cache.size());   // 100000

// ✅ 有上限 + 最早淘汰（Lite 的限流桶就是用时间清理，思路一致）
function makeBoundedCache(max) {
  const map = new Map();
  return {
    set(k, v) {
      if (map.has(k)) map.delete(k);
      map.set(k, v);
      if (map.size > max) map.delete(map.keys().next().value);   // 淘汰最早插入的
    },
    size: () => map.size,
  };
}

const bounded = makeBoundedCache(3);
['a', 'b', 'c', 'd'].forEach((k) => bounded.set(k, k));
console.log('有上限缓存条目:', bounded.size());  // 3