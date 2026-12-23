// 文件名：pit-02-all-fail-fast.js   运行：node pit-02-all-fail-fast.js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const p1 = sleep(20).then(() => '请求1 完成');
const p2 = sleep(10).then(() => { throw new Error('请求2 失败'); });

Promise.all([p1, p2]).catch((e) => console.log('all 拒绝:', e.message));
p1.then((v) => console.log('但 p1 照旧跑完:', v));
// all 拒绝: 请求2 失败
// 但 p1 照旧跑完: 请求1 完成