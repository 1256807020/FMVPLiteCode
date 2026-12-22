// 文件名：pit-01-float.js   运行：node pit-01-float.js
console.log(0.1 + 0.2);              // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);      // false
console.log(0.3 - 0.1);              // 0.19999999999999998

// 金额累加直接爆
let total = 0;
for (let i = 0; i < 10; i++) total += 0.1;
console.log(total);                  // 0.9999999999999999