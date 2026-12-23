// 文件名：pit-03-tz-mismatch.js   运行：node pit-03-tz-mismatch.js
'use strict';
const iso = '2026-12-19T16:30:00.000Z';
const opts = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false };
const fmt = (tz) => new Intl.DateTimeFormat('zh-CN', { ...opts, timeZone: tz }).format(new Date(iso));

console.log('服务端按 UTC 渲染:', fmt('UTC'));                 // 2026/12/19 16:30
console.log('浏览器按上海渲染:', fmt('Asia/Shanghai'));       // 2026/12/20 00:30
console.log('不传 timeZone（跟随运行环境）:', new Intl.DateTimeFormat('zh-CN', opts).format(new Date(iso)));
// 不传 timeZone（跟随运行环境）: 2026/12/20 00:30