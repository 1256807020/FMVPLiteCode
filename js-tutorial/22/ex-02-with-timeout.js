// 文件名：ex-02-with-timeout.js   运行：node ex-02-with-timeout.js
'use strict';

function withTimeout(promise, ms, label) {
  let id;
  const timeout = new Promise((_, reject) => {
    id = setTimeout(() => reject(new Error(`${label} 超时 ${ms}ms`)), ms);
  });
  // finally 里清掉定时器，否则快请求结束后定时器还在跑，进程要多等 100ms 才退出
  return Promise.race([promise, timeout]).finally(() => clearTimeout(id));
}

const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));

withTimeout(sleep(10, '快结果'), 50, 'fast').then((v) => console.log('拿到:', v));
// 拿到: 快结果

withTimeout(sleep(100, '慢结果'), 20, 'slow').catch((e) => console.log('捕获:', e.message));
// 捕获: slow 超时 20ms

Promise.allSettled([
  withTimeout(sleep(10, 'a'), 50, 'a'),
  withTimeout(sleep(100, 'b'), 20, 'b'),
]).then((rs) => console.log(rs.map((r) => r.status).join(',')));
// fulfilled,rejected