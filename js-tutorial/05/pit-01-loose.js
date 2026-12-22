// 文件名：pit-01-loose.js   运行：node pit-01-loose.js
console.log('' == 0);          // true
console.log('0' == false);     // true
console.log([] == false);      // true
console.log([0] == false);     // true
console.log('' == false);      // true

// 于是这段代码会把「合法的空字符串」当成「没填」
function save(v) {
  if (v != null) return '保存';
  return '跳过';
}
console.log(save(''), save(0), save(null));   // 保存 保存 跳过