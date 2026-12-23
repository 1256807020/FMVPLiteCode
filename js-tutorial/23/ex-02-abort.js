// 文件名：ex-02-abort.js   运行：node ex-02-abort.js
'use strict';

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const id = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(id);              // 取消 = 清定时器，别让它继续占着
      reject(signal.reason);
    }, { once: true });
  });
}

const ac = new AbortController();
setTimeout(() => ac.abort(new Error('用户切换了页面')), 20);

sleep(1000, ac.signal)
  .then(() => console.log('不该到这一行'))
  .catch((e) => console.log('已取消:', e.name, '|', e.message));
// 已取消: Error | 用户切换了页面