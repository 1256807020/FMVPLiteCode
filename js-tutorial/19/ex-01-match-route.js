// 文件名：ex-01-match-route.js   运行：node ex-01-match-route.js
'use strict';

function compileRoute(pattern) {
  const keys = [];
  const source = pattern
    .replace(/\/:(\w+)/g, (_, key) => { keys.push(key); return '/([^/]+)'; })
    .replace(/\//g, '\\/');
  const re = new RegExp(`^${source}$`);
  return (path) => {
    const m = re.exec(path);
    if (!m) return null;
    return Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
  };
}

const matchProduct = compileRoute('/zh/products/:slug');
const matchCategoryPage = compileRoute('/:locale/categories/:id/edit');

console.log(matchProduct('/zh/products/fire-hydrant'));
// { slug: 'fire-hydrant' }
console.log(matchProduct('/zh/categories/x'));       // null
console.log(matchCategoryPage('/ja/categories/42/edit'));
// { locale: 'ja', id: '42' }

// 环境里带编码的 slug 也能还原
console.log(matchProduct('/zh/products/%E6%B6%88%E7%81%AB%E6%A0%93'));
// { slug: '消火栓' }