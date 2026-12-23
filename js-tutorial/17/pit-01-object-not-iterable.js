// 文件名：pit-01-object-not-iterable.js   运行：node pit-01-object-not-iterable.js
const user = { id: 'u1', name: 'FMVP' };

try {
  for (const v of user) console.log(v);      // ❌ user 就是个普通对象
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
  // TypeError - user is not iterable
}

// ✅ 想要"值"：Object.values；想要键值对：Object.entries
console.log(Object.values(user));            // [ 'u1', 'FMVP' ]
for (const [k, v] of Object.entries(user)) console.log(k, '=', v);
// id = u1
// name = FMVP