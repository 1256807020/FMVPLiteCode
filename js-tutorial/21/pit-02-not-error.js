// 文件名：pit-02-not-error.js   运行：node pit-02-not-error.js
try {
  throw '字符串错误';
} catch (e) {
  console.log(typeof e, e instanceof Error, e.message);
  // string false undefined      ← 没有 message，也没有栈
}

try {
  JSON.parse('{bad}');
} catch (e) {
  console.log(e instanceof Error, e.name);      // true SyntaxError
  console.log(e.message);
  // Expected property name or '}' in JSON at position 1 (line 1 column 2)
}

const errLike = { message: '看起来像错误', code: 'E_X' };
console.log(errLike instanceof Error);           // false  ← 鸭子类型骗不过 instanceof