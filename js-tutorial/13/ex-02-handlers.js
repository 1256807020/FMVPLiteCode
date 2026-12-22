// 文件名：ex-02-handlers.js   运行：node ex-02-handlers.js
'use strict';

class ProductForm {
  constructor() {
    this.name = '';
    this.log = [];
    // ✅ 修法 3：在构造函数里绑一次，之后随便传
    this.handleChangeBound = this.handleChange.bind(this);
  }

  handleChange(value) {
    this.name = value;
    this.log.push(value);
    return `${this.constructor.name}: ${value}`;
  }

  // ✅ 修法 2：class field 箭头函数，天然绑定实例
  handleSubmit = () => `提交 ${this.name}`;

  broken() {
    return this.handleChange;                       // ❌ 裸函数
  }
}

const form = new ProductForm();

// ❌ 裸函数当回调：this 丢了
const raw = form.broken();
try {
  raw('a');
} catch (e) {
  console.log('裸函数调用失败:', e.constructor.name);   // TypeError
}

// ✅ 修法 1：传的时候手动绑
const cb1 = form.handleChange.bind(form);
console.log(cb1('b'));                                 // ProductForm: b

// ✅ 修法 2：class field 箭头函数
const cb2 = form.handleSubmit;
console.log(cb2());                                    // 提交 b

// ✅ 修法 3：构造函数里预先绑好
const cb3 = form.handleChangeBound;
console.log(cb3('c'));                                 // ProductForm: c

console.log(form.log);                                 // [ 'b', 'c' ]