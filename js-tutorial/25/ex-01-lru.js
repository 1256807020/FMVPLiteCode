// 文件名：ex-01-lru.js   运行：node ex-01-lru.js
'use strict';

class LRU {
  constructor(limit) { this.limit = limit; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return undefined;
    const v = this.map.get(k);
    this.map.delete(k);
    this.map.set(k, v);
    return v;
  }
  set(k, v) {
    this.map.delete(k);
    this.map.set(k, v);
    if (this.map.size > this.limit) this.map.delete(this.map.keys().next().value);
  }
  keys() { return [...this.map.keys()]; }
}

const c = new LRU(3);
c.set('a', 1); c.set('b', 2); c.set('c', 3);
console.log('写入 abc:', c.keys().join(','));        // a,b,c
console.log('读 a:', c.get('a'));                     // 1
console.log('读后顺序:', c.keys().join(','));         // b,c,a
c.set('d', 4);
console.log('写 d 淘汰最久未用:', c.keys().join(',')); // c,a,d
console.log('b 还在吗:', c.get('b'));                 // undefined