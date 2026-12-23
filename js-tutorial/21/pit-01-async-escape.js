// 文件名：pit-01-async-escape.js   运行：node pit-01-async-escape.js
try {
  setTimeout(() => {
    throw new Error('定时器里炸了');
  }, 0);
} catch (e) {
  console.log('catch 到了:', e.message);   // 永远不会执行
}

process.on('uncaughtException', (e) => console.log('process 兜底:', e.message));

setTimeout(() => console.log('主流程已经跑完了'), 10);
// process 兜底: 定时器里炸了
// 主流程已经跑完了