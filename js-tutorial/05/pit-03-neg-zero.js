// 文件名：pit-03-neg-zero.js   运行：node pit-03-neg-zero.js
console.log(-0 === 0);            // true
console.log(Object.is(-0, 0));    // false
console.log(1 / -0);              // -Infinity
console.log(1 / 0);               // Infinity