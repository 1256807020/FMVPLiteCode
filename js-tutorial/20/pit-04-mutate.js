// 文件名：pit-04-mutate.js   运行：node pit-04-mutate.js
const local = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const end = new Date(2026, 0, 31);
end.setMonth(1);                 // 想改成"2 月 31 日"
console.log(local(end));         // 2026-03-03  ← 2 月没有 31 日，进位了

const base = new Date(2026, 0, 31);
const alias = base;              // 只是同一个对象的另一个名字
base.setDate(base.getDate() + 1);
console.log(local(alias), alias === base);   // 2026-02-01 true