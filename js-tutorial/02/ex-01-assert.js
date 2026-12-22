// 文件名：ex-01-assert.js   运行：node ex-01-assert.js
'use strict';

const results = [];
function assertEq(name, actual, expected) {
  const ok = Object.is(actual, expected);
  results.push(ok);
  console.log(ok ? `✓ ${name}` : `✗ ${name}  实际=${String(actual)} 期望=${String(expected)}`);
}
function assertThrows(name, fn) {
  try { fn(); results.push(false); console.log(`✗ ${name}  没抛错`); }
  catch { results.push(true); console.log(`✓ ${name}`); }
}

assertEq('1 + 1', 1 + 1, 2);
assertEq('NaN 用 Object.is 才等自己', Object.is(NaN, NaN), true);
assertThrows('除以 0 不抛错？', () => { if (1 / 0 !== Infinity) throw new Error('x'); });
assertThrows('JSON.parse 非法字符串会抛', () => JSON.parse('{bad}'));

const failed = results.filter((r) => !r).length;
console.log(`\n共 ${results.length} 条，失败 ${failed} 条`);
process.exitCode = failed ? 1 : 0;   // 失败就返回非 0，能直接接 CI