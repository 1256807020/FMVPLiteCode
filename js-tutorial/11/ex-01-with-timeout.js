// 文件名：ex-01-with-timeout.js   运行：node ex-01-with-timeout.js
'use strict';

function withTimeout(promise, ms, label = 'task') {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} 超时 ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function retry(fn, { times = 3, delay = 50 } = {}) {
  let lastErr;
  for (let i = 1; i <= times; i++) {
    try {
      return await fn(i);
    } catch (e) {
      lastErr = e;
      console.log(`第 ${i} 次失败：${e.message}`);
      if (i < times) await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastErr;
}

const slow = () => new Promise((r) => setTimeout(() => r('慢接口结果'), 200));
const flaky = () => {
  let n = 0;
  return async (attempt) => {
    n++;
    if (n < 3) throw new Error('ECONNRESET');
    return `第 ${attempt} 次成功`;
  };
};

(async () => {
  try {
    await withTimeout(slow(), 50, '慢接口');
  } catch (e) {
    console.log('捕获：', e.message);          // 捕获： 慢接口 超时 50ms
  }

  console.log(await retry(flaky(), { times: 3, delay: 10 }));
  // 第 1 次失败：ECONNRESET
  // 第 2 次失败：ECONNRESET
  // 第 3 次成功
})();