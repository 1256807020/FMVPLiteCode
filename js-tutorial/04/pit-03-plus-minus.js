// 文件名：pit-03-plus-minus.js   运行：node pit-03-plus-minus.js
console.log('1' + 2);        // '12'   加号：有字符串就拼串
console.log('1' - 2);        // -1     减号：一律转数字
console.log('1' * '2');      // 2
console.log(true + 1);       // 2
console.log([] + []);        // ''     数组转原始值是 join(',')
console.log([] + {});        // '[object Object]'
console.log([1, 2] + [3]);   // '1,23'
console.log(1 + 2 + '3');    // '33'   从左到右
console.log('1' + 2 + 3);    // '123'