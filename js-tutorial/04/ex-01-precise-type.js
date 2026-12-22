// 文件名：ex-01-precise-type.js   运行：node ex-01-precise-type.js
'use strict';

function preciseType(v) {
  if (v === null) return 'null';
  if (Number.isNaN(v)) return 'NaN';
  const t = typeof v;
  if (t !== 'object') return t;
  const tag = Object.prototype.toString.call(v).slice(8, -1).toLowerCase();
  return tag;   // array / date / map / set / regexp / object ...
}

const cases = [
  null, undefined, NaN, 1, 1n, 'x', true, Symbol('s'),
  [], {}, new Date(), new Map(), new Set(), /a/, function () {},
];

for (const v of cases) {
  console.log(String(v).padEnd(28), '->', preciseType(v));
}

// 输出：
// null                         -> null
// undefined                    -> undefined
// NaN                          -> NaN
// 1                            -> number
// 1                            -> bigint
// ...
// [object Object]              -> array