// 文件名：pit-01-typeof.js   运行：node pit-01-typeof.js
console.log(typeof null);        // 'object'  —— 历史遗留 bug，一直没修
console.log(typeof []);          // 'object'
console.log(typeof function(){}); // 'function'
console.log(typeof 1n);          // 'bigint'

// 判断 null 只能显式写
function isNil(v) {
  return v === null || v === undefined;
}
console.log(isNil(null), isNil(undefined), isNil(0));   // true true false