// 文件名：pit-01-this-lost.js   运行：node pit-01-this-lost.js
'use strict';

function debounce(fn, wait) {
  let timer;
  return (...args) => {                 // ← 箭头函数没有自己的 this
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);   // ← 裸调用，this = undefined
  };
}

function debounceFixed(fn, wait) {
  let timer;
  return function (...args) {            // ← 普通函数，能拿到调用方的 this
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

const obj = {
  name: 'FMVP',
  log(n) { console.log('this 指向 obj 吗:', this === obj, '| n =', n); },
};

debounce(obj.log, 20)(1);
setTimeout(() => {
  console.log('--- 修复后 ---');
  debounceFixed(obj.log, 20).call(obj, 2);
}, 50);
// this 指向 obj 吗: false | n = 1
// --- 修复后 ---
// this 指向 obj 吗: true | n = 2