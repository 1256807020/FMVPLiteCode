// 文件名：ex-01-safe-stringify.js   运行：node ex-01-safe-stringify.js
'use strict';

function safeStringify(value, space = 0) {
  const seen = new WeakSet();      // WeakSet 不阻止 GC，比数组省内存

  return JSON.stringify(
    value,
    function replacer(key, val) {
      if (typeof val === 'bigint') return val.toString();     // BigInt → 字符串
      if (typeof val === 'object' && val !== null) {
        if (seen.has(val)) return '[Circular]';               // 见过就标记，不再展开
        seen.add(val);
      }
      return val;
    },
    space,
  );
}

const user = { id: 'u1', name: 'FMVP' };
user.self = user;
user.posts = [{ title: 'A', author: user }];

console.log(safeStringify(user));
// {"id":"u1","name":"FMVP","self":"[Circular]","posts":[{"title":"A","author":"[Circular]"}]}

console.log(safeStringify({ big: 9007199254740993n }));   // {"big":"9007199254740993"}

// 注意：replacer 会把对象的同一个子引用（非循环）也标成 [Circular]，这是它的代价
const shared = { s: 1 };
console.log(safeStringify({ a: shared, b: shared }));
// {"a":{"s":1},"b":"[Circular]"}