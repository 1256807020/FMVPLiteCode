// 文件名：pit-01-destructure-null.js   运行：node pit-01-destructure-null.js
const undef = undefined;

try {
  const { a } = undef;          // ❌ 默认值写在哪都没用，解构本身就要先取值
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
  // TypeError - Cannot destructure property 'a' of 'undef' as it is undefined.
}

try {
  const { b = 1 } = null;       // ❌ 默认值也救不了 null
} catch (e) {
  console.log(e.constructor.name);   // TypeError
}

// ✅ 先兜底再解构
const { c = 1 } = undef ?? {};
console.log(c);                 // 1