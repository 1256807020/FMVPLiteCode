// 文件名：pit-04-async-try.js   运行：node pit-04-async-try.js
async function boom() {
  throw new Error('接口 500');
}

try {
  boom();                     // ❌ 没有 await：返回的是 rejected Promise，异常不在这个 try 里
  console.log('try 里没抓到');
} catch (e) {
  console.log('不该走到这里');
}

process.on('unhandledRejection', (e) => {
  console.log('只有这里能看到：', e.message);   // 只有这里能看到： 接口 500
});