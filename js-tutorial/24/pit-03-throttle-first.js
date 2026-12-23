// 文件名：pit-03-throttle-first.js   运行：node pit-03-throttle-first.js
'use strict';
const t0 = Date.now();
const at = () => `+${Date.now() - t0}ms`;

function throttleByTime(fn, wait) {         // 时间戳版
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= wait) { last = now; fn(...args); }   // 首次立刻执行
  };
}
function throttleByTimer(fn, wait) {        // 定时器版
  let timer = null;
  return (...args) => {
    if (timer) return;
    timer = setTimeout(() => { timer = null; fn(...args); }, wait);   // 首次等一个周期
  };
}

const a = throttleByTime((v) => console.log('时间戳版:', v, at()), 50);
const b = throttleByTimer((v) => console.log('定时器版:', v, at()), 50);

a(1); b(1); a(2); b(2); a(3); b(3);
setTimeout(() => { a(4); b(4); }, 120);
// 时间戳版: 1 +0ms
// 定时器版: 1 +64ms      ← 第一次就晚了 64ms
// 时间戳版: 4 +126ms
// 定时器版: 4 +188ms