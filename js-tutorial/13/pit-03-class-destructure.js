// 文件名：pit-03-class-destructure.js   运行：node pit-03-class-destructure.js
'use strict';

class ProductForm {
  constructor() { this.name = '工业泵'; }
  submit() { return `提交 ${this.name}`; }
}

const f = new ProductForm();
console.log(f.submit());           // 提交 工业泵

const { submit } = f;              // 解构出一份"裸函数"
try {
  submit();
} catch (e) {
  console.log(e.constructor.name); // TypeError
}

console.log(submit.call(f));       // 提交 工业泵