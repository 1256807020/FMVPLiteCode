// 文件名：ex-02-search-pipeline.js   运行：node ex-02-search-pipeline.js
'use strict';
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));

class LRU {
  constructor(limit) { this.limit = limit; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return undefined;
    const v = this.map.get(k); this.map.delete(k); this.map.set(k, v); return v;
  }
  set(k, v) {
    this.map.delete(k); this.map.set(k, v);
    if (this.map.size > this.limit) this.map.delete(this.map.keys().next().value);
  }
}

const cache = new LRU(2);
const results = [];
const render = (text) => { results.push(text); console.log('渲染:', text); };
const fetchList = (q) => sleep(q.length * 15, `结果(${q})`);
const remote = async (q) => {
  const hit = cache.get(q);
  if (hit) { console.log('缓存命中:', q); return hit; }
  const v = await fetchList(q);
  cache.set(q, v);
  return v;
};

let seq = 0;
let latest = 0;
async function search(q) {
  const id = ++seq;
  latest = id;
  const text = await remote(q);
  if (id !== latest) { console.log('丢弃过期:', text); return; }   // 只认最新那次
  render(text);
}

(async () => {
  await search('js');       // 30ms
  await search('node');     // 60ms
  await search('js');       // 命中缓存
  console.log('最终屏幕:', results.join(' | '));
})();
// 渲染: 结果(js)
// 渲染: 结果(node)
// 缓存命中: js
// 渲染: 结果(js)
// 最终屏幕: 结果(js) | 结果(node) | 结果(js)