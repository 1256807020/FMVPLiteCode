// 文件名：ex-02-filter-products.js   运行：node ex-02-filter-products.js
'use strict';

const products = [
  { name: '工业泵 X1', category: '泵', price: 1200, tags: ['热销', '新品'] },
  { name: '工业泵 X2', category: '泵', price: 3600, tags: ['现货'] },
  { name: '消防水鹤', category: '消防', price: 8800, tags: ['热销'] },
  { name: '阀门 DN50', category: '阀门', price: 98, tags: [] },
  { name: '消火栓箱', category: '消防', price: 300, tags: ['现货'] },
];

function query(list, { keyword = '', category = '', min = 0, max = Infinity, tag = '' } = {}) {
  const kw = keyword.trim().toLowerCase();
  return list.filter((p) => {
    if (kw && !p.name.toLowerCase().includes(kw)) return false;
    if (category && p.category !== category) return false;
    if (p.price < min || p.price > max) return false;
    if (tag && !p.tags.includes(tag)) return false;
    return true;
  });
}

console.log(query(products, { keyword: '泵' }).map((p) => p.name));
// [ '工业泵 X1', '工业泵 X2' ]

console.log(query(products, { category: '消防', max: 5000 }).map((p) => p.name));
// [ '消火栓箱' ]

console.log(query(products, { tag: '热销', min: 1000 }).map((p) => p.name));
// [ '工业泵 X1', '消防水鹤' ]

console.log(query(products, { keyword: '不存在' }).length);   // 0