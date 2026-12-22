// 文件名：ex-02-class-vs-closure.js   运行：node ex-02-class-vs-closure.js
'use strict';

// 闭包版（12 章）：状态在闭包里，实例方法各自持有
function createClosureCounter(start = 0) {
  let n = start;
  const listeners = [];
  return {
    inc(step = 1) { n += step; listeners.forEach((f) => f(n)); return n; },
    get value() { return n; },
    onChange(f) { listeners.push(f); },
  };
}

// class 版：状态在实例上，方法在原型上共享
class Counter {
  #n;                       // 私有字段，外部拿不到
  #listeners = [];

  constructor(start = 0) { this.#n = start; }

  inc(step = 1) {
    this.#n += step;
    for (const f of this.#listeners) f(this.#n);
    return this.#n;
  }

  get value() { return this.#n; }

  onChange(f) { this.#listeners.push(f); return this; }
}

const a = createClosureCounter(10);
const b = new Counter(10);

const logA = [];
const logB = [];
a.onChange((v) => logA.push(v));
b.onChange((v) => logB.push(v));

a.inc();
a.inc(5);
b.inc();
b.inc(5);

console.log(a.value, logA);   // 16 [ 11, 16 ]
console.log(b.value, logB);   // 16 [ 11, 16 ]

// 私有字段在外部完全不可见：读不到、遍历不到、连 JSON 里也没有
console.log(b.n, Object.keys(b), JSON.stringify(b));   // undefined [] {}

// 原型共享验证
console.log(Object.getOwnPropertyNames(Counter.prototype));   // [ 'constructor', 'inc', 'value', 'onChange' ]