// 文件名：ex-02-mini-assert.js   运行：node ex-02-mini-assert.js
'use strict';

let pass = 0;
const fails = [];

function check(name, actual, expected) {
  const ok = Object.is(actual, expected);
  if (ok) pass++;
  else fails.push({ name, actual, expected });
}

// 这些全是你在面试题里背过、但没真跑过的
check('[] + []', [] + [], '');
check('[] + {}', [] + {}, '[object Object]');
check('({}) + []', ({} + []), '[object Object]');   // 括号包住才不会当成块
check('0.1 + 0.2 === 0.3', 0.1 + 0.2 === 0.3, false);
check('typeof null', typeof null, 'object');
check('typeof function(){}', typeof function () { }, 'function');
check('null == undefined', null == undefined, true);
check('[] == false', [] == false, true);
check('Boolean(\'0\')', Boolean('0'), true);
check('Boolean([])', Boolean([]), true);

for (const f of fails) {
  console.log(`✗ ${f.name}  实际=${JSON.stringify(f.actual)}  我以为是=${JSON.stringify(f.expected)}`);
}
console.log(`通过 ${pass}/${pass + fails.length}`);
// 通过 10/10