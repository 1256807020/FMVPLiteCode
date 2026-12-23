// 文件名：ex-01-lazy-pipeline.js   运行：node ex-01-lazy-pipeline.js
'use strict';

function* map(iterable, fn) {
  for (const v of iterable) yield fn(v);
}
function* filter(iterable, pred) {
  for (const v of iterable) if (pred(v)) yield v;
}
function* take(iterable, n) {
  if (n <= 0) return;
  let i = 0;
  for (const v of iterable) {
    yield v;
    if (++i >= n) return;          // 提前结束，后面的元素根本不会被算
  }
}

function* naturals() {
  let i = 1;
  while (true) yield i++;          // 无限序列，不会占内存
}

const result = [
  ...take(
    filter(map(naturals(), (n) => n * n), (n) => n % 2 === 1),
    5,
  ),
];
console.log(result);               // [ 1, 9, 25, 49, 81 ]

let evaluated = 0;
const counted = map(take(naturals(), 100), (n) => { evaluated++; return n; });
const it = take(counted, 3);
it.next(); it.next(); it.next();          // 只取三个，算三次
console.log('只算了几次:', evaluated);   // 3 —— 后面 97 个一次都没算