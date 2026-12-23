// 文件名：pit-02-generator-once.js   运行：node pit-02-generator-once.js
function* ids() {
  yield 'a1';
  yield 'a2';
  yield 'a3';
}

const g = ids();
console.log([...g]);        // [ 'a1', 'a2', 'a3' ]
console.log([...g]);        // []        ← 已经走完了，再展开就是空

// ✅ 要么每次重新调用工厂
console.log([...ids()]);    // [ 'a1', 'a2', 'a3' ]
console.log([...ids()]);    // [ 'a1', 'a2', 'a3' ]

// ✅ 要么先把结果落成数组再用
const list = [...ids()];
console.log(list.filter((x) => x !== 'a2'));   // [ 'a1', 'a3' ]