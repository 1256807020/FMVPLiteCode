// 文件名：pit-04-structured-clone.js   运行：node pit-04-structured-clone.js
const src = {
  when: new Date('2026-12-19T00:00:00Z'),
  set: new Set([1, 2]),
  map: new Map([['k', 'v']]),
  nested: { a: 1 },
};

const copy = structuredClone(src);
console.log(copy.when instanceof Date, copy.set instanceof Set, copy.map.get('k'));
// true true v
console.log(copy.nested === src.nested);     // false —— 真深拷贝

try {
  structuredClone({ fn: () => {} });
} catch (e) {
  console.log(e.name, '|', e.constructor.name);   // DataCloneError | DOMException
}

class Money { constructor(cents) { this.cents = cents; } }
const m = structuredClone(new Money(1999));
console.log(m instanceof Money, m);          // false Money { cents: 1999 } —— 原型丢了