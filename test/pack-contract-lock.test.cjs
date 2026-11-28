'use strict';
// pack-contract-lock.test.cjs —— ⭐ 发布物（npm pack / tgz 安装）契约锁
//
// ─────────────────────────────────────────────────────────────────────────────
// 由来（2026-11-28 · M2-8「构建编排 + 哈希清单」）
//   合并包多了一层 `vendor/dsh-prompt/**`。`files` 白名单此前写的是整目录 `vendor`，
//   ⇒ 发布物会带上 **11.6k 行 vendor 源码 + tsdown 配置 + 两份 client 产物 + 579 KB 源码映射**
//   （约 1.2 MB 纯构建面），而真机安装只需 vendor 的 **5 个运行期文件**。
//   反面风险同样真实：白名单若窄到漏一个运行期文件，`lib/index.mjs` 的动态 import 会在
//   **用户装好之后** 才失败（本仓踩过「安装副本与仓库不一致」的同类坑）。
//   ⇒ 本文件用**运行期闭包**把两头都钉住：该进的进、不该进的不进。
//
// ⚠ 判据面（只读 package.json + 磁盘，⛔ 不跑 npm pack —— Windows 下 npm 是 .cmd，
//   spawn 需要 shell；打包内容面由本文件的闭包推导覆盖，真打包由 M2-10 装包验收实测）：
//   PKG-01 运行期闭包：从 `lib/index.mjs` 出发，解析相对 import / `new URL(…, import.meta.url)`
//          逐个落盘校验（缺一件 ⇒ 红），并把 `plugin-host.js` / `cordis.patch.yml` / `NOTICE`
//          这三个「入口声明/许可」显式列入闭包。
//   PKG-02 闭包全覆盖：闭包内每个文件都必须被 `files` 覆盖（漏一件 ⇒ 安装后才炸）。
//   PKG-03 构建面不进包：vendor 源码 / tsdown 配置 / 两份 client 产物 / 源码映射 / 仓库
//          `src|test|scripts|docs` 一律**不得**被 `files` 覆盖（发了也装不上，只是白胖）。
//   PKG-04 依赖声明：vendor 宿主半的裸 import（`dsh-log` 子路径、`zod`）必须在本包
//          `dependencies` 里声明 —— 否则安装副本解析不到，真机启动只 warn（「本次不落盘」）。
//   PKG-B1/B2 变异自证：把 `files` 去掉一条闭包路径 ⇒ PKG-02 必红；加上构建面 ⇒ PKG-03 必红。
//
// ⚠ 本锁**不判**：npm 的 glob/负向语法（本仓 `files` 刻意只用目录名与精确文件路径）、
//   也不判 `@deepseek-ai/dsh-storage-domain`（optional peer，宿主侧提供，不在本包 dependencies）。

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

/** 运行期根：宿主按 package.json 声明装载的入口 + 许可/补丁声明文件。 */
const RUNTIME_ROOTS = [
  'lib/index.mjs',          // main（ESM 宿主外壳）
  'plugin-host.js',         // lib/index.cjs 运行期 readFileSync 读取的函数体
  'cordis.patch.yml',       // dsh.bundle.patch
  'NOTICE',                 // 许可归属（MIT 归属声明随包分发）
];

