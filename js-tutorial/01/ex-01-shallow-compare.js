// 文件名：ex-01-shallow-compare.js   运行：node ex-01-shallow-compare.js
'use strict';

// React.memo / PureComponent 用的就是这一层浅比较
function shallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && Object.is(a[k], b[k]));
}

const prev = { page: 1, keyword: '', list: [1, 2, 3] };

console.log(shallowEqual(prev, prev));                                  // true
console.log(shallowEqual(prev, { ...prev }));                          // true  浅拷贝，值都一样
console.log(shallowEqual(prev, { ...prev, page: 2 }));                 // false 有值变了
console.log(shallowEqual(prev, { ...prev, list: [...prev.list] }));    // false 新数组引用不相等
console.log(shallowEqual(prev, { ...prev, list: prev.list }));         // true  复用同一引用