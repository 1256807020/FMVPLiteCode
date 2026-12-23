// 文件名：pit-01-stringify-loses.js   运行：node pit-01-stringify-loses.js
const payload = {
  id: 'a1',
  price: 1200,
  note: undefined,           // 丢掉
  handler: () => {},         // 丢掉
  tag: Symbol('x'),          // 丢掉
  nan: NaN,                  // 变 null
  inf: Infinity,             // 变 null
  createdAt: new Date('2026-12-19T00:00:00Z'),   // 变字符串
  list: [undefined, () => {}, NaN],              // 数组里的 undefined/函数变 null
};

console.log(JSON.stringify(payload));
// {"id":"a1","price":1200,"nan":null,"inf":null,"createdAt":"2026-12-19T00:00:00.000Z","list":[null,null,null]}

console.log(JSON.stringify(payload, null, 2).split('\n').slice(0, 3).join('\n'));
// {
//   "id": "a1",
//   "price": 1200,