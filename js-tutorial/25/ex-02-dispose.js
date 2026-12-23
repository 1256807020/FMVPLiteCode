// 文件名：ex-02-dispose.js   运行：node ex-02-dispose.js
'use strict';
const { EventEmitter } = require('node:events');

function subscribe(emitter, event, handler) {
  emitter.on(event, handler);
  let disposed = false;
  return function dispose() {
    if (disposed) return;              // 幂等：重复调用无害
    disposed = true;
    emitter.off(event, handler);
  };
}

const bus = new EventEmitter();
const off1 = subscribe(bus, 'tick', () => console.log('A 收到 tick'));
const off2 = subscribe(bus, 'tick', () => console.log('B 收到 tick'));

console.log('订阅后:', bus.listenerCount('tick'));   // 2
bus.emit('tick');
// A 收到 tick
// B 收到 tick

off1();
off1();                                              // 重复调用，不会误删别人
console.log('A 退订（调了两次）后:', bus.listenerCount('tick'));   // 1
bus.emit('tick');
// B 收到 tick