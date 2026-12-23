// 文件名：pit-03-bigint-precision.js   运行：node pit-03-bigint-precision.js
const text = '{"id":9007199254740993}';
const obj = JSON.parse(text);

console.log(obj.id);                          // 9007199254740992  ← 少了 1
console.log(Number.isSafeInteger(obj.id));    // false

// ✅ 大 ID 在接口层就当字符串传（Lite 里 id 都是 uuid 字符串，天然避开）
console.log(JSON.parse('{"id":"9007199254740993"}').id);   // 9007199254740993