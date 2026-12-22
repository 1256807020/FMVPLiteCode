// 文件名：pit-01-map-arrow.js   运行：node pit-01-map-arrow.js
const rows = [{ id: 1, name: '工业泵' }, { id: 2, name: '阀门' }];

console.log(rows.map((r) => { r.name; }));        // [ undefined, undefined ]
console.log(rows.map((r) => { return r.name; })); // [ '工业泵', '阀门' ]
console.log(rows.map((r) => r.name));             // [ '工业泵', '阀门' ]