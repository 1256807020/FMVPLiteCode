// 文件名：pit-02-arrow-method.js   运行：node pit-02-arrow-method.js
'use strict';

function attach() {
  // 这里的 this 由调用方决定，返回值里的箭头函数会继承它
  return {
    name: 'inner',
    getNameArrow: () => this.name,
    getNameFn() { return this.name; },
  };
}

const host = { name: 'FMVP-host' };
const inner = attach.call(host);

console.log(inner.getNameArrow());   // FMVP-host —— 取的是 attach 被调用那一刻的 this
console.log(inner.getNameFn());      // inner     —— 普通方法取的是调用它的对象