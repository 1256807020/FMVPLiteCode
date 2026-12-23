// 文件名：pit-03-slice-utc.js   运行：node pit-03-slice-utc.js
const d = new Date('2026-12-19T03:00:00+08:00');   // 本地 12-19 凌晨 3 点

console.log(d.toISOString());            // 2026-12-18T19:00:00.000Z
console.log(d.toISOString().slice(0, 10));   // 2026-12-18  ← 差一天
console.log(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
// 2026-12-19  ← 本地才是用户看到的日期