// 文件名：ex-01-debounce-full.js   运行：node ex-01-debounce-full.js
'use strict';

function debounce(fn, wait, { leading = false, trailing = true } = {}) {
  let timer = null;
  let lastArgs = null;
  let calledLeading = false;

  const wrapped = function (...args) {
    lastArgs = args;
    if (leading && !calledLeading) {          // 窗口开头的第一次：立刻执行
      fn.apply(this, args);
      calledLeading = true;
      lastArgs = null;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {                // 窗口结束
      calledLeading = false;
      timer = null;
      if (trailing && lastArgs) { fn(...lastArgs); lastArgs = null; }
    }, wait);
  };

  wrapped.flush = () => {                     // 立刻兑现，给"提交"按钮用
    if (!timer) return;
    clearTimeout(timer);
    timer = null;
    if (lastArgs) { fn(...lastArgs); lastArgs = null; }
  };
  wrapped.cancel = () => {
    clearTimeout(timer);
    timer = null;
    lastArgs = null;
  };
  return wrapped;
}

let n = 0;
const d = debounce(() => { n++; }, 30);
d(); d(); d();
setTimeout(() => {
  console.log('trailing 默认，3 次调用后触发次数:', n);   // 1
  n = 0;
  const l = debounce(() => { n++; }, 30, { leading: true });
  l(); l(); l();
  setTimeout(() => console.log('leading:true（trailing 默认仍开着），触发次数:', n), 80);   // 2
}, 60);