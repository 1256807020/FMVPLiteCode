// 文件名：pit-02-instanceof.js   运行：node pit-02-instanceof.js
const arr = [1, 2, 3];

console.log(arr instanceof Array);   // true
console.log(Array.isArray(arr));     // true

// 但在跨 iframe / 跨 realm 的场景下，instanceof 会失效：
// 子窗口里的数组，它的 Array 构造器和父窗口不是同一个
console.log(Array.isArray(new Proxy([], {})));  // true，isArray 能穿代理