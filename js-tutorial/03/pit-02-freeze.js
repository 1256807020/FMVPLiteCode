// 文件名：pit-02-freeze.js   运行：node pit-02-freeze.js
'use strict';
const cfg = Object.freeze({ port: 3000 });

try {
  cfg.port = 8080;
} catch (e) {
  console.log('严格模式下抛错:', e.message);
  // TypeError: Cannot assign to read only property 'port' of object
}

console.log('port 仍是:', cfg.port);   // 3000