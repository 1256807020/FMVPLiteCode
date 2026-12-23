// 文件名：pit-04-stale-submit.js   运行：node pit-04-stale-submit.js
'use strict';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let keyword = '';
let calls = 0;
function debounce(fn, wait) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), wait); };
}

const search = debounce(() => { calls++; console.log('发请求:', keyword); }, 100);

keyword = 'a'; search();
keyword = 'ab'; search();
console.log('用户立刻点了提交，读到:', keyword, '| 已发请求数:', calls);
sleep(200).then(() => console.log('200ms 后已发请求数:', calls));
// 用户立刻点了提交，读到: ab | 已发请求数: 0
// 发请求: ab
// 200ms 后已发请求数: 1