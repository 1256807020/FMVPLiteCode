// 文件名：ex-01-my-instanceof.js   运行：node ex-01-my-instanceof.js
'use strict';

function myInstanceof(obj, Ctor) {
  if (obj === null || (typeof obj !== 'object' && typeof obj !== 'function')) return false;
  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    if (proto === Ctor.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}

class Animal {}
class Dog extends Animal {}
const d = new Dog();

console.log(myInstanceof(d, Dog), myInstanceof(d, Animal), myInstanceof(d, Object));
// true true true
console.log(myInstanceof(d, Array), myInstanceof(1, Number));   // false false
console.log(myInstanceof(d, Dog) === (d instanceof Dog));        // true

// 边界：Object.create(null) 没有原型链，对任何构造函数都是 false
console.log(myInstanceof(Object.create(null), Object));          // false