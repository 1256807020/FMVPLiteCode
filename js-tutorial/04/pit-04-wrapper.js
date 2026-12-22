// 文件名：pit-04-wrapper.js   运行：node pit-04-wrapper.js
const boxed = new Number(1);

console.log(typeof boxed);        // 'object'
console.log(boxed === 1);         // false
console.log(boxed == 1);          // true
console.log(Boolean(new Boolean(false)));  // true —— 对象永远是真值