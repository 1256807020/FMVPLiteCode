// 文件名：ex-02-once-memoize.js   运行：node ex-02-once-memoize.js
'use strict';

function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

function memoize(fn, keyFn = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return (...args) => {
    const key = keyFn(...args);
    if (cache.has(key)) return cache.get(key);
    const v = fn(...args);
    cache.set(key, v);
    return v;
  };
}

let connectCount = 0;
const connect = once(() => {
  connectCount++;
  return 'db connected';
});
console.log(connect(), connect(), connect(), '实际连接次数:', connectCount);
// db connected db connected db connected 实际连接次数: 1

let call = 0;
const slowSquare = memoize((n) => { call++; return n * n; });
console.log(slowSquare(9), slowSquare(9), slowSquare(10), '真实计算次数:', call);
// 81 81 100 真实计算次数: 2

// 对象参数也能缓存，但要注意 key 的稳定性
const pick = memoize((o) => o.name.toUpperCase());
console.log(pick({ name: 'fmvp' }), pick({ name: 'fmvp' }), 'Map 大小:', pick.size ?? '(不可见)');