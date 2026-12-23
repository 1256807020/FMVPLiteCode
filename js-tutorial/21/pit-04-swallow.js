// 文件名：pit-04-swallow.js   运行：node pit-04-swallow.js
function swallow() {
  try {
    JSON.parse('{');
  } catch {
    // 什么都不做 —— 错误彻底消失，日志里查不到任何痕迹
  }
  return 'ok';
}
console.log(swallow());                       // ok

function finallyReturn() {
  try {
    return 'try';
  } finally {
    return 'finally';                         // ⚠️ 覆盖了 try 的返回值
  }
}
console.log(finallyReturn());                 // finally

function onlyFinally() {
  try {
    return 'try';
  } finally {
    console.log('  finally 跑了');             // 先执行，然后返回 try 的值
  }
}
console.log(onlyFinally());
//   finally 跑了
// try