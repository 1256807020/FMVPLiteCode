// 文件名：ex-02-parse-stack.js   运行：node ex-02-parse-stack.js
'use strict';

function locate(err) {
  // 栈首行是 "Error: msg"，之后每行形如 "    at fn (path:line:col)"
  return err.stack
    .split('\n')
    .slice(1)
    .map((line) => line.match(/at (?:.*?\()?(.+):(\d+):\d+\)?$/))
    .filter((m) => m && !m[1].startsWith('node:'))   // 跳过 Node 内部帧
    .map((m) => ({ file: m[1].split(/[\\/]/).pop(), line: Number(m[2]) }));
}

function level3() { throw new Error('下单失败'); }
function level2() { level3(); }
function level1() { level2(); }

try {
  level1();
} catch (e) {
  console.log('message:', e.message);
  for (const f of locate(e)) console.log(`  ${f.file}:${f.line}`);
}
// message: 下单失败
//   ex-02-parse-stack.js:14      ← 抛错的那一行
//   ex-02-parse-stack.js:15      ← 调用 level3 的那一行
//   ex-02-parse-stack.js:16      ← 调用 level2 的那一行
//   ex-02-parse-stack.js:19      ← try 里调用 level1 的那一行