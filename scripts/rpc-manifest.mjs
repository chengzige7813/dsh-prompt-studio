#!/usr/bin/env node
// scripts/rpc-manifest.mjs —— RPC 契约**事实源派生器**（P2 · 2026-09-19 · 关 RC-A「无单一事实源」）
//
// 背景：RPC 面曾有三处并存——线上注册面（34）/ 死层 src/host/protocol.js 声明（21，已于 P1b 删除）/
// 参数校验面 lib/rpc-schema.cjs（17）。死层删掉后，「哪些方法是线上真值」此前仍靠人工清点。
// 本脚本把事实源改为**由注册面派生**（静态扫描插件双半部的 harness.handle），并 `--check` 锁死四不变量：
//   ① 两处注册面非空且**交集为 0**（双半部各管一段，重叠即接线错误）
//   ② 派生出的每一条都必须出现在**声明面** `scripts/lib/rpc-methods.json` 的 `methods` 里
//      (双向:声明有、线上不存在 ⇒ 幽灵条目;文件缺位或解析失败 ⇒ fail-closed 判红)
//   ③ 参数校验空缺集必须与 DECLARED_NO_SCHEMA **完全相等**（新增线上方法却不申报 → FAIL；申报过期 → FAIL）
//   ④ 不得存在「schema 有、线上无」的孤儿条目
//
// ⚠ 声明面载体的来历:原载体是 `docs/compatibility-matrix.md` §2 的表格(开发者向的版本/RPC 矩阵)。
//   v1 起该档不再随仓发布 ⇒ 载体改为同一目录下的 JSON,**判据强度不变**(仍是双向 + fail-closed),
//   只是不再依赖文档排版(「表格被删行不报警」那类不对称问题随之消失)。
//
// 用法：node scripts/rpc-manifest.mjs [--check] [--json]
//   不带 --check 打印清单；--json 输出机器可读；--check 退出码 0/1。
//
// ⚠ 为什么不补那 17 条校验：补校验会把既有「静默容忍」的调用变成 400，属**已发布对外行为变更**，
//   须单列并标 BREAKING 由用户拍板（圆桌决策 A 的边界）。故本轮只做**显式声明**，不做运行时收紧。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { emitRingState, installCrashGuard, installStdoutHygiene } from './lib/ring-state.mjs';
import * as libManifest from './lib/lib-manifest.mjs';

installCrashGuard('rpc');
installStdoutHygiene();   // 本环 --json 的 stdout 是机读数据面 ⇒ 契约行不得污染它
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const args = process.argv.slice(2);
const contract = require('../lib/contracts.cjs');

/**
 * 注册面派生：插件双半部的 harness.handle 并集。
 *
 * ⚠ P2-3（2026-10-13 拆分批）：`lib/index.cjs` 已拆为「薄装配入口 + 按域 lib/*.cjs」，
 *   **原生注册面随实现分布在多个文件**（config/* → lib/rpc-config.cjs；voice/* → lib/rpc-voice.cjs）。
 *   若此处仍只扫 `lib/index.cjs`，`native` 会**静默变 0**（随后有人改数字锁 = 改浅）。
 *   ⇒ 派生面改为**枚举 lib/ 下全部非生成 .cjs**（排除构建产物 client.cjs —— 那是 client 半部，
 *   不注册 host RPC；含 `harness.handle('x'` 即计入）。`native` 的**语义与数字（4）不变**。
 */
