// 文件名：ex-01-merge-deep.js   运行：node ex-01-merge-deep.js
'use strict';

const isPlainObject = (v) => Object.prototype.toString.call(v) === '[object Object]';

function mergeDeep(base, patch) {
  const out = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    out[k] = isPlainObject(v) && isPlainObject(base[k]) ? mergeDeep(base[k], v) : v;
  }
  return out;
}

const defaults = {
  locale: 'zh',
  seo: { title: 'FMVP', keywords: ['建站'], robots: true },
  hero: { title: '你好', cta: { text: '联系我们', href: '/contact' } },
};

const siteOverride = {
  seo: { title: '绯趣 CMS' },
  hero: { cta: { href: '/zh/contact' } },
};

const merged = mergeDeep(defaults, siteOverride);
console.log(JSON.stringify(merged, null, 2));
// seo.keywords / seo.robots / hero.title / hero.cta.text 都保留了
// seo.title = "绯趣 CMS"，hero.cta.href = "/zh/contact"

// 关键：原对象没被改
console.log(defaults.seo.title, '|', defaults.hero.cta.href);   // FMVP | /contact