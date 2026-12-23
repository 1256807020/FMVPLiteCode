// 文件名：pit-03-unicode.js   运行：node pit-03-unicode.js
console.log(/\d/.test('٣'));          // false  ← 阿拉伯-印度数字 3，不是 ASCII
console.log(/\w/.test('中'));         // false  ← \w 只含 [A-Za-z0-9_]
console.log(/^\w+$/.test('用户名'));   // false  ← 拿它做用户名校验就错了

// 用 Unicode 属性转义（需要 u 标志）
console.log(/\p{Nd}/u.test('٣'));      // true   任何十进制数字
console.log(/\p{Script=Han}/u.test('中'));   // true
console.log(/^[\p{Letter}\p{Number}_]+$/u.test('用户名2026'));   // true

// 不加 u 时 \p 不生效，会被当成普通字符 p
console.log(/\p{Letter}/.test('中'));   // false