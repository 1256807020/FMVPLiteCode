// 文件名：pit-03-splice.js   运行：node pit-03-splice.js
const a = ['首页', '产品', '案例'];

console.log(a.slice(0, 2));    // [ '首页', '产品' ]
console.log(a);                // [ '首页', '产品', '案例' ]  原数组没变

console.log(a.splice(1, 1));   // [ '产品' ]  返回被删的元素
console.log(a);                // [ '首页', '案例' ]  原数组被改了