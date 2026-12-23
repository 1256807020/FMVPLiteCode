// 文件名：pit-04-object-key.js   运行：node pit-04-object-key.js
'use strict';
const cache = new Map();
function remember(user) {
  if (!cache.has(user)) cache.set(user, { name: user.name, vip: true });
  return cache.get(user);
}
for (let i = 0; i < 1000; i++) remember({ id: i, name: `用户${i}` });

console.log('用对象做键，size:', cache.size);                       // 1000
console.log('还能按 id 找到吗:', cache.has({ id: 0, name: '用户0' }));   // false

const byId = new Map();
for (let i = 0; i < 1000; i++) byId.set(i, { id: i });
console.log('用 id 做键，size:', byId.size, '| 能按 id 找到:', byId.has(0));
// 用 id 做键，size: 1000 | 能按 id 找到: true