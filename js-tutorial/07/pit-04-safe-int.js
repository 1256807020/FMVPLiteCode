// 文件名：pit-04-safe-int.js   运行：node pit-04-safe-int.js
console.log(Number.MAX_SAFE_INTEGER);        // 9007199254740991
console.log(9007199254740993);               // 9007199254740992 —— 已经错了
console.log(Number.isSafeInteger(9007199254740993));  // false

// 大整数用 BigInt
console.log(9007199254740993n + 2n);         // 9007199254740995n