// 文件名：ex-02-safe-get.js   运行：node ex-02-safe-get.js
'use strict';

function safeGet(obj, path, fallback) {
  const value = String(path)
    .split('.')
    .reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
  return value === undefined ? fallback : value;
}

const res = { data: { list: [{ id: 'a1', price: 0 }] } };

console.log(safeGet(res, 'data.list.0.id'));        // a1
console.log(safeGet(res, 'data.list.0.price', 99)); // 0    ← 0 不会被当成"没有"
console.log(safeGet(res, 'data.list.9.id', '缺省')); // 缺省
console.log(safeGet(res, 'a.b.c.d', '缺省'));       // 缺省
console.log(safeGet(null, 'x', 'null 也安全'));      // null 也安全

// 等价的可选链写法（路径固定时优先用它，可读性更好）
console.log(res?.data?.list?.[9]?.id ?? '缺省');     // 缺省