// 文件名：ex-02-sort-products.js   运行：node ex-02-sort-products.js
'use strict';

const products = [
  { name: '消防水鹤', price: 1200, createdAt: '2026-11-02' },
  { name: '工业泵', price: 1200, createdAt: '2026-12-01' },
  { name: '阀门', price: 98, createdAt: '2026-12-10' },
  { name: '消火栓箱', price: 300, createdAt: '2026-10-05' },
];

// 规则：价格升序；同价按上架时间倒序
function sortProducts(list) {
  return [...list].sort(
    (a, b) => a.price - b.price || b.createdAt.localeCompare(a.createdAt),
  );
}

// 按中文名排序要用 localeCompare，直接用 > / < 比的是 UTF-16 码点，排出来是乱序
const byName = [...products].sort((a, b) => a.name.localeCompare(b.name, 'zh'));

for (const p of sortProducts(products)) console.log(p.price, p.createdAt, p.name);
console.log('---按名称---');
for (const p of byName) console.log(p.name);

// 输出：
// 98 2026-12-10 阀门
// 300 2026-10-05 消火栓箱
// 1200 2026-12-01 工业泵
// 1200 2026-11-02 消防水鹤
// ---按名称---
// 阀门
// 工业泵
// 消防水鹤
// 消火栓箱