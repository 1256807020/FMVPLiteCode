// 文件名：pit-01-unbounded-cache.js   运行：node pit-01-unbounded-cache.js
'use strict';
const cache = new Map();
for (let i = 0; i < 100000; i++) {
  cache.set(`product:${i}`, { id: i, title: `产品 ${i}` });
}
console.log('没有上限的缓存 size:', cache.size);     // 没有上限的缓存 size: 100000

// 修复：LRU（容量 3 的最小实现）
class LRU {
  constructor(limit) { this.limit = limit; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return undefined;
    const v = this.map.get(k);
    this.map.delete(k); this.map.set(k, v);          // 重新插到队尾 = 标记为"刚用过"
    return v;
  }
  set(k, v) {
    this.map.delete(k);
    this.map.set(k, v);
    if (this.map.size > this.limit) {
      this.map.delete(this.map.keys().next().value); // 队首 = 最久未用
    }
  }
  keys() { return [...this.map.keys()]; }
}

const lru = new LRU(3);
['a', 'b', 'c', 'd'].forEach((k) => lru.set(k, k.toUpperCase()));
console.log('容量 3，写入 4 个后:', lru.keys().join(','));   // b,c,d
lru.get('b');
lru.set('e', 'E');
console.log('访问 b 再写 e 后:', lru.keys().join(','));      // d,b,e