// 文件名：pit-04-mutate-arg.js   运行：node pit-04-mutate-arg.js
function withDefault(input) {
  input.locale = input.locale || 'zh';   // ❌ 改了调用方的对象
  return input;
}

const req = { path: '/products' };
withDefault(req);
console.log(req);   // { path: '/products', locale: 'zh' }  —— 调用方被污染

// ✅ 返回新对象
const withDefault2 = (input) => ({ locale: 'zh', ...input });
const req2 = { path: '/products' };
console.log(withDefault2(req2), req2);