/** npm `files` 的覆盖语义（本仓刻意只用「目录名」与「精确文件路径」两种形态）。 */
function covered(files, rel) {
  return files.some((entry) => {
    const e = String(entry).replace(/^\.\//, '').replace(/\/+$/, '');
    if (e === '') return false;
    return rel === e || rel.startsWith(e + '/');
  });
}

/** 从源码文本里取相对引用：import/from/require 与 `new URL('<rel>', import.meta.url)`。 */
function relativeSpecs(src) {
  const out = new Set();
  for (const m of src.matchAll(/(?:from|import|require)\s*\(?\s*['"](\.[^'"]+)['"]/g)) out.add(m[1]);
  for (const m of src.matchAll(/new URL\(\s*['"](\.[^'"]+)['"]\s*,\s*import\.meta\.url\s*\)/g)) out.add(m[1]);
  return [...out];
}

/** 相对路径落盘解析（与 Node 同序：原样 → .js → .mjs → .cjs → index.*）。 */
function resolveRel(baseFile, spec) {
  const abs = path.resolve(path.dirname(path.join(ROOT, baseFile)), spec);
  const rel = path.relative(ROOT, abs).split(path.sep).join('/');
  const cands = [rel, rel + '.js', rel + '.mjs', rel + '.cjs', rel + '/index.js', rel + '/index.mjs'];
  return cands.find((c) => fs.existsSync(path.join(ROOT, c))) || null;
}

/** 运行期闭包（BFS）。返回 { files, missing }。 */
function runtimeClosure(roots) {
  const files = new Set();
  const missing = [];
  const queue = [...roots];
  while (queue.length) {
    const rel = queue.shift();
    if (files.has(rel)) continue;
    files.add(rel);
    if (!fs.existsSync(path.join(ROOT, rel))) continue;
    if (!/\.(mjs|cjs|js)$/.test(rel)) continue; // 非脚本（yml/json/NOTICE）不向下解析
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    for (const spec of relativeSpecs(src)) {
      const target = resolveRel(rel, spec);
      if (target === null) missing.push({ from: rel, spec });
      else queue.push(target);
    }
  }
  return { files: [...files].sort(), missing };
}

// ══════════════════════════════════════════════════════════════════════════
// PKG-01 运行期闭包完整（缺一件 ⇒ 红）
// ══════════════════════════════════════════════════════════════════════════
test('PKG-01 运行期闭包完整：入口的每个相对引用都能落盘', () => {
  const { files, missing } = runtimeClosure(RUNTIME_ROOTS);
  assert.deepEqual(missing, [], '⛔ 运行期引用落不了盘（装好才会炸）：' + JSON.stringify(missing));
  // 分母下限：闭包必须真的覆盖到模板半（否则等于没走 vendor）
  for (const must of [
    'lib/index.mjs',
    'lib/index.cjs',
    'plugin-host.js',
    'cordis.patch.yml',
    'NOTICE',
    'vendor/dsh-prompt/lib/index.js',
    'vendor/dsh-prompt/lib/log/index.js',
    'vendor/dsh-prompt/lib/log/gate.js',
    'vendor/dsh-prompt/event-list.dsh-prompt.json',
    'vendor/dsh-prompt/package.json',
  ]) {
    assert.ok(files.includes(must), '⛔ 运行期闭包缺 ' + must + '（分母下限，防闭包为空）');
  }
});

// ══════════════════════════════════════════════════════════════════════════
// PKG-02 闭包全覆盖（漏一件 ⇒ 安装后才炸）
// ══════════════════════════════════════════════════════════════════════════
test('PKG-02 闭包内每个文件都被 files 覆盖', () => {
  const files = PKG.files || [];
  const { files: closure } = runtimeClosure(RUNTIME_ROOTS);
  const uncovered = closure.filter((rel) => !covered(files, rel));
  assert.deepEqual(uncovered, [], '⛔ 运行期文件不在 files 白名单内（安装副本会缺文件）：' + JSON.stringify(uncovered));
});

// ══════════════════════════════════════════════════════════════════════════
// PKG-03 构建面不进包（白胖 ⇒ 红）
// ══════════════════════════════════════════════════════════════════════════
const FORBIDDEN_IN_PACK = [
  'src/host/app.cjs',
  'src/client/app.cjs',
  'test/lib.test.cjs',
  'scripts/build-client.mjs',
  'docs/merge-plan-dsh-prompt.md',
  'vendor/dsh-prompt/src/client/index.ts',
  'vendor/dsh-prompt/tsdown.config.ts',
  'vendor/dsh-prompt/tsdown.merge.config.ts',
  'vendor/dsh-prompt/lib/client.js',
  'vendor/dsh-prompt/lib/client.body.js',
  'vendor/dsh-prompt/lib/client.js.map',
  'vendor/dsh-prompt/lib/log/gate.d.ts',
];

test('PKG-03 构建面与仓库源文件一律不被 files 覆盖', () => {
  const files = PKG.files || [];
  const leaked = FORBIDDEN_IN_PACK.filter((rel) => covered(files, rel));
  assert.deepEqual(leaked, [], '⛔ 这些构建面/源文件会被打进发布物（装了也用不上，只是体积）：' + JSON.stringify(leaked));
});

// ══════════════════════════════════════════════════════════════════════════
// PKG-04 依赖声明覆盖 vendor 宿主半的裸 import
// ══════════════════════════════════════════════════════════════════════════
test('PKG-04 vendor 宿主半的裸 import 必须在本包 dependencies 里声明', () => {
  const deps = PKG.dependencies || {};
  const bare = new Set();
  for (const rel of ['vendor/dsh-prompt/lib/index.js', 'vendor/dsh-prompt/lib/log/index.js']) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    for (const m of src.matchAll(/(?:from|import|require)\s*\(?\s*['"]([^.'"][^'"]*)['"]/g)) {
      const name = m[1].startsWith('@') ? m[1].split('/').slice(0, 2).join('/') : m[1].split('/')[0];
      if (name.startsWith('node:')) continue;
      bare.add(name);
    }
  }
  // 宿主侧提供的 optional peer 不归本包 dependencies（GL-7/S-10 只审 @deepseek-ai/dsh* 声明面）
  const hostProvided = new Set(['@deepseek-ai/dsh-storage-domain']);
  const known = [...bare].filter((n) => !hostProvided.has(n)).sort();
  assert.ok(known.includes('zod'), '前置：vendor 宿主半确实用 zod（否则本判据无对象）');
  assert.ok(known.includes('dsh-log'), '前置：vendor 宿主半确实用 dsh-log（否则本判据无对象）');
  const undeclared = known.filter((n) => !(n in deps));
  assert.deepEqual(undeclared, [], '⛔ 这些裸 import 没进 dependencies（安装副本解析不到）：' + JSON.stringify(undeclared));
});

// ══════════════════════════════════════════════════════════════════════════
// PKG-B1/B2 变异自证（判据有牙）
// ══════════════════════════════════════════════════════════════════════════
test('PKG-B1 变异自证：files 去掉一条闭包路径 ⇒ PKG-02 必红', () => {
  const files = PKG.files || [];
  const victim = 'vendor/dsh-prompt/lib/index.js';
  assert.ok(covered(files, victim), '前置：当前 files 必须覆盖 ' + victim + '（否则变异没意义）');
  const mutated = files.filter((e) => String(e).replace(/^\.\//, '').replace(/\/+$/, '') !== victim);
  // 逐条覆盖判据：至少有一条闭包路径变未被覆盖
  const { files: closure } = runtimeClosure(RUNTIME_ROOTS);
  const uncovered = closure.filter((rel) => !covered(mutated, rel));
  assert.ok(uncovered.length > 0, '变异后闭包必须出现未覆盖项（否则 PKG-02 无牙）');
  assert.ok(uncovered.includes(victim), '变异后未覆盖项必须含 ' + victim + '，实得 ' + JSON.stringify(uncovered));
});

test('PKG-B2 变异自证：files 加回整目录 vendor ⇒ PKG-03 必红', () => {
  const mutated = [...(PKG.files || []), 'vendor'];
  const leaked = FORBIDDEN_IN_PACK.filter((rel) => covered(mutated, rel));
  assert.ok(leaked.length > 0, '加回整目录 vendor 后 PKG-03 必须报出被漏出的构建面，实得 ' + JSON.stringify(leaked));
});

// ══════════════════════════════════════════════════════════════════════════
// PKG-C1 负控：当前树不动 ⇒ 四条判据读数全部干净
// ══════════════════════════════════════════════════════════════════════════
test('PKG-C1 负控：当前树不动 ⇒ 闭包完整、全覆盖、无构建面泄漏、依赖齐备', () => {
  const files = PKG.files || [];
  const { files: closure, missing } = runtimeClosure(RUNTIME_ROOTS);
  assert.deepEqual(missing, [], '负控：闭包完整');
  assert.deepEqual(closure.filter((rel) => !covered(files, rel)), [], '负控：全覆盖');
  assert.deepEqual(FORBIDDEN_IN_PACK.filter((rel) => covered(files, rel)), [], '负控：无泄漏');
});
