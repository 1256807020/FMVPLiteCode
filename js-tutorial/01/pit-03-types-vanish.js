// 文件名：pit-03-types-vanish.js   运行：node pit-03-types-vanish.js
// TS 里的 interface 编译后什么都不剩，运行时只看值的真实类型
const payload = JSON.parse('{"price":"1200"}');   // 接口说 price 是 number，实际是字符串
console.log(typeof payload.price);                // string
console.log(payload.price + 100);                 // 1200100 —— 悄悄字符串拼接
console.log(payload.price - 100);                 // 1100   —— 又变成减法