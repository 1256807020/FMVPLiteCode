// 文件名：pit-01-extend-builtin.js   运行：node pit-01-extend-builtin.js
Array.prototype.last = function () { return this[this.length - 1]; };

const arr = [10, 20, 30];

console.log(arr.last());          // 30 —— 用着很爽

for (const k in arr) process.stdout.write(k + ' ');
console.log();
// 0 1 2 last   ← 多出来一个 "last"，任何 for...in 遍历数组的地方都会中招

console.log(Object.keys(arr));    // [ '0', '1', '2' ] —— Object.keys 只看自身属性，不受影响