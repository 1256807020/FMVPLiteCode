// 文件名：pit-04-reduce.js   运行：node pit-04-reduce.js
console.log([].reduce((a, b) => a + b));        // 抛 TypeError: Reduce of empty array with no initial value
// ✅ 永远给初始值
console.log([].reduce((a, b) => a + b, 0));     // 0