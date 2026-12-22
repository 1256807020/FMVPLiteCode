// 文件名：pit-04-holes.js   运行：node pit-04-holes.js
const holes = new Array(3);
console.log(holes.map((_, i) => i));                 // [ <3 empty items> ]  回调一次都没跑
console.log(Array.from({ length: 3 }, (_, i) => i)); // [ 0, 1, 2 ]
console.log([...Array(3).keys()]);                   // [ 0, 1, 2 ]