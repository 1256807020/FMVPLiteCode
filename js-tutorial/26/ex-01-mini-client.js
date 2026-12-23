// 文件名：ex-01-mini-client.js   运行：node ex-01-mini-client.js
'use strict';
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));

let backendCalls = 0;
async function fakeBackend(path) {            // 假装是服务端：第一次必失败
  backendCalls++;
  if (backendCalls === 1) throw Object.assign(new Error('ECONNRESET'), { retryable: true });
  return { code: 0, data: { path, hit: backendCalls }, message: 'ok' };
}

async function request(path, { timeout = 80, retries = 2, baseDelay = 10 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      let timer;
      const guard = new Promise((_, rej) => {
        timer = setTimeout(() => rej(Object.assign(new Error('超时'), { retryable: true })), timeout);
      });
      const res = await Promise.race([fakeBackend(path), guard]).finally(() => clearTimeout(timer));
      if (res.code !== 0) throw Object.assign(new Error(res.message), { retryable: false });
      return res.data;                          // 只把 data 交给业务
    } catch (e) {
      if (attempt === retries || !e.retryable) throw e;
      await sleep(baseDelay * 2 ** attempt);
      console.log(`第 ${attempt + 1} 次失败（${e.message}），重试`);
    }
  }
}

request('/api/products')
  .then((d) => console.log('最终拿到:', JSON.stringify(d)))
  .catch((e) => console.log('失败:', e.message));
// 第 1 次失败（ECONNRESET），重试
// 最终拿到: {"path":"/api/products","hit":2}