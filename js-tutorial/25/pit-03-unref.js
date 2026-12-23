// 文件名：pit-03-unref.js   运行：node pit-03-unref.js
'use strict';
const started = Date.now();
const timer = setInterval(() => {}, 1000);
timer.unref();                     // ← 关键这行
process.on('exit', () => console.log('进程退出，耗时约', Math.round((Date.now() - started) / 100) * 100, 'ms'));
// 进程退出，耗时约 0 ms