// 文件名：ex-02-throttle-race.js   运行：node ex-02-throttle-race.js
'use strict';
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));

function throttle(fn, wait) {
  let last = 0;
  let timer = null;
  return function (...args) {
    const now = Date.now();
    const remain = wait - (now - last);
    if (remain <= 0) {
      last = now;
      fn.apply(this, args);
    } else if (!timer) {                    // 保证尾帧一定发
      timer = setTimeout(() => {
        timer = null;
        last = Date.now();
        fn.apply(this, args);
      }, remain);
    }
  };
}

let sent = 0;
const send = throttle(() => { sent++; }, 40);
for (let i = 0; i < 10; i++) send();

setTimeout(() => {
  console.log('10 次连续调用，40ms 节流后实际发送:', sent);   // 2

  console.log('--- 节流也不解决竞态 ---');
  let latest = 0;
  let seq = 0;
  const request = (q, ms) => {
    const id = ++seq;
    latest = id;
    return sleep(ms, q).then((v) => ({ id, v }));
  };
  request('ab', 50).then((r) => console.log(r.id === latest ? '显示 ' + r.v : '丢弃过期的 ' + r.v));
  request('abc', 10).then((r) => console.log(r.id === latest ? '显示 ' + r.v : '丢弃过期的 ' + r.v));
}, 120);
// 10 次连续调用，40ms 节流后实际发送: 2
// --- 节流也不解决竞态 ---
// 显示 abc
// 丢弃过期的 ab