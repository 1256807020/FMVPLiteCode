// 文件名：pit-01-dot-vs-bracket.js   运行：node pit-01-dot-vs-bracket.js
const product = { price: 1200 };
const key = 'price';

console.log(product.key);     // undefined —— 找的是名为 "key" 的属性
console.log(product[key]);    // 1200
console.log(product['price']); // 1200