// 文件名：ex-01-truncate-bytes.js   运行：node ex-01-truncate-bytes.js
'use strict';

const enc = new TextEncoder();

function truncateByBytes(str, maxBytes) {
  if (enc.encode(str).length <= maxBytes) return str;
  let out = '';
  let used = 0;
  for (const ch of str) {            // for...of 按码点，不会把 emoji 拆开
    const n = enc.encode(ch).length;
    if (used + n > maxBytes) break;
    out += ch;
    used += n;
  }
  return out;
}

const s = 'FMVP俱乐部👍很好';
console.log('总字节:', enc.encode(s).length);      // 23
console.log(truncateByBytes(s, 10));              // 'FMVP俱乐'
console.log(truncateByBytes(s, 11));              // 'FMVP俱乐'（再加「部」要 13 字节）
console.log(truncateByBytes(s, 20));              // 'FMVP俱乐部👍很'（再加「好」要 23 字节）