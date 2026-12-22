// 文件名：pit-01-concat-object.js   运行：node pit-01-concat-object.js
const payload = { id: 'a1', price: 1200 };

console.log('payload: ' + payload);        // payload: [object Object]
console.log('payload:', payload);          // payload: { id: 'a1', price: 1200 }
console.log('payload: ' + JSON.stringify(payload));   // payload: {"id":"a1","price":1200}