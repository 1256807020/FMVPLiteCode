// 文件名：pit-01-length.js   运行：node pit-01-length.js
console.log('中文'.length);     // 2    —— 这里恰好对
console.log('👍'.length);       // 2    —— 一个 emoji 占两个 UTF-16 码元
console.log('👍'.split('').length);  // 2，拆出来是坏字符

console.log([...'👍'].length);  // 1    —— 按码点拆才对
console.log(Array.from('a👍b').length);  // 3