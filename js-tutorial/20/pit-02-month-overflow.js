// 文件名：pit-02-month-overflow.js   运行：node pit-02-month-overflow.js
const local = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

console.log(local(new Date(2026, 12, 1)));   // 2027-01-01  ← 12 月写成 12，直接进到明年
console.log(local(new Date(2026, 1, 30)));   // 2026-03-02  ← 2 月 30 日不报错，进位到 3 月
console.log(local(new Date(2026, 2, 0)));    // 2026-02-28  ← day 传 0 = 上个月最后一天