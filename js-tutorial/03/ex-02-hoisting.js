// 文件名：ex-02-hoisting.js   运行：node ex-02-hoisting.js
'use strict';

var x = 1;

function f() {
  console.log('① f 内、赋值前:', x);   // ？
  var x = 2;
  console.log('② f 内、赋值后:', x);   // ？
}

f();
console.log('③ 全局:', x);             // ？