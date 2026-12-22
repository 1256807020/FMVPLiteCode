// 文件名：ex-02-proto-inherit.js   运行：node ex-02-proto-inherit.js
'use strict';

// ========== 写法一：原型链（ES5 时代） ==========
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return `${this.name} 发出声音`; };

function Dog(name, breed) {
  Animal.call(this, name);      // 借父类构造函数初始化属性
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);   // 关键：接上原型链
Dog.prototype.constructor = Dog;                   // 关键：修回自己的构造函数
Dog.prototype.speak = function () { return `${this.name} 汪汪`; };
Dog.prototype.fetch = function () { return `${this.name} 叼回来`; };

const d1 = new Dog('旺财', '柴犬');
console.log(d1.speak());                 // 旺财 汪汪
console.log(d1.fetch());                 // 旺财 叼回来
console.log(d1 instanceof Dog, d1 instanceof Animal);   // true true
console.log(d1.constructor.name);        // Dog —— 修回 constructor 才准
console.log(Object.getOwnPropertyNames(d1));   // [ 'name', 'breed' ]  方法都在原型上

// ========== 写法二：class（同一件事） ==========
class Animal2 {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} 发出声音`; }
}
class Dog2 extends Animal2 {
  constructor(name, breed) { super(name); this.breed = breed; }
  speak() { return `${this.name} 汪汪`; }
  fetch() { return `${this.name} 叼回来`; }
}

const d2 = new Dog2('来福', '柯基');
console.log(d2.speak(), d2.fetch());     // 来福 汪汪 来福 叼回来
console.log(Object.getOwnPropertyNames(d2));   // [ 'name', 'breed' ]  方法同样在原型上
console.log(Object.getOwnPropertyNames(Dog2.prototype));   // [ 'constructor', 'speak', 'fetch' ]