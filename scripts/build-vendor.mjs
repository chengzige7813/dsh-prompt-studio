// build-vendor.mjs — 模板半（vendor/dsh-prompt）的客户端产物构建编排（M2-8）
//
// 为什么需要这一步：合并包的 `lib/client.cjs` 由 `scripts/build-client.mjs` 把**两份**
// 函数体拼进同一个 `__ModuleLoader__.load` factory —— 增强半来自本仓 `src/client/**`，
// 模板半来自 `vendor/dsh-prompt/src/client/**`，而后者是 TypeScript，要用该仓自己的
// tsdown 配置打成纯函数体（`lib/client.body.js`，无 load 包装）。所以 `npm run build`
// 的顺序是：**模板半产物 → host 半 → 合并 client 半**，漏掉第一步时 build-client 会直接
// 报「缺 vendor/dsh-prompt/lib/client.body.js」并给出这条命令。
//
// 两份产物、两种用途（都要重建，否则「源码 ↔ 产物」不再对应）：
//   · `tsdown.merge.config.ts` → `lib/client.body.js`  —— 合并包里内联的那一份（无包装）
//   · `tsdown.config.ts`       → `lib/client.js`(+`.map`) —— dsh-prompt 独立发布物（回滚来源）
//
// 用法：
//   node scripts/build-vendor.mjs            # 重建两份产物
//   node scripts/build-vendor.mjs --check    # 重建后与磁盘比对；漂移 ⇒ 还原旧字节 + exit 1
//
// ⚠ 构建可复现性是该脚本的前提（2026-11-28 实测：同一工具链重建后 `git diff` 为空）。
//   一旦不成立，`--check` 会报漂移 —— 那是工具链/依赖版本变了，不是源码变了。
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const vendorDir = join(root, 'vendor', 'dsh-prompt');

const CONFIGS = [
  { config: 'tsdown.merge.config.ts', outputs: ['lib/client.body.js'] },
  { config: 'tsdown.config.ts', outputs: ['lib/client.js', 'lib/client.js.map'] },
];

/** tsdown 的入口脚本：优先本仓 devDependency（发布包不含它，只影响开发/构建）。 */
function tsdownRunner() {
  let pkgJson;
  try {
    pkgJson = require.resolve('tsdown/package.json');
  } catch {
    throw new Error(
      '[build-vendor] 本仓未安装 tsdown（模板半的 TS 构建工具）—— 先跑 `npm install`'
      + '（devDependencies 里声明了 tsdown；发布物不需要它，只有构建需要）。',
    );
  }
  const runner = join(dirname(pkgJson), 'dist', 'run.mjs');
  if (!existsSync(runner)) throw new Error('[build-vendor] tsdown 入口缺位：' + runner);
  return runner;
}

const check = process.argv.slice(2).includes('--check');
const runner = tsdownRunner();

for (const { config, outputs } of CONFIGS) {
  const before = new Map();
  for (const rel of outputs) {
    const p = join(vendorDir, rel);
    before.set(rel, existsSync(p) ? readFileSync(p) : null);
  }

  execFileSync(process.execPath, [runner, '--config', config], { cwd: vendorDir, stdio: 'inherit' });

  if (!check) continue;
  for (const rel of outputs) {
    const p = join(vendorDir, rel);
    const oldBytes = before.get(rel);
    const newBytes = existsSync(p) ? readFileSync(p) : null;
    const same = oldBytes !== null && newBytes !== null && oldBytes.equals(newBytes);
    if (!same) {
      // 还原：--check 不得改变工作树（漂移报告由调用方决定怎么处理）
      if (oldBytes === null) throw new Error('[build-vendor] 产物缺位且 --check 无法还原：' + rel);
      writeFileSync(p, oldBytes);
      throw new Error(
        '[build-vendor] 漂移：' + rel + ' 重建结果与磁盘不一致 —— '
        + '改过 vendor/dsh-prompt/src/** 却没重建（跑 `node scripts/build-vendor.mjs`），'
        + '或 tsdown/dsh-log 版本变了导致产物不再可复现。已把旧字节写回。',
      );
    }
  }
}

console.log('vendor/dsh-prompt 产物 OK（源码 ↔ 产物一致'+ (check ? '，已核对 ' + CONFIGS.reduce((n, c) => n + c.outputs.length, 0) + ' 件' : '') + '）');
