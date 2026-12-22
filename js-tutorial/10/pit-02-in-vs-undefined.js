// 文件名：pit-02-in-vs-undefined.js   运行：node pit-02-in-vs-undefined.js
const cfg = { localePrefix: undefined, theme: 'default' };
const defaults = { localePrefix: 'always', theme: 'default', darkMode: false };

for (const k of Object.keys(defaults)) {
  const configured = cfg[k] !== undefined;   // ❌ 显式配成 undefined 也会被判成"没配"
  console.log(k, configured);
}
// localePrefix false  ← 本想显式关掉，结果被默认值覆盖
// theme true
// darkMode false

console.log('localePrefix' in cfg);            // true —— 键存在
console.log(Object.hasOwn(cfg, 'theme'));      // true —— 不看原型链