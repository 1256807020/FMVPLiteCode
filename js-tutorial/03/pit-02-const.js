// 文件名：pit-02-const.js   运行：node pit-02-const.js
const list = [1, 2];

list.push(3);
console.log(list);          // [1, 2, 3]  —— 改内容完全没问题

try {
  list = [9];               // 只有「重新赋值」才会报错
} catch (e) {
  console.log(e.constructor.name + ':', e.message);
  // TypeError: Assignment to constant variable.
}