// 文件名：pit-01-foreach-async.js   运行：node pit-01-foreach-async.js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ids = [1, 2, 3];
const results = [];

ids.forEach(async (id) => {
  await sleep(30 - id * 10);
  results.push(id);
});

console.log('forEach 之后:', results);            // forEach 之后: []
setTimeout(() => console.log('100ms 之后:', results), 100);   // 100ms 之后: [ 3, 2, 1 ]