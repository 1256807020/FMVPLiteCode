// 文件名：ex-01-pick-omit.js   运行：node ex-01-pick-omit.js
'use strict';

const pick = (obj, keys) =>
  keys.reduce((acc, k) => (Object.hasOwn(obj, k) ? { ...acc, [k]: obj[k] } : acc), {});

const omit = (obj, keys) => {
  const drop = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !drop.has(k)));
};

// 类似 prisma.user.findMany() 返回的一条记录
const user = {
  id: 'u1', email: 'a@b.com', username: 'fmvp',
  passwordHash: '$2b$10$xxx', refreshToken: 'r1',
  createdAt: '2026-12-01', deletedAt: null,
};

console.log(pick(user, ['id', 'username']));        // { id: 'u1', username: 'fmvp' }
console.log(omit(user, ['passwordHash', 'refreshToken']));
// { id: 'u1', email: 'a@b.com', username: 'fmvp', createdAt: '2026-12-01', deletedAt: null }
console.log(pick(user, ['id', 'notExist']));        // { id: 'u1' }  不存在的键被跳过
console.log(Object.keys(user).length);              // 7  原对象不变