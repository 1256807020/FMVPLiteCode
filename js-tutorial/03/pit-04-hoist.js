// 文件名：pit-04-hoist.js   运行：node pit-04-hoist.js
try {
  bar();
} catch (e) {
  console.log(e.constructor.name + ':', e.message);
  // TypeError: bar is not a function
}

var bar = function () { return 4; };