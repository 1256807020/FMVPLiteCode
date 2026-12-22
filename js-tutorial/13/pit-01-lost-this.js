// 文件名：pit-01-lost-this.js   运行：node pit-01-lost-this.js
'use strict';

const form = {
  name: 'FMVP',
  submit() {
    return this.name;
  },
};

console.log(form.submit());        // FMVP —— 作为方法调用，this = form

const fn = form.submit;            // 只是把函数取出来，和对象没关系了
try {
  fn();                            // 独立调用，严格模式下 this = undefined
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
  // TypeError - Cannot read properties of undefined (reading 'name')
}

console.log(fn.call(form));        // FMVP —— 手动指定 this
console.log(fn.bind(form)());      // FMVP —— 提前绑死