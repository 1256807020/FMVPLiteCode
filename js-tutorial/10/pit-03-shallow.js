// 文件名：pit-03-shallow.js   运行：node pit-03-shallow.js
const base = { site: { title: 'FMVP', seo: { keywords: [] } } };
const copy = { ...base };

copy.site.title = '改过了';
console.log(base.site.title);        // 改过了 —— 第一层是新对象，第二层还是同一个

copy.site = { title: '整体替换' };
console.log(base.site.title);        // 改过了 —— 这次没影响，因为换掉了整个 site 引用