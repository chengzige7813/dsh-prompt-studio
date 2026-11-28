import type { UserConfig } from 'tsdown'

/**
 * 合并包专用：只产出**函数体**（无 `window.__ModuleLoader__.load` 包装）。
 *
 * 为什么另起一份配置而不是改 tsdown.config.ts：那份产物 `lib/client.js` 是 dsh-prompt
 * 独立发布物，仍要能被单独加载（回滚来源）。合并包由本仓 scripts/build-client.mjs
 * 把这份函数体与增强半的函数体拼进**同一个** factory。
 *
 * ⚠ 与 tsdown.config.ts 的 CLIENT_EXTERNALS 必须保持一致：外置项就是宿主提供的 require 面。
 */
const CLIENT_EXTERNALS = [
  'react', 'react/jsx-runtime', 'react-dom', 'react-dom/client',
  'cordis',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-runtime/client',
]

const clientBody: UserConfig = {
  entry: { 'client.body': 'src/client/index.ts' },
  outDir: 'lib',
  format: 'cjs',
  platform: 'browser',
  dts: false,
  sourcemap: false,
  clean: false,
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
  },
  deps: {
    neverBundle: [...CLIENT_EXTERNALS],
    alwaysBundle: (id: string) => !CLIENT_EXTERNALS.includes(id),
  },
  outputOptions: {
    entryFileNames: 'client.body.js',
    banner: '',
    footer: '',
    intro: '',
    codeSplitting: false,
  },
}

export default [clientBody] satisfies UserConfig[]
