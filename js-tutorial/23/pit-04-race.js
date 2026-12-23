// 文件名：pit-04-race.js   运行：node pit-04-race.js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const search = (q, ms) => sleep(ms).then(() => `结果(${q})`);
const render = (v) => console.log('界面显示:', v);

search('ab', 50).then(render);    // 先发，慢
search('abc', 10).then(render);   // 后发，快

// 修复：每次请求带自增 id，只认最新那次
let seq = 0;
let latest = 0;
const smartSearch = (q, ms) => {
  const id = ++seq;
  latest = id;
  return sleep(ms).then(() => ({ id, text: `结果(${q})` }));
};
const renderSmart = (r) =>
  console.log(r.id === latest ? `显示: ${r.text}` : `丢弃过期: ${r.text}`);

setTimeout(() => {
  console.log('--- 修复后 ---');
  smartSearch('ab', 50).then(renderSmart);
  smartSearch('abc', 10).then(renderSmart);
}, 80);
// 界面显示: 结果(abc)
// 界面显示: 结果(ab)      ← 用户看到的最终是"ab"的结果，错了
// --- 修复后 ---
// 显示: 结果(abc)
// 丢弃过期: 结果(ab)