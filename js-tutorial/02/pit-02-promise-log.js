// 文件名：pit-02-promise-log.js   运行：node pit-02-promise-log.js
const p = new Promise((r) => setTimeout(() => r('结果'), 10));

console.log(p);                 // Promise { <pending> }  —— 没等到结果
p.then((v) => console.log(v));  // 结果

(async () => {
  console.log(await p);         // 结果 —— await 之后才是值
})();