// 文件名：pit-02-copy-paste.js   运行：node pit-02-copy-paste.js
// 网上抄来的防抖，少了一行 clearTimeout
function debounceBroken(fn, delay) {
  let timer;
  return (...args) => {
    timer = setTimeout(() => fn(...args), delay);   // ❌ 没清掉上一个
  };
}

function debounceOk(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);                            // ✅ 关键的一行
    timer = setTimeout(() => fn(...args), delay);
  };
}

const log = [];
const a = debounceBroken((v) => log.push('broken:' + v), 20);
const b = debounceOk((v) => log.push('ok:' + v), 20);

['a', 'b', 'c'].forEach((v, i) => { a(v); b(v); });

setTimeout(() => console.log(log), 60);
// [ 'broken:a', 'broken:b', 'broken:c', 'ok:c' ]