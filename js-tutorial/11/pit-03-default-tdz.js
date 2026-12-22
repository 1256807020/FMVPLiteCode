// 文件名：pit-03-default-tdz.js   运行：node pit-03-default-tdz.js
function ok(a, b = a * 2) { return [a, b]; }
console.log(ok(3));      // [ 3, 6 ]  引用前面的参数没问题

function bad(a = b, b = 1) { return [a, b]; }
try {
  bad();
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
}
// ReferenceError - Cannot access 'b' before initialization