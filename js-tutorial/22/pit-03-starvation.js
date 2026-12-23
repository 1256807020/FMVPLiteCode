// 文件名：pit-03-starvation.js   运行：node pit-03-starvation.js
let ticks = 0;
function spin(n) {
  if (n === 0) return;
  ticks++;
  Promise.resolve().then(() => spin(n - 1));   // 每轮都往微任务队列塞新的
}
setTimeout(() => console.log('timer 跑了 ticks =', ticks), 0);
spin(5000);
console.log('同步结束 ticks =', ticks);
// 同步结束 ticks = 1
// timer 跑了 ticks = 5000