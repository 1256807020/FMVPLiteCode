// 文件名：ex-02-coercion.js   运行：node ex-02-coercion.js
'use strict';

console.log(1 + '2', '2' + 1);          // ?
console.log(1 - '2', '2' * '3');        // ?
console.log([] == false, [] == 0);      // ?
console.log(null == undefined);         // ?
console.log(null == 0);              // ?
console.log(typeof [][0]);              // ?
console.log(Boolean('0'), Boolean(' ')); // ?