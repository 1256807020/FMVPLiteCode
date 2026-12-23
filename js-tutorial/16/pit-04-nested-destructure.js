// 文件名：pit-04-nested-destructure.js   运行：node pit-04-nested-destructure.js
const res = { code: 0, data: { list: [{ id: 'a1' }] } };

const { data: { list: [first] } } = res;
console.log(first.id);                 // a1

const empty = { code: 0 };
try {
  const { data: { list } } = empty;    // ❌ data 是 undefined
} catch (e) {
  console.log(e.constructor.name);     // TypeError
}

// ✅ 给中间层兜底
const { data: { list = [] } = {} } = empty;
console.log(list);                     // []