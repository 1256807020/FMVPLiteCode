// 文件名：pit-01-clone-breaks-date.js   运行：node pit-01-clone-breaks-date.js
'use strict';
const original = { id: 'p1', createdAt: new Date('2026-12-19T00:00:00Z') };
const copy = JSON.parse(JSON.stringify(original));

console.log('拷贝后类型:', typeof copy.createdAt, '| 值:', copy.createdAt);
// 拷贝后类型: string | 值: 2026-12-19T00:00:00.000Z

try {
  copy.createdAt.getTime();
} catch (e) {
  console.log('调用 .getTime() 炸了:', e.constructor.name, '-', e.message);
  // 调用 .getTime() 炸了: TypeError - copy.createdAt.getTime is not a function
}
console.log('是同一个对象吗:', copy.createdAt === original.createdAt);   // false