// 文件名：ex-02-module-pattern.js   运行：node ex-02-module-pattern.js
'use strict';

const counter = (() => {
  let count = 0;                       // 私有
  const listeners = [];

  function notify() {
    for (const fn of listeners.slice()) fn(count);
  }

  return {
    inc(step = 1) { count += step; notify(); return count; },
    get value() { return count; },
    reset() { count = 0; notify(); },
    onChange(fn) { listeners.push(fn); return () => {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    }; },
  };
})();

const off = counter.onChange((v) => console.log('变化:', v));
counter.inc();          // 变化: 1
counter.inc(5);         // 变化: 6
console.log(counter.value);   // 6
off();
counter.reset();
console.log(counter.value);   // 0

try {
  counter.count = 999;        // 从外部改不到私有变量
} catch {}
console.log('外部赋值无效:', counter.value);   // 0