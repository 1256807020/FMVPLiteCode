// 文件名：pit-04-null-proto.js   运行：node pit-04-null-proto.js
const dict = Object.create(null);
dict.a = 1;

console.log(dict.a);                            // 1
try {
  dict.hasOwnProperty('a');                     // 原型链上没有这个方法
} catch (e) {
  console.log(e.constructor.name);              // TypeError
}

console.log(Object.hasOwn(dict, 'a'));          // true —— 静态方法，不依赖原型
console.log(Object.getPrototypeOf(dict));       // null