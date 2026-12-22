// 文件名：ex-02-audit.js   运行：node ex-02-audit.js
'use strict';

const rows = [
  { name: '甲', age: 0 },
  { name: '乙', age: '' },
  { name: '丙', age: null },
  { name: '丁', age: 18 },
];

// ❌ 原写法：age 为 0 和 '' 都被吞掉
const bad = rows.filter(r => r.age);
console.log('宽松写法保留:', bad.map(r => r.name));   // ['丁']

// ✅ 正确写法：明确「有值」的定义
const isPresent = v => v !== null && v !== undefined && v !== '';
const good = rows.filter(r => isPresent(r.age));
console.log('严格写法保留:', good.map(r => r.name));  // ['甲', '丁']