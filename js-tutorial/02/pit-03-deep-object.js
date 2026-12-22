// 文件名：pit-03-deep-object.js   运行：node pit-03-deep-object.js
const deep = { a: { b: { c: { d: { e: 1 } } } } };

console.log(deep);                  // { a: { b: { c: [Object] } } }
console.log(JSON.stringify(deep));  // {"a":{"b":{"c":{"d":{"e":1}}}}}  一行看完
console.dir(deep, { depth: null }); // 完整展开