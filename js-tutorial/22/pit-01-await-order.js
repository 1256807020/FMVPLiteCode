// 文件名：pit-01-await-order.js   运行：node pit-01-await-order.js
async function a() {
  console.log('a1');
  await null;              // 哪怕 await 一个普通值，也要让出一次微任务
  console.log('a2');
}

console.log('start');
setTimeout(() => console.log('timeout'), 0);
a();
Promise.resolve().then(() => console.log('then'));
console.log('end');
// start
// a1
// end
// a2
// then
// timeout