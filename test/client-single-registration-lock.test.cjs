'use strict';
// client-single-registration-lock.test.cjs —— ⭐ M2-7「清重复注册」的注册面锁
//
// ─────────────────────────────────────────────────────────────────────────────
// 由来（2026-11-28 · M2 合并批 · M2-7）
//   合并前是两个独立插件 ⇒ 设置里两条 `settings.section` 注册（增强半 `model-plugins`
//   + 模板半 `dsh-prompt-toolbox`）、两条 `/prompt` 触发源。合成单包后必须各只剩一条：
//   设置左栏只有一个「提示词」入口、`/prompt` 候选只列一次。
//
//   M2-6 的验收是「真机看了一眼」（结果面）；本仓的教训是**看着像对不等于有锁**
//   （test-inventory 元判据就是为「文件在但判据没跑」建的）。⇒ 本文件把**注册面**
//   变成每次 `npm test` 都跑的锁；真机复核仍由 M2-10 装包验收承担，⛔ 本文件不代替它。
//
// ⚠ 判据面（只读 `lib/client.cjs` 产物文本 = 最终装进页面的那一份）：
//   ① `slots.inject('settings.section')` 注册点 **恰好 1 处**，且该处 id 为 `model-plugins`；
//      旧 id `dsh-prompt-toolbox` 在产物里**一律视为残留**（模板半不得再自己注册设置页）。
//   ② `.registerSource(` 调用点 **恰好 1 处**，且入参是 `buildPromptSource()`（`/prompt` 源唯一）。
//   ③ `__ModuleLoader__.load(` **恰好 1 处**（一个插件只有一条 client 装配入口）。
//   ④ 产物与构建脚本里**不得再出现 `embeddedSettings`**：那条开关一旦复活，第二条
//      `settings.section` 注册就会随「不传参」重新长出来（M2-6 之前正是这个形态）。
//
// ⚠ 口径：先剥注释再计数（复用 scripts/lib/code-only.mjs，⛔ 不自写第二份剥注释）。
//   注释里提这两个槽位名是合法的（产物头注、装配说明），不算注册点。
//
// ⚠ 本锁**不判**：某条注册的 order/priority/label 是否合理、运行时是否真被宿主挂上
//   （那是真机结果面），也不判 vendor 源码面（那是 `build-client.mjs --check` 的活）。

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const CLIENT = path.join(ROOT, 'lib', 'client.cjs');
const BUILD = path.join(ROOT, 'scripts', 'build-client.mjs');

let codeOnlyPromise = null;
function codeOnlyOf(src) {
  if (!codeOnlyPromise) codeOnlyPromise = import('../scripts/lib/code-only.mjs');
  return codeOnlyPromise.then((m) => m.codeOnly(src));
}

// ══════════════════════════════════════════════════════════════════════════
// 纯解析原语（给变异自证用；不读盘）
// ══════════════════════════════════════════════════════════════════════════

