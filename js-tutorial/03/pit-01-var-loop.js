// 文件名：pit-01-var-loop.js   运行：node pit-01-var-loop.js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var 版:', i), 0);
}
// 实际输出：
// var 版: 3
// var 版: 3
// var 版: 3