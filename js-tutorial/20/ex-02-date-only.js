// 文件名：ex-02-date-only.js   运行：node ex-02-date-only.js
'use strict';

const toDateOnly = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const addDays = (d, n) => {
  const copy = new Date(d);          // 绝不改传入的对象
  copy.setDate(copy.getDate() + n);
  return copy;
};

const daysBetween = (a, b) => {
  const toUtc = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, m - 1, d);    // 用 UTC 零点算差值，专治夏令时
  };
  return Math.round((toUtc(b) - toUtc(a)) / 86400000);
};

const base = new Date(2026, 11, 19);            // 2026-12-19 本地零点

console.log(toDateOnly(base));                  // 2026-12-19
console.log(toDateOnly(addDays(base, 13)));     // 2027-01-01
console.log(toDateOnly(addDays(base, -19)));    // 2026-11-30
console.log(daysBetween('2026-01-01', '2026-12-19'));   // 352
console.log(daysBetween('2026-12-19', '2026-01-01'));   // -352
console.log(toDateOnly(addDays(new Date(2026, 0, 31), 1)));   // 2026-02-01
console.log(toDateOnly(new Date(base.getTime() + 86400000))); // 2026-12-20
console.log(toDateOnly(addDays(new Date(2027, 0, 1), -1)));   // 2026-12-31