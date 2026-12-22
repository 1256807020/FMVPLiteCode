// 文件名：ex-01-my-bind.js   运行：node ex-01-my-bind.js
'use strict';

Function.prototype.myCall = function (ctx, ...args) {
  const key = Symbol('fn');
  const target = ctx ?? globalThis;
  target[key] = this;
  try {
    return target[key](...args);
  } finally {
    delete target[key];          // 用完立刻删，别在别人对象上留痕
  }
};

Function.prototype.myApply = function (ctx, args = []) {
  return this.myCall(ctx, ...args);
};

Function.prototype.myBind = function (ctx, ...preset) {
  const fn = this;
  function bound(...args) {
    // 被 new 调用时 this 是 bound 的实例，此时 ctx 必须让位
    return fn.apply(this instanceof bound ? this : ctx, [...preset, ...args]);
  }
  bound.prototype = Object.create(fn.prototype ?? null);
  return bound;
};

function greet(greeting, punct) {
  return `${greeting}, ${this.name}${punct}`;
}
const user = { name: 'FMVP' };

console.log(greet.myCall(user, 'Hi', '!'));       // Hi, FMVP!
console.log(greet.myApply(user, ['Hello', '.'])); // Hello, FMVP.
const bound = greet.myBind(user, 'Hi');
console.log(bound('!'));                          // Hi, FMVP!

function Person(name) { this.name = name; }
Person.prototype.hello = function () { return `我是 ${this.name}`; };

const BoundPerson = Person.myBind({ name: '不该用这个' }, 'Ada');
const p = new BoundPerson();
console.log(p.name, p.hello());                   // Ada 我是 Ada
console.log(p instanceof Person, p instanceof BoundPerson);   // true true