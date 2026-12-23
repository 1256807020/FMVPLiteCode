// 文件名：pit-02-nexttick.js   运行：node pit-02-nexttick.js
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise.then'));
queueMicrotask(() => console.log('queueMicrotask'));
process.nextTick(() => console.log('nextTick'));
console.log('同步代码');
// 同步代码
// nextTick
// promise.then
// queueMicrotask
// timeout