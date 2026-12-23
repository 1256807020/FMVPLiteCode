// 文件名：ex-01-predict.js   运行：node ex-01-predict.js
'use strict';
console.log('1');
setTimeout(() => {
  console.log('2');
  Promise.resolve().then(() => console.log('3'));
}, 0);
Promise.resolve().then(() => {
  console.log('4');
  setTimeout(() => console.log('5'), 0);
});
console.log('6');
// 1
// 6
// 4
// 2
// 3
// 5