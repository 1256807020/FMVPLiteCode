// 文件名：ex-01-immutable-array.js   运行：node ex-01-immutable-array.js
'use strict';

const insertAt = (arr, i, v) => [...arr.slice(0, i), v, ...arr.slice(i)];
const removeAt = (arr, i) => [...arr.slice(0, i), ...arr.slice(i + 1)];
const moveItem = (arr, from, to) => {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);   // 只在这一步用会改原数组的 splice，改的是副本
  copy.splice(to, 0, item);
  return copy;
};

let menu = ['首页', '产品', '案例', '关于'];

console.log(insertAt(menu, 1, '解决方案'));   // [ '首页', '解决方案', '产品', '案例', '关于' ]
console.log(removeAt(menu, 2));              // [ '首页', '产品', '关于' ]
console.log(moveItem(menu, 3, 1));           // [ '首页', '关于', '产品', '案例' ]
console.log(menu);                           // [ '首页', '产品', '案例', '关于' ]  原数组完好