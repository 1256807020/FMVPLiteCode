// 文件名：ex-01-format-instant.js   运行：node ex-01-format-instant.js
'use strict';

function formatInstant(iso, locale = 'zh-CN', timeZone) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;          // 解析失败降级原样
  const tz = timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
  const opts = {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  };
  try {
    return new Intl.DateTimeFormat(locale, opts).format(d);
  } catch {
    // 时区字符串非法（比如 localStorage 里的脏值）时兜底 UTC，别让整页崩掉
    return new Intl.DateTimeFormat(locale, { ...opts, timeZone: 'UTC' }).format(d);
  }
}

const iso = '2026-12-19T02:03:04.000Z';     // 后端统一给 UTC

console.log(formatInstant(iso, 'zh-CN', 'Asia/Shanghai'));   // 2026/12/19 10:03
console.log(formatInstant(iso, 'zh-CN', 'UTC'));             // 2026/12/19 02:03
console.log(formatInstant(iso, 'en-US', 'Asia/Shanghai'));   // 12/19/2026, 10:03
console.log(formatInstant(iso, 'zh-CN', 'Asia/Shanghia'));   // 2026/12/19 02:03  ← 拼错的时区被兜到 UTC
console.log(formatInstant('not-a-date'));                    // not-a-date