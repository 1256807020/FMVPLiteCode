// 文件名：pit-01-fix.js   运行：node pit-01-fix.js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log('let 版:', i), 0);
}
// 输出：let 版: 0 / 1 / 2