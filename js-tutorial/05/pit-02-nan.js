// 文件名：pit-02-nan.js   运行：node pit-02-nan.js
const n = Number('abc');

console.log(n);                 // NaN
console.log(n === NaN);         // false
console.log(n !== n);           // true —— 判断 NaN 的老办法
console.log(Number.isNaN(n));   // true —— 推荐
console.log(isNaN('abc'));      // true，但它是先转数字再判断，别用
console.log(Number.isNaN('abc')); // false —— 这个才是「是不是 NaN」