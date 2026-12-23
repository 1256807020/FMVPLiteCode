// 文件名：pit-04-replace.js   运行：node pit-04-replace.js
console.log('2026-12-19'.replace(/(\d{4})-(\d{2})-(\d{2})/, '$3/$2/$1'));
// 19/12/2026

console.log('2026-12-19'.replace(/(?<y>\d{4})-(?<m>\d{2})-(?<d>\d{2})/, '$<d>/$<m>/$<y>'));
// 19/12/2026   命名捕获组更好读

// 函数回调能把匹配到的内容算一遍
console.log('¥1200 ¥98'.replace(/¥(\d+)/g, (match, price) => `$${(Number(price) / 7).toFixed(0)}`));
// $171 $14

// ⚠️ 替换文本里要写 $ 本身，必须写成 $$
console.log('价格 100'.replace('100', '$$100'));    // 价格 $100
console.log('价格 100'.replace(/(\d+)/, '$100'));    // 价格 10000 ← $1 是 100，后面的 "00" 是字面量
console.log('价格 100'.replace(/(\d+)/, '$$100'));   // 价格 $100  —— 想写字面量 $ 就得 $$
console.log('价格 100'.replace(/(\d+)/, '$&元'));    // 价格 100元 —— $& 是整个匹配