/** 统计 `slots.inject('settings.section' ...)` 形态的注册点数量。 */
function countSettingsInject(code) {
  return (code.match(/slots\.inject\(\s*(['"])settings\.section\1/g) || []).length;
}

/** 产物里出现的设置页 id 清单（只认 `id: '...'` 字面量）。 */
function settingsIds(code) {
  const out = [];
  for (const m of code.matchAll(/name:\s*(['"])settings\.section\1\s*,\s*id:\s*(['"])([^'"]+)\2/g)) {
    out.push(m[3]);
  }
  return out;
}

/** 统计 `/prompt` 触发源注册点（`.registerSource(` 调用）。 */
function countRegisterSources(code) {
  return (code.match(/\.registerSource\s*\(/g) || []).length;
}

/** 统计单 factory 装配入口（`__ModuleLoader__.load(`）。 */
function countLoaderLoads(code) {
  return (code.match(/__ModuleLoader__\.load\(/g) || []).length;
}

// ══════════════════════════════════════════════════════════════════════════
// SRL-01 设置页注册面唯一
// ══════════════════════════════════════════════════════════════════════════
test('SRL-01 产物里 settings.section 注册点恰好 1 处，且 id 唯一为 model-plugins', async () => {
  const code = await codeOnlyOf(fs.readFileSync(CLIENT, 'utf8'));
  assert.equal(countSettingsInject(code), 1,
    '⛔ settings.section 注册点必须恰好 1 处（多条 ⇒ 设置里会多出入口）：实得 ' + countSettingsInject(code));
  assert.deepEqual(settingsIds(code), ['model-plugins'],
    '⛔ 唯一那处注册的 id 必须是 model-plugins；旧 id dsh-prompt-toolbox 是模板半自己注册设置页的残留');
});

test('SRL-02 产物不含模板半的旧设置页 id（dsh-prompt-toolbox）', async () => {
  const code = await codeOnlyOf(fs.readFileSync(CLIENT, 'utf8'));
  assert.equal(code.indexOf('dsh-prompt-toolbox'), -1,
    '⛔ 产物里仍有 dsh-prompt-toolbox ⇒ 模板半还在注册自己的设置页（M2-6 的合一被绕过）');
});

// ══════════════════════════════════════════════════════════════════════════
// SRL-03 /prompt 触发源唯一
// ══════════════════════════════════════════════════════════════════════════
test('SRL-03 产物里 /prompt 触发源注册点恰好 1 处，入参是 buildPromptSource()', async () => {
  const code = await codeOnlyOf(fs.readFileSync(CLIENT, 'utf8'));
  assert.equal(countRegisterSources(code), 1,
    '⛔ inputTriggers.registerSource 必须恰好 1 处（两条 ⇒ /prompt 候选列两次）：实得 ' + countRegisterSources(code));
  assert.match(code, /\.registerSource\(\s*buildPromptSource\(\s*\)\s*\)/,
    '⛔ 唯一那处 registerSource 的入参必须是 buildPromptSource()');
  // 反向：触发词源本身也只应有一份工厂（同模块被重复内联时这里会 >1）
  assert.equal((code.match(/function buildPromptSource\s*\(/g) || []).length, 1,
    '⛔ buildPromptSource 定义必须只有 1 份（内联重复会各自注册一次）');
});

// ══════════════════════════════════════════════════════════════════════════
// SRL-04 单 client 装配入口 + 无「嵌入设置」逃生开关
// ══════════════════════════════════════════════════════════════════════════
test('SRL-04 产物只有一条 __ModuleLoader__.load，且不再有 embeddedSettings 开关', async () => {
  const code = await codeOnlyOf(fs.readFileSync(CLIENT, 'utf8'));
  assert.equal(countLoaderLoads(code), 1, '⛔ 一个插件只能有一条 client 装配入口');
  assert.equal(code.indexOf('embeddedSettings'), -1,
    '⛔ embeddedSettings 开关必须彻底删除：它一旦复活，「不传参」的分支就会重新注册第二个 settings.section');

  const build = await codeOnlyOf(fs.readFileSync(BUILD, 'utf8'));
  assert.equal(build.indexOf('embeddedSettings'), -1,
    '⛔ scripts/build-client.mjs 不得再传 embeddedSettings（模板半已无独立设置页模式）');
});

// ══════════════════════════════════════════════════════════════════════════
// SRL-B1/B2 变异自证：判据有牙（多一条注册必红 / 空文本 fail-closed）
// ══════════════════════════════════════════════════════════════════════════
test('SRL-B1 变异自证：多插一条 settings.section 注册 ⇒ SRL-01 必红', async () => {
  const code = await codeOnlyOf(fs.readFileSync(CLIENT, 'utf8'));
  const base = countSettingsInject(code);
  // 变异落点取「文本末尾追加」而不依赖产物里已有 inject 的书写形态：
  // 本自证要证明的是**计数与判据对多出来的注册有牙**，不依赖基线是几处。
  const tampered = code + "\nslots.inject('settings.section', () => slots.register({ name: 'settings.section', id: 'dsh-prompt-toolbox' }, null));\n";
  assert.equal(countSettingsInject(tampered), base + 1,
    '变异后注册点必须比基线多 1 处，实得 ' + countSettingsInject(tampered) + '（基线 ' + base + '）');
  assert.ok(settingsIds(tampered).includes('dsh-prompt-toolbox'),
    '变异后 id 清单必须含 dsh-prompt-toolbox（否则 SRL-01 对第二条注册无感）');
  assert.notEqual(countSettingsInject(tampered), 1, '变异后必须不满足「恰好 1 处」');
});

test('SRL-B2 变异自证：产物文本为空 ⇒ 判据 fail-closed 判红（不是「0 处就绿」）', async () => {
  const empty = '';
  assert.notEqual(countSettingsInject(empty), 1, '空文本必须判红（注册点 0 处 ≠ 恰好 1 处）');
  assert.notEqual(countRegisterSources(empty), 1, '空文本必须判红（触发源 0 处 ≠ 恰好 1 处）');
  assert.notEqual(countLoaderLoads(empty), 1, '空文本必须判红（装配入口 0 处 ≠ 恰好 1 处）');
});

// ══════════════════════════════════════════════════════════════════════════
// SRL-C1 负控：真实产物上四条计数与断言同向（防「恒红」）
// ══════════════════════════════════════════════════════════════════════════
test('SRL-C1 负控：当前产物读数 = 注册面唯一（1/1/1，无旧 id、无开关）', async () => {
  const code = await codeOnlyOf(fs.readFileSync(CLIENT, 'utf8'));
  assert.deepEqual(
    {
      settings: countSettingsInject(code),
      sources: countRegisterSources(code),
      loaders: countLoaderLoads(code),
      hasOldId: code.indexOf('dsh-prompt-toolbox') !== -1,
      hasFlag: code.indexOf('embeddedSettings') !== -1,
    },
    { settings: 1, sources: 1, loaders: 1, hasOldId: false, hasFlag: false },
    '负控：若这条红而 SRL-01..04 绿，说明计数口径与断言不同向',
  );
});
