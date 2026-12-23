// 文件名：pit-02-object-key-cache.js   运行：node pit-02-object-key-cache.js
'use strict';
const cache = new Map();
const key = { locale: 'zh', slug: 'fire-hydrant' };
cache.set(key, '<html>详情页</html>');

console.log('用新对象查:', cache.get({ locale: 'zh', slug: 'fire-hydrant' }));   // undefined
console.log('缓存里堆了几条:', cache.size);                                        // 1

const toKey = (o) => `${o.locale}:${o.slug}`;      // 复合字符串键
const cache2 = new Map();
cache2.set(toKey(key), '<html>详情页</html>');
console.log('字符串键命中:', cache2.get(toKey({ locale: 'zh', slug: 'fire-hydrant' })));
// 字符串键命中: <html>详情页</html>