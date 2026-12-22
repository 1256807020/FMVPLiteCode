// 文件名：pit-03-find.js   运行：node pit-03-find.js
const products = [{ id: 'a1', name: '工业泵' }];

const p = products.find((x) => x.id === 'zz');
console.log(p);                 // undefined
try {
  console.log(p.name);          // TypeError: Cannot read properties of undefined
} catch (e) {
  console.log(e.constructor.name);
}
console.log(p?.name);           // undefined —— 可选链不会崩
console.log(p?.name ?? '未找到'); // 未找到