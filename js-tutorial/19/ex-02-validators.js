// 文件名：ex-02-validators.js   运行：node ex-02-validators.js
'use strict';

// 和 lib/uuid.ts 同款：不加 g，加 ^...$ 锚定，配类型谓词
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const isUuid = (v) => typeof v === 'string' && UUID_RE.test(v);
const isSlug = (v) => typeof v === 'string' && SLUG_RE.test(v);
const isEmail = (v) => typeof v === 'string' && v.length <= 254 && EMAIL_RE.test(v);

console.log(isUuid('3f2504e0-4f89-11d3-9a0c-0305e82c3301'));   // true
console.log(isUuid('abc'));                                    // false
console.log(isSlug('fire-hydrant-2026'));                      // true
console.log(isSlug('-bad-'));                                  // false
console.log(isSlug('中文'));                                    // false   URL slug 只允许 ASCII
console.log(isEmail('a@b.com'));                               // true

// 批量校验：千万注意别在 map 里用同一个带 g 的正则
const ids = ['3f2504e0-4f89-11d3-9a0c-0305e82c3301', 'bad', '3F2504E0-4F89-11D3-9A0C-0305E82C3301'];
console.log(ids.map(isUuid));     // [ true, false, true ]   大小写都认，且结果稳定

// 演示"加了 g 会怎样"
const bad = /^[a-z]+$/g;
console.log(['abc', 'def'].map((s) => bad.test(s)));   // [ true, false ]  ← 第二项莫名其妙 false