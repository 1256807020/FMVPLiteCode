// 文件名：pit-04-immutable.js   运行：node pit-04-immutable.js
'use strict';

let s = 'abc';
s[0] = 'X';
console.log(s);          // 'abc' —— 静默无效

try {
  // 严格模式下会抛错
  Object.defineProperty(s, '0', { value: 'X' });
} catch (e) {
  console.log(e.constructor.name);
}