// 文件名：pit-02-default-only-undefined.js   运行：node pit-02-default-only-undefined.js
const pickDefault = (v = 'fallback') => v;

console.log(pickDefault(undefined));   // fallback
console.log(pickDefault(null));        // null      ← 不生效
console.log(pickDefault(''));          // (空字符串)
console.log(pickDefault(0));           // 0
console.log(pickDefault(NaN));         // NaN

// 想连 null 一起兜住，就显式写：
const { keyword = '', page = 1 } = { keyword: null, page: null };
console.log(keyword, page);            // null null