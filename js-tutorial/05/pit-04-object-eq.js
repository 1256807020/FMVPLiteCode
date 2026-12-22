// 文件名：pit-04-object-eq.js   运行：node pit-04-object-eq.js
console.log({} === {});           // false
console.log([] === []);           // false

const a = { id: 1 };
const b = a;
console.log(a === b);             // true —— 指向同一个对象

// 要比内容只能逐字段比，或序列化后比（键顺序会影响结果，慎用）
console.log(JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ b: 2, a: 1 }));  // false