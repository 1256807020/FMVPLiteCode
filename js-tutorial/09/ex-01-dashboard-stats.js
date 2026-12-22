// 文件名：ex-01-dashboard-stats.js   运行：node ex-01-dashboard-stats.js
'use strict';

// 结构参照 Lite 的 Message 模型（prisma/schema.prisma）
const messages = [
  { id: 'm1', status: 'NEW', source: 'contact', amount: 0, createdAt: '2026-12-18' },
  { id: 'm2', status: 'NEW', source: 'product', amount: 1200, createdAt: '2026-12-18' },
  { id: 'm3', status: 'READ', source: 'product', amount: 300, createdAt: '2026-12-17' },
  { id: 'm4', status: 'REPLIED', source: 'contact', amount: 5000, createdAt: '2026-12-16' },
  { id: 'm5', status: 'CLOSED', source: 'product', amount: 0, createdAt: '2026-12-15' },
];

const total = messages.length;
const unread = messages.filter((m) => m.status === 'NEW').length;
const replied = messages.filter((m) => m.status === 'REPLIED' || m.status === 'CLOSED').length;
const replyRate = total === 0 ? 0 : Math.round((replied / total) * 100);
const amountSum = messages.reduce((sum, m) => sum + m.amount, 0);

// 按来源分组：一次遍历出结果
const bySource = messages.reduce((acc, m) => {
  acc[m.source] = (acc[m.source] ?? 0) + 1;
  return acc;
}, {});

console.log({ total, unread, replyRate, amountSum, bySource });
// 实际输出（Node 会分行打印）：
// total: 5, unread: 2, replyRate: 40, amountSum: 6500
// bySource: { contact: 2, product: 3 }

// 按日期分组计数（后台趋势图的原料）
const byDate = messages.reduce((acc, m) => {
  (acc[m.createdAt] ??= []).push(m.id);
  return acc;
}, {});
console.log(Object.fromEntries(Object.entries(byDate).map(([d, ids]) => [d, ids.length])));
// { '2026-12-18': 2, '2026-12-17': 1, '2026-12-16': 1, '2026-12-15': 1 }