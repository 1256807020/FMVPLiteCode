// 文件名：pit-03-parse.js   运行：node pit-03-parse.js
console.log(Number(''));        // 0
console.log(Number('   '));     // 0
console.log(Number(null));      // 0
console.log(Number(undefined)); // NaN
console.log(Number('12px'));    // NaN

console.log(parseInt('12px'));  // 12    —— 前缀能解析就返回
console.log(parseInt('08'));    // 8
console.log(parseInt('0x10'));  // 16    —— 认十六进制
console.log(parseInt('1e3'));   // 1     —— 不认识科学计数