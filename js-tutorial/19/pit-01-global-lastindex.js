// 文件名：pit-01-global-lastindex.js   运行：node pit-01-global-lastindex.js
const re = /a/g;

console.log(re.test('a a a'), re.lastIndex);   // true 1   —— 匹配到第 0 位后指针停在 1
console.log(re.test('a a a'), re.lastIndex);   // true 3
console.log(re.test('a a a'), re.lastIndex);   // true 5
console.log(re.test('a a a'), re.lastIndex);   // false 0  —— 走完自动归零

// 经典事故：在循环里用带 g 的正则校验一批字符串
const re2 = /^\d+$/g;
const values = ['1', '2', '3', '4'];
console.log(values.map((v) => re2.test(v)));   // [ true, false, true, false ]  ← 结果随机跳