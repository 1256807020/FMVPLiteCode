// 文件名：pit-02-slice.js   运行：node pit-02-slice.js
const s = 'abcdef';

console.log(s.slice(-3));       // 'def'   —— 负数从尾部算
console.log(s.substring(-3));   // 'abcdef' —— 负数当 0
console.log(s.slice(4, 1));     // ''      —— 反了就返回空
console.log(s.substring(4, 1)); // 'bcd'   —— 会自动交换参数