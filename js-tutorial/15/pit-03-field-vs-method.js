// 文件名：pit-03-field-vs-method.js   运行：node pit-03-field-vs-method.js
class Form {
  state = { dirty: false };              // 实例字段：每个实例各一份
  reset() { this.state.dirty = false; }  // 原型方法：共用一个函数
}

const a = new Form();
const b = new Form();

console.log(a.state === b.state);                 // false —— 两个独立对象
console.log(a.reset === b.reset);                 // true  —— 同一个函数
console.log(Object.hasOwn(a, 'state'), Object.hasOwn(a, 'reset'));   // true false

a.state.dirty = true;
console.log(b.state.dirty);                       // false