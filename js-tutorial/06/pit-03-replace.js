// 文件名：pit-03-replace.js   运行：node pit-03-replace.js
const path = '/zh/articles/zh-hello';

console.log(path.replace('zh', 'en'));        // '/en/articles/zh-hello'
console.log(path.replaceAll('zh', 'en'));     // '/en/articles/en-hello'
console.log(path.replace(/zh/g, 'en'));       // '/en/articles/en-hello'