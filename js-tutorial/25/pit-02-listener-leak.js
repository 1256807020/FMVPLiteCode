// 文件名：pit-02-listener-leak.js   运行：node pit-02-listener-leak.js
'use strict';
const { EventEmitter } = require('node:events');
const bus = new EventEmitter();
bus.setMaxListeners(5);

function render(i) {
  bus.on('order:created', () => console.log(`第 ${i} 次订阅的回调还在`));
}
for (let i = 1; i <= 5; i++) render(i);

console.log('监听器数量:', bus.listenerCount('order:created'));   // 5
bus.emit('order:created');
// 第 1 次订阅的回调还在
// 第 2 次订阅的回调还在
// 第 3 次订阅的回调还在
// 第 4 次订阅的回调还在
// 第 5 次订阅的回调还在