function deriveLiveMethods() {
  const grab = (f) => [...read(f).matchAll(/harness\.handle\(\s*(?:'([^']+)'|RPC_METHODS\.([A-Z0-9_]+))/g)]
    .map((m) => {
      if (m[1]) return m[1];
      const resolved = contract.RPC_METHODS[m[2]];
      if (!resolved) throw new Error('[rpc-manifest] 未解析的 RPC_METHODS 键: ' + m[2]);
      return resolved;
    });
  // ⚠ P2 窄复核处置批（2026-10-13 · F-1）：排除集/枚举收敛到单一事实源 `scripts/lib/lib-manifest.mjs`
  //   （此前本文件自持一份 `generated` 字面量 ⇒ 与 dead-code-gate / arch-claims 三处可各自漂移）。
  const native = libManifest.libHandwrittenTargets().flatMap((f) => grab(f));
  const bundled = grab('plugin-host.js');
  const live = [...new Set([...native, ...bundled])].sort();
  const intersection = native.filter((x) => bundled.includes(x));
  // ⚠ P2 复核处置批（2026-10-13 · F7）：`derivedFrom` 一度是**硬编码字面量**
  //   `['lib/index.cjs','plugin-host.js']`，与拆分后的真实派生面（枚举整个 lib/）不符。
  //   现由**派生代码同源产出**，不留字面量 ⇒ 扫描面再变时读数自动跟随。
  const nativeFiles = libManifest.libHandwrittenTargets();
  const derivedFrom = [...nativeFiles, 'plugin-host.js'];
  return { native, bundled, live, intersection, derivedFrom };
}

/** schema 面：直接从契约注册表派生（校验实现与门禁读取同一份数据）。 */
function schemaKeys(contract) {
  return [...contract.RPC_SCHEMA_METHOD_LIST].sort();
}

/**
 * 显式声明的「无参数校验」清单（P2 处置声明）。
 * 分两桶，理由必须写清——**禁止按类别笼统豁免**，新增项必须具名申报。
 */
// 历史声明留作口径对照；当前判定只读 lib/contracts.cjs（下方 `declared`）。
const LEGACY_DECLARED_NO_SCHEMA = {
  // A 桶：无参 / 只读 / 无副作用入参——校验无可校验之物
  'models/list': 'A 无参只读：列举 provider 与模型',
  'models/current': 'A 无参只读：读当前选择的模型',
  'models/autochain': 'A 入参仅 noCache 布尔，宽松语义即契约',
  'models/stats': 'A 入参仅 provider/model/inputChars 展示用，非法值退化为空统计（无副作用）',
  'logs/last': 'A 无参只读：返回日志环',
  'template/default': 'A 无参只读：返回内置模板目录',
  'enhance/progress': 'A 只读：查询优化进度（不存在的 seq 返回空）',
  cancel: 'A 只读：取消信号（无匹配时静默成功）',
  // B 桶：有入参但**保持宽松**——补校验会改变已发布对外行为，须单列 BREAKING 后由用户拍板
  'models/resolve': 'B 有参（provider/model）保持宽松：非法值由下游 resolveModelInfo 兜底，收紧急属 BREAKING',
};
void LEGACY_DECLARED_NO_SCHEMA;

/**
 * 声明面「当前 RPC 清单」读取(T3 2026-10-13 的双向判据;载体 v1 起为 JSON)。
 *
 * 背景:旧判据只判 `missingInDoc`(线上有、声明无 = 漏写),**不判反向**(声明有、线上无 = 幽灵)
 *   ⇒ RPC 退役后声明条目静默留存,而门禁五环全绿(CHG-029 一类:不得描述不存在的能力)。
 *
 * ⚠ 载体变更(v1 重置):原载体 `docs/compatibility-matrix.md` §2 表格是开发者向版本矩阵,
 *   v1 起不再随仓发布 ⇒ 改由 `scripts/lib/rpc-methods.json` 承担**同一层牙齿**:
 *   · 仍是**双向**(声明 ↔ 注册面两边互为分母);
 *   · 仍**fail-closed**:文件缺位 / 读不出 `methods` / 元素非法形态 ⇒ 记 `ok:false` 并判红,
 *     不静默回退到"解析不到就算过";
 *   · 只收 RPC 名形态(小写 + 可选 `/` 分段),防止把说明文字写进数组就被误判为方法。
 */
function deriveDeclaredMethods() {
  const FILE = 'scripts/lib/rpc-methods.json';
  if (!fs.existsSync(path.join(ROOT, FILE))) return { ok: false, methods: [], file: FILE };
  let parsed;
  try { parsed = JSON.parse(read(FILE)); } catch { return { ok: false, methods: [], file: FILE }; }
  const list = Array.isArray(parsed && parsed.methods) ? parsed.methods : null;
  if (!list || list.length === 0) return { ok: false, methods: [], file: FILE };
  const out = new Set();
  for (const name of list) {
    if (typeof name !== 'string') return { ok: false, methods: [], file: FILE };
    if (!/^[a-z][a-z0-9-]*(\/[a-z][a-z0-9-]*)*$/.test(name)) return { ok: false, methods: [], file: FILE };
    out.add(name);
  }
  return { ok: true, methods: [...out].sort(), file: FILE };
}

const { native, bundled, live, intersection, derivedFrom } = deriveLiveMethods();
const schemas = schemaKeys(contract);
const declaredFace = deriveDeclaredMethods();
/**
 * 声明面判定(P2 复核处置批 2026-10-13 · 处置 F6:两方向**口径对称**;载体 v1 起改 JSON)。
 *
 * 病历(历史):旧实现的 `missingInDoc` 用**全文** `doc.includes(...)`,而 `ghostInDoc` 用**表格小节**
 *   ⇒ 不对称 —— 把「当前清单」表格里的一行删掉**不报警**,因为无 schema 的方法在别处另有一份具名条目,
 *   全文匹配仍被满足 ⇒ 当前清单可被删空而不触发任何判据。
 * ⇒ 现为**单一口径**:声明面只有一处载体(`scripts/lib/rpc-methods.json` 的 `methods` 数组),
 *   正向(`missingInTable`)与反向(`ghostInDoc`)读**同一份数据**,天然对称,不再存在两处可互相遮蔽的面。
 *
 * ⚠ 本判据**不覆盖什么**(如实声明):
 *   · 不判说明文字是否准确(JSON 里没有说明字段);
 *   · 不判 schema 面与注册面的对应(那是 gap / orphanSchema 两条);
 *   · 不判 client 侧的调用点(由 `pkg-identity` 环的 RPC 方法名面覆盖)。
 */
// 正向判据:线上每条方法名都必须出现在声明面内
const missingInTable = live.filter((m) => !declaredFace.methods.includes(m));
// 反向判据:声明面列出的方法名,必须在线上
const ghostInDoc = declaredFace.methods.filter((m) => !live.includes(m));
const gap = live.filter((m) => !schemas.includes(m));
const declared = Object.keys(contract.RPC_DECLARED_NO_SCHEMA).sort();
const orphanSchema = schemas.filter((m) => !live.includes(m));

const fails = [];
if (native.length === 0 || bundled.length === 0) fails.push('注册面解析为空(lib/index.cjs 或 plugin-host.js 未匹配到 harness.handle)');
if (intersection.length) fails.push('双半部注册面交集非空(接线错误): ' + intersection.join(', '));
if (!declaredFace.ok) fails.push('声明面 ' + declaredFace.file + ' 缺位或无法解析(须为 { "methods": [...] } 且元素为合法 RPC 名)——fail-closed,不按降级放过');
if (missingInTable.length) fails.push('线上方法未出现在声明面 ' + declaredFace.file + '(漏写): ' + missingInTable.join(', '));
if (ghostInDoc.length) fails.push('声明面含线上不存在的方法(幽灵条目): ' + ghostInDoc.join(', '));
const undeclared = gap.filter((m) => !declared.includes(m));
const stale = declared.filter((m) => !gap.includes(m));
if (undeclared.length) fails.push('线上无 schema 且未申报(禁止静默增长): ' + undeclared.join(', '));
if (stale.length) fails.push('申报已过期(声明了但线上已不缺): ' + stale.join(', '));
if (orphanSchema.length) fails.push('schema 有、线上无的孤儿条目: ' + orphanSchema.join(', '));

const manifest = {
  derivedFrom,   // ⚠ P2 复核处置批(F7):由 deriveLiveMethods() 同源产出,非字面量
  counts: { native: native.length, bundled: bundled.length, live: live.length, schema: schemas.length, gap: gap.length },
  live, schemaCovered: live.filter((m) => schemas.includes(m)), noSchema: gap,
  docCurrent: declaredFace.methods, ghostInDoc, missingInTable,
};

if (args.includes('--json')) console.log(JSON.stringify(manifest, null, 2));
else {
  console.log('RPC 事实源(由注册面派生)');
  console.log('  注册面: lib/index.cjs ' + native.length + ' + plugin-host.js ' + bundled.length + ' = 去重 ' + live.length + '(交集 ' + intersection.length + ')');
  console.log('  schema 覆盖: ' + manifest.schemaCovered.length + '/' + live.length + ';显式申报无校验: ' + gap.length);
  console.log('  声明面 ' + declaredFace.file + ' 覆盖: ' + (live.length - missingInTable.length) + '/' + live.length);
  console.log('  双向判据: 漏写 ' + missingInTable.length + ' 条 · 幽灵(声明面有、线上无)' + ghostInDoc.length + ' 条 / 声明面当前清单 ' + declaredFace.methods.length + ' 条');
}

if (args.includes('--check')) {
  if (fails.length) {
    console.error('\n✗ RPC 事实源一致性未通过:');
    for (const f of fails) console.error('  · ' + f);
    // 状态行在 exit 之前打:退出码与状态**同源**(fails 为同一份裁决),且不得因 exit 丢读数。
    emitRingState('rpc', 'FAIL', fails.length + ' 条不变量失败:' + fails.map((f) => f.split(':')[0].split(':')[0]).join(' / '));
    process.exit(1);
  }
  console.log('\n✓ RPC 事实源一致:' + live.length + ' 条线上方法 / ' + schemas.length + ' 条有校验 / ' + gap.length + ' 条已具名申报不校验 / 0 孤儿 / 声明面 100% 覆盖(含双向:' + declaredFace.methods.length + ' 条声明清单全部在线)');
  emitRingState('rpc', 'PASS',
    live.length + ' 条线上方法一致 / schema ' + schemas.length + ' / 具名申报 ' + gap.length + ' / 0 孤儿 / 声明面 100% 覆盖(双向 ' + declaredFace.methods.length + ' 条)');
} else {
  // 本环只在 --check 下做判定:无该旗时退出码不反映判定,**不得记 PASS**(如实报 SKIP)。
  emitRingState('rpc', 'SKIP', '未带 --check(清单/--json 为报表形态,未判一致性)');
}
