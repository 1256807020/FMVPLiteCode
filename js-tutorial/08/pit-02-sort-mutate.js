// 文件名：pit-02-sort-mutate.js   运行：node pit-02-sort-mutate.js
const products = [
  { name: '消防水鹤', price: 1200 },
  { name: '工业泵', price: 98 },
];

const sorted = products.sort((a, b) => a.price - b.price);

console.log(sorted === products);          // true —— 同一个数组
console.log(products[0].name);             // 工业泵 —— 原数组已经被改乱了

// ✅ 正确：先复制
const sorted2 = [...products].sort((a, b) => a.price - b.price);
console.log(products[0].name, '|', sorted2[0].name);   // 工业泵 | 工业泵