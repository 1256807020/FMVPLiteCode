// 文件名：pit-01-parse-diff.js   运行：node pit-01-parse-diff.js
console.log(new Date('2026-12-19').toISOString());
// 2026-12-19T00:00:00.000Z        ← 只有日期时，按 UTC 解析

console.log(new Date('2026/12/19').toISOString());
// 2026-12-18T16:00:00.000Z        ← 斜杠格式按本地时区（东八区）解析

console.log(new Date('2026-12-19T00:00:00').toISOString());
// 2026-12-18T16:00:00.000Z        ← 带时间但不带时区，也按本地解析