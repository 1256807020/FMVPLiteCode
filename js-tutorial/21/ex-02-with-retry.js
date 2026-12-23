// 文件名：ex-02-with-retry.js   运行：node ex-02-with-retry.js
'use strict';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function withRetry(fn, { retries = 2, baseDelay = 10, shouldRetry = (e) => e.retryable === true } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(attempt);
    } catch (e) {
      lastErr = e;
      if (attempt === retries || !shouldRetry(e)) throw e;   // 用尽 or 不该重试
      await sleep(baseDelay * 2 ** attempt);                 // 指数退避
    }
  }
  throw lastErr;
}

let n = 0;
const flaky = async () => {
  n++;
  if (n < 3) throw Object.assign(new Error(`第 ${n} 次失败`), { retryable: true });
  return `第 ${n} 次成功`;
};

const fatal = async () => {
  throw Object.assign(new Error('400 参数错'), { retryable: false });
};

let m = 0;
const alwaysFail = async () => {
  m++;
  throw Object.assign(new Error(`第 ${m} 次`), { retryable: true });
};

(async () => {
  console.log(await withRetry(flaky, { retries: 3 }));          // 第 3 次成功

  await withRetry(fatal, { retries: 3 }).catch((e) =>
    console.log('不重试直接抛:', e.message));                   // 不重试直接抛: 400 参数错

  await withRetry(alwaysFail, { retries: 2 }).catch((e) =>
    console.log('用尽重试:', e.message, '调用次数', m));         // 用尽重试: 第 3 次 调用次数 3
})();