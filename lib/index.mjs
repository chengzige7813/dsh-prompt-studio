/**
 * dsh-prompt-studio — 合并后的宿主入口（M2 · ESM 外壳）。
 *
 * 为什么是「ESM 外壳 + createRequire」：两半的宿主载体不同 —— 增强半是 CJS
 * （`lib/index.cjs` 经 `plugin-host.js` 求值），模板半是 ESM（`vendor/dsh-prompt/lib/index.js`）。
 * DSH 的 bundle patch 一个插件只有一个 loader 条目，因此由本文件把两者装进同一个插件对象。
 *
 * 为什么模板半是**惰性**加载的（而不是顶部静态 import）：
 *   · 它 import `@deepseek-ai/dsh-storage-domain`（optional peer）与 `zod`；静态 import
 *     会让缺该 peer 的 profile 连带增强半一起加载失败 —— 用户会同时失去两个按钮。
 *   · 它依赖 `ctx.storageDomain` 服务。没有该服务的 profile（只装 web app）里，
 *     静态 import 能过，但 `apply()` 一上来就会炸。
 *   ⇒ 只把 `webServer` 写进本插件 inject；模板半在 `storageDomain` 就绪后再挂。
 *     这是「增强可用、模板不可用」的降级面，与 M1 之前的行为一致（M1 没有模板半）。
 *
 * 数据：模板半仍用域 `dsh_prompt`（`~/.dsh/storages/dsh_prompt.json`），不改 layout；
 * 增强配置仍走 `$DSH_HOME/dsh-prompt-studio.config.json`。两者都不迁移。
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const enhancerHalf = require('./index.cjs')

export const name = 'dsh-prompt-studio'

/** 只等 webServer（增强半的 RPC 路由要用）；storageDomain 由模板半自己等。 */
export const inject = ['webServer']

let promptHalfPromise = null

/** 模板半按需加载，同进程只 import 一次；失败只降级、不拖垮增强半。 */
function loadPromptHalf() {
  if (promptHalfPromise === null) {
    promptHalfPromise = import('../vendor/dsh-prompt/lib/index.js').catch((error) => {
      const why = error && error.message ? error.message : String(error)
      console.warn('[dsh-prompt-studio] 模板半未加载：' + why)
      return null
    })
  }
  return promptHalfPromise
}

export function apply(ctx) {
  ctx.plugin(enhancerHalf)
  mountPromptHalf(ctx)
}

function mountPromptHalf(ctx) {
  if (typeof ctx.inject !== 'function') {
    // 老宿主没有 ctx.inject：有 storageDomain 就挂，没有就静默跳过（降级面）。
    if (ctx.storageDomain) void mount(ctx)
    return
  }
  ctx.inject(['storageDomain'], (hostCtx) => {
    void mount(hostCtx)
  })
}

async function mount(ctx) {
  const half = await loadPromptHalf()
  if (half === null) return
  try {
    half.apply(ctx)
  } catch (error) {
    const why = error && error.message ? error.message : String(error)
    console.warn('[dsh-prompt-studio] 模板半挂载失败：' + why)
  }
}
