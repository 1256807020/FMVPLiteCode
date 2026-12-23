// 文件名：ex-02-deep-clone-compare.js   运行：node ex-02-deep-clone-compare.js
'use strict';

const cloneByJson = (v) => JSON.parse(JSON.stringify(v));

const source = {
  num: 1,
  str: 'a',
  when: new Date('2026-12-19T00:00:00Z'),
  map: new Map([['k', 1]]),
  set: new Set([1]),
  undef: undefined,
  arr: [1, { deep: true }],
};

function describe(label, clone) {
  console.log(`--- ${label} ---`);
  console.log('  when 是 Date 吗:', clone.when instanceof Date);
  console.log('  map 还在吗:', clone.map instanceof Map);
  console.log('  set 还在吗:', clone.set instanceof Set);
  console.log('  undef 键还在吗:', 'undef' in clone);
  console.log('  嵌套对象是新的吗:', clone.arr[1] !== source.arr[1]);
}

describe('JSON 深拷贝', cloneByJson(source));
describe('structuredClone', structuredClone(source));

// 手动实现（只处理普通对象/数组/Date/Map/Set，够用且可控）
function deepClone(v, seen = new WeakMap()) {
  if (v === null || typeof v !== 'object') return v;
  if (seen.has(v)) return seen.get(v);
  if (v instanceof Date) return new Date(v);
  if (v instanceof Map) {
    const m = new Map();
    seen.set(v, m);
    for (const [k, val] of v) m.set(deepClone(k, seen), deepClone(val, seen));
    return m;
  }
  if (v instanceof Set) {
    const s = new Set();
    seen.set(v, s);
    for (const val of v) s.add(deepClone(val, seen));
    return s;
  }
  const out = Array.isArray(v) ? [] : {};
  seen.set(v, out);
  for (const [k, val] of Object.entries(v)) out[k] = deepClone(val, seen);
  return out;
}

describe('手写 deepClone', deepClone(source));

// 循环引用：手写版能处理，JSON 版会抛错
const loop = { name: 'x' };
loop.self = loop;
const clonedLoop = deepClone(loop);
console.log('循环引用: ', clonedLoop.self === clonedLoop, '| JSON 版会抛 TypeError');