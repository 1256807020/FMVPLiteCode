// 文件名：ex-01-iife-loop.js   运行：node ex-01-iife-loop.js
'use strict';

// 目标：不用 let，也让输出是 0 1 2
for (var i = 0; i < 3; i++) {
  (function (j) {                 // 每次迭代创建一个新作用域，把 i 的值传进去
    setTimeout(function () {
      console.log('IIFE 版:', j);
    }, 0);
  })(i);
}

// 输出：
// IIFE 版: 0
// IIFE 版: 1
// IIFE 版: 2