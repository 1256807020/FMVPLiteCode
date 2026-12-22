// 文件名：ex-01-loose-equal.js   运行：node ex-01-loose-equal.js
'use strict';

function looseEqual(a, b) {
  // ① 同类型：NaN 特殊，其余用 Object.is
  if (typeof a === typeof b) {
    if (typeof a === 'number') return Object.is(a, b) || (a === b && a !== 0);
    return a === b;
  }
  // ② null 与 undefined 互等
  if (a == null && b == null) return true;
  if (a == null || b == null) return false;
  // ③ 数字与字符串：都转数字
  if (typeof a === 'number' && typeof b === 'string') return looseEqual(a, Number(b));
  if (typeof a === 'string' && typeof b === 'number') return looseEqual(Number(a), b);
  // ④ 布尔：转数字
  if (typeof a === 'boolean') return looseEqual(Number(a), b);
  if (typeof b === 'boolean') return looseEqual(a, Number(b));
  return false;
}

const pairs = [
  ['', 0], ['0', false], [null, undefined], [null, 0],
  [NaN, NaN], ['1', 1], [true, 1], [[], false],
];

for (const [x, y] of pairs) {
  console.log(`${JSON.stringify(x)} == ${JSON.stringify(y)}`, '->', looseEqual(x, y));
}