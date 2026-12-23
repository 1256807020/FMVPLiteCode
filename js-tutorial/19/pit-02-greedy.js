// 文件名：pit-02-greedy.js   运行：node pit-02-greedy.js
const html = '<b>1</b><b>2</b>';

console.log(html.match(/<b>.*<\/b>/)[0]);    // <b>1</b><b>2</b>   ← 贪婪，一条吃到尾
console.log(html.match(/<b>.*?<\/b>/)[0]);   // <b>1</b>            ← 非贪婪
console.log(html.match(/<b>[^<]*<\/b>/g));   // [ '<b>1</b>', '<b>2</b>' ]  ← 用否定字符类更稳