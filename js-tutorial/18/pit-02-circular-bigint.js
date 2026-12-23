// 文件名：pit-02-circular-bigint.js   运行：node pit-02-circular-bigint.js
const a = { name: 'a' };
a.self = a;

try {
  JSON.stringify(a);
} catch (e) {
  console.log(e.constructor.name, '-', e.message.split('\n')[0]);
  // TypeError - Converting circular structure to JSON
}

try {
  JSON.stringify({ id: 9007199254740993n });
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
  // TypeError - Do not know how to serialize a BigInt
}