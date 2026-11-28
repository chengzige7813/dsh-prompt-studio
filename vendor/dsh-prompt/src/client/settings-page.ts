/**
 * 设置页组件（#171 N6：可 import 者 —— entry-button、index）。
 * 跑浏览器 bundle 线；禁被 src/update/host 进口（DO-NOT-IMPORT），禁跨运行时进口。
 */
/**
 * dsh-prompt — 设置页（模板管理 + 日志两入口）
 *
 * 版式规则（#51 落地、#52 按"一致性优先"重修）：这一页寄居在 DSH 的设置对话框里，
 * 只继承宿主的设计语言（--dsw-* 变量），不发明第二套视觉。页面由两个原语搭出来，
 * 避免"每块各写各的 div"导致多条左边缘与散装间距：
 *   SettingRow   一行：标签 + 右侧控件，说明文字缩进到标签列
 *   SettingGroup 一组：有边框的卡片 + 组标题，组内间距统一（4/8/12/16/24 这个比例）
 * 不可逆操作（清空日志）不与常规操作平权：单独一行、默认低调、hover 才显示危险色，并两步确认。
 */
import { getReact, TemplateBrowser, TriggerModeButton, PresetEyeIcon, TriggerPointerIcon } from './template-browser'

import { tr, STR } from './strings'
import { resolveLocale, subscribeLocale } from './locale'
import { loadHidePreset, saveHidePreset, loadHoverTrigger, subscribeStore } from './template-library'

/** 取日志能力（装在槽里的那个实例）；能力缺席时返回 null，界面据此走「不可用」分支，不静默。 */
function logCap(): any {
  try {
    const log = (globalThis as any).__dshPromptLog
    return log && typeof log.log === 'function' ? log : null
  } catch (e) {
    return null
  }
}

const TOK = {
  labelPrimary: 'var(--dsw-alias-label-primary)',
  labelSecondary: 'var(--dsw-alias-label-secondary)',
  labelTertiary: 'var(--dsw-alias-label-tertiary)',
  bgLayer: 'var(--dsw-alias-bg-layer-3)',
  bgHover: 'var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06))',
  border: 'var(--dsw-alias-border-l1)',
  accent: 'var(--dsw-specific-accent,#f0a45c)',
  danger: 'var(--dsw-specific-danger,#e06c75)',
  font: 'var(--dsw-font-family)',
}

/** 一行：标签在左、控件在右，说明占满行宽正常流排（此前 maxWidth:520 在宽弹窗里半屏换行）。
 *  #179：可选 `icon` —— 行首图标（与本插件底栏按钮同一份 SVG），标签仍是纯文本节点，便于 i18n 门禁扫文案。
 *  #190：与 Btn / Check 同口径透传 data-* / aria-*（`data-dsh-prompt-setting` 等契约钩子要落到 DOM 上，
 *  不透传会被 React 丢掉；只放行这两类，不扩散其它属性）。 */
function SettingRow(props: any): any {
  const react = getReact()
  if (!react) return null
  const h = react.createElement
  const extra: any = {}
  try {
    for (const k of Object.keys(props || {})) {
      if (k.indexOf('data-') === 0 || k.indexOf('aria-') === 0) extra[k] = (props as any)[k]
    }
  } catch (e) { /* ignore */ }
  const kids: any[] = [
    h('div', { key: 'head', style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } }, [
      h('span', { key: 'label', style: { display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0, fontFamily: TOK.font, fontSize: '0.93em', color: TOK.labelPrimary } }, [
        props.icon ? h('span', { key: 'icon', style: { display: 'inline-flex', alignItems: 'center', flex: 'none' } }, props.icon) : null,
        h('span', { key: 'text' }, props.label),
      ]),
      props.control ? h('span', { key: 'control', style: { display: 'inline-flex', alignItems: 'center' } }, props.control) : null,
    ]),
  ]
  if (props.description) {
    kids.push(h('div', { key: 'desc', style: { fontFamily: TOK.font, fontSize: '0.86em', lineHeight: 1.65, color: TOK.labelTertiary } }, props.description))
  }
  return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 0' }, ...extra }, kids)
}

/**
 * 组卡片外壳：边框 + 圆角 + 组外边距。**一处定义**，SettingGroup 与「模板列表」那张卡共用
 * （#77 收尾：模板区此前是一条裸行，夹在两张有壳的卡片之间显得格格不入 —— 现在它也是卡片）。
 * `pad` 可覆盖内边距：内嵌自带 padding 的组件时用更小的值把内容左轨配平到 14px。
 */
const cardStyle = (pad: string): any => ({
  border: '1px solid ' + TOK.border, borderRadius: 12, padding: pad, margin: '14px 0 4px',
  display: 'flex', flexDirection: 'column', fontFamily: TOK.font,
})

/** 一组：卡片 + 组标题，组内元素由调用方给，间距由这里统一。 */
function SettingGroup(props: any): any {
  const react = getReact()
  if (!react) return null
  const h = react.createElement
  return h('section', {
    style: cardStyle(props.pad || '2px 14px 12px'),
  }, [
    props.title ? h('div', {
      key: 'title',
      style: { fontSize: '0.86em', fontWeight: 600, color: TOK.labelSecondary, padding: '12px 0 0', letterSpacing: 0.2 },
    }, props.title) : null,
    ...(props.children || []),
  ])
}

/** 按钮：三种权重（常规 / 次级 / 危险）。内联样式没有 hover，用一个极小的悬停态实现。 */
function Btn(props: any): any {
  const react = getReact()
  if (!react) return null
  const h = react.createElement
  const tone = props.tone || 'normal'
  const hoverState = react.useState(false)
  const hover = hoverState[0]
  const base: any = {
    fontFamily: TOK.font, fontSize: '0.89em', padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
    transition: 'background-color .12s ease, color .12s ease, border-color .12s ease',
  }
  const style = tone === 'ghost'
    ? { ...base, border: '1px solid transparent', background: hover ? TOK.bgLayer : 'transparent', color: hover ? TOK.labelPrimary : TOK.labelSecondary }
    : tone === 'danger'
      ? { ...base, border: '1px solid ' + (hover ? TOK.danger : TOK.border), background: 'transparent', color: hover ? TOK.danger : TOK.labelSecondary }
      : { ...base, border: '1px solid ' + TOK.border, background: hover ? TOK.bgHover : TOK.bgLayer, color: TOK.labelPrimary }
  // #110 收尾：透传 title/disabled/data-*/aria-*（设为默认按钮要挂钩子与说明；既有用法定制不改）。
  const extra: any = {}
  try {
    if (props.title !== undefined) extra.title = props.title
    if (props.disabled !== undefined) extra.disabled = props.disabled
    for (const k of Object.keys(props || {})) {
      if (k.indexOf('data-') === 0 || k.indexOf('aria-') === 0) extra[k] = (props as any)[k]
    }
  } catch (e) { /* ignore */ }
  return h('button', {
    type: 'button',
    style: props.disabled ? { ...style, cursor: 'not-allowed', opacity: 0.6 } : style,
    onMouseEnter: () => hoverState[1](true),
    onMouseLeave: () => hoverState[1](false),
    onClick: props.onClick,
    ...extra,
  }, props.children)
}

/** 复选框：宿主风格的圆角小方框（accent-color 跟随主题），不再是自己画一个控件。
 * 尺寸走 em 吃设置页根 scale（远程开大档一起变大）；flex:none 保命中区不小于框体。
 * 原生 input 不继承 font-size（UA 样式自带字号），em 会锚死在默认字号上跟档无感，
 * 故显式 fontSize:inherit 把父级（已随档缩放的根）字号接进来；关=根回基准，原样。
 * #182：与 Btn 一样透传 data-* / aria-*——BAR_UI_CSS 按 data-dsh-prompt-*-toggle 钩子补原生控件没有的
 * 悬浮/焦点反馈；不透传会被 React 丢掉，钩子永远落不到 DOM 上。 */
function Check(props: any): any {
  const react = getReact()
  if (!react) return null
  // #182：透传钩子（与同文件 Btn 的 #110 透传同一口径：只放行 data-* / aria-*，不扩散其它属性）。
  const extra: any = {}
  try {
    for (const k of Object.keys(props || {})) {
      if (k.indexOf('data-') === 0 || k.indexOf('aria-') === 0) extra[k] = (props as any)[k]
    }
  } catch (e) { /* ignore */ }
  return react.createElement('input', {
    type: 'checkbox',
    checked: props.checked,
    disabled: props.disabled,
    style: { width: '1.15em', height: '1.15em', flex: 'none', fontSize: 'inherit', accentColor: TOK.accent, cursor: props.disabled ? 'not-allowed' : 'pointer', margin: 0 },
    onChange: props.onChange,
    ...extra,
  })
}

/** 下载文本为文件。返回是否成功（失败时调用方改走复制路径）。 */
function downloadText(text: string, fileName: string): boolean {
  try {
    if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') return false
    if (typeof URL.createObjectURL !== 'function') return false
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => { try { URL.revokeObjectURL(url) } catch (e) { /* ignore */ } }, 1000)
    return true
  } catch (e) {
    return false
  }
}

/** 复制到剪贴板（异步 API 不可用时退回临时 textarea）。返回是否成功。 */
async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch (e) { /* 落到下面的兜底 */ }
  try {
    if (typeof document === 'undefined') return false
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const done = typeof document.execCommand === 'function' ? document.execCommand('copy') : false
    ta.remove()
    return !!done
  } catch (e) {
    return false
  }
}

export function SettingsPage(props: any): any {
  const react = getReact()
  if (!react) return null
  const h = react.createElement
  const log = logCap()
  const logOnState = react.useState(log ? !!log.getSwitch().enabled : false)
  const logOn = logOnState[0]
  const noteState = react.useState('')
  const note = noteState[0]
  const confirmState = react.useState(false)
  const confirming = confirmState[0]
  const langState = react.useState(resolveLocale())
  const lang = langState[0]
  const t = (k: keyof typeof STR) => tr(lang, STR[k])
  // #165 屏蔽预制开关（与底栏按钮同一全局位；面板侧翻转后经订阅刷回本面）。
  const hideState = react.useState(loadHidePreset())
  const hideOn = hideState[0]
  // #179 触发方式（与底栏「点击触发/悬浮触发」同一全局位；两处经订阅双向同步）。
  const triggerState = react.useState(loadHoverTrigger())
  const hoverTriggerOn = triggerState[0]

  const reasonText = (code?: string): string => {
    const key = code === 'host-unavailable' || code === 'host-unreachable' ? 'logReasonHost'
      : code === 'host-rejected' ? 'logReasonRejected'
        : code === 'switch-timeout' ? 'logReasonTimeout'
          : code === 'stale' ? 'logReasonStale'
            : 'logReasonOther'
    return t(key as keyof typeof STR)
  }

  // 语言跟随：共享单例订阅器（#137；观察者与去重都在 locale.ts 一处，本面只重渲染）
  react.useEffect(() => subscribeLocale((l) => { langState[1](l) }), [])
  // #165/#179：屏蔽位与触发方式经 store 订阅刷新（含面板底栏/大列表翻转后的回写）。
  react.useEffect(() => subscribeStore(() => {
    try { hideState[1](loadHidePreset()) } catch (e) { /* ignore */ }
    try { triggerState[1](loadHoverTrigger()) } catch (e) { /* ignore */ }
  }), [])
  // 开关状态变化（启动对账、写入成功、跨标签页广播）时刷新界面。
  react.useEffect(() => {
    const cap = logCap()
    if (!cap || typeof cap.subscribe !== 'function') return undefined
    return cap.subscribe(() => {
      try { logOnState[1](!!cap.getSwitch().enabled) } catch (e) { /* ignore */ }
    })
  }, [])

  const onToggleLog = async (next: boolean): Promise<void> => {
    const cap = logCap()
    if (!cap) { noteState[1](t('logUnavailable')); return }
    const res = await cap.setSwitch(next)
    logEvent('settings.log.switch', { on: !!res.enabled, ok: !!res.ok, reason: res.error ?? '' })
    if (!res.ok) {
      // 写失败保持旧值（不回退为开启）：界面显示的仍是宿主那份值。
      noteState[1](t('logSwitchFail') + reasonText(res.error))
      try { logOnState[1](!!cap.getSwitch().enabled) } catch (e) { /* ignore */ }
      return
    }
    logOnState[1](!!res.enabled)
    noteState[1](res.enabled ? t('logSwitchOn') : t('logSwitchOff'))
  }

  const onExport = async (): Promise<void> => {
    const cap = logCap()
    if (!cap) { noteState[1](t('logUnavailable')); return }
    noteState[1](t('logWorking'))
    const res = await cap.exportLog()
    if (!res.ok) { noteState[1](t('logExportFail') + reasonText(res.reason)); return }
    const text: string = res.text ?? ''
    if (!text) { noteState[1](t('logExportEmpty')); return }
    const name: string = res.fileName || 'dsh-prompt.log'
    const saved = downloadText(text, name)
    const where = res.path || res.dir || ''
    noteState[1](
      (saved ? t('logExportSaved') : t('logExportDownloadBlocked')) +
        ' ' + name + t('bytesParen').replace('{v}', (res.bytes ?? text.length) + ' ' + t('logBytes')) + (where ? ' · ' + where : ''),
    )
  }

  const onCopyPath = async (): Promise<void> => {
    const cap = logCap()
    if (!cap) { noteState[1](t('logUnavailable')); return }
    noteState[1](t('logWorking'))
    // 路径只能问宿主：只有宿主知道 $DSH_HOME / ~ / 降级后的临时目录。
    // 回参里的 path 是宿主用 node:path 拼出来的绝对路径——Windows 反斜杠、macOS 与 Linux 正斜杠，
    // 各平台拿到的就是本机原生写法（本仓不在浏览器里拼路径，也不假定分隔符）。
    const res = await cap.exportLog()
    if (!res.ok) { noteState[1](t('logExportFail') + reasonText(res.reason)); return }
    let target = String(res.path || '').trim()
    if (!target && res.dir) {
      const sep = String(res.dir).indexOf('\\') >= 0 ? '\\' : '/'
      target = String(res.dir).replace(/[\\/]+$/, '') + sep + String(res.fileName || '')
    }
    if (!target) { noteState[1](t('logPathFail')); return }
    const ok = await copyText(target)
    noteState[1](ok ? t('logPathCopied') + ' ' + target : t('logPathFail'))
  }

  const onClear = async (): Promise<void> => {
    const cap = logCap()
    if (!cap) { noteState[1](t('logUnavailable')); return }
    if (!confirming) { confirmState[1](true); noteState[1](t('logClearAsk')); return }
    confirmState[1](false)
    const res = await cap.clearLog()
    noteState[1](
      res.ok
        // 0.3.x 起今天正在写的那一份由引擎保护：一份都没删掉时别说「删了 0 个文件」。
        ? (res.removed > 0 ? t('logClearOk') + ' ' + res.removed + ' ' + t('logFiles') : t('logClearNone'))
        : t('logClearFail'),
    )
  }

  const dropped = (() => {
    try {
      const st = log && typeof log.status === 'function' ? log.status() : null
      return st ? st.dropped : 0
    } catch (e) {
      return 0
    }
  })()

  const noteStyle: any = { fontFamily: TOK.font, fontSize: '0.86em', lineHeight: 1.65, color: TOK.labelTertiary, paddingTop: 8 }

  const hairline = (key: string): any =>
    h('div', { key, style: { borderTop: '1px solid ' + TOK.border } })

  const logGroup = h(SettingGroup, { key: 'log', title: t('logGroup') }, [
    h(SettingRow, {
      key: 'log-switch',
      label: t('logToggle'),
      description: t('logToggleHint'),
      control: h(Check, { checked: logOn, disabled: !log, onChange: (e: any) => { onToggleLog(!!e.target.checked).catch(() => undefined) } }),
    }),
    h('div', {
      key: 'log-where',
      style: {
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: '0.82em',
        color: TOK.labelTertiary, padding: '0 0 10px', wordBreak: 'break-all', userSelect: 'text',
      },
    }, t('logWhere')),
    h('div', { key: 'log-actions', style: { display: 'flex', gap: 8, paddingBottom: 2 } }, [
      h(Btn, { key: 'export', onClick: () => { onExport().catch(() => undefined) } }, t('logExport')),
      h(Btn, { key: 'copy', tone: 'ghost', onClick: () => { onCopyPath().catch(() => undefined) } }, t('logCopyPath')),
    ]),
    h('div', {
      key: 'log-danger',
      style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, paddingTop: 10, borderTop: '1px solid ' + TOK.border },
    }, [
      h(Btn, { key: 'clear', tone: 'danger', onClick: () => { onClear().catch(() => undefined) } }, confirming ? t('logClearConfirm') : t('logClear')),
      dropped > 0
        ? h('span', { key: 'dropped', style: { fontFamily: TOK.font, fontSize: '0.82em', color: TOK.labelTertiary } }, t('logDropped') + ' ' + dropped)
        : null,
    ]),
  ])
  if (note) logGroup.props.children.push(h('div', { key: 'log-note', style: noteStyle }, note))

  // 单滑块跟随（用户拍板，封顶时代“设置页自身不跟”已废）：开吃全额，与 compact 小列表
  // uiFontScale 同构；子项全 em 化，故根在关时也锚到宿主基准 var（=14px，em 按 px/14 换算后与旧 px 视觉一致）。
  // #116：缩放根走收敛点（开吃全额、关回基准；与折叠小列表根同构，防漂移）。子项全 em 化，关时锚到宿主基准 var。
  const settingsRootStyle: any = {
    padding: 4, display: 'flex', flexDirection: 'column',
    fontSize: 'var(--dsh-content-font-size, 14px)',
  }
  // 页头身份行（插件标志 + 页面名 + 联系/Star/Issue 三件套）与底部「作者其他插件」引流区已随仓库资产一并裁掉
  // （裁剪批次 3b）：本页不再有任何对外入口，只留功能块。宿主设置面板标题已给出页面名，不再自画第二处。
  return h('div', { style: settingsRootStyle, 'data-dsh-prompt-settings-root': '1' }, [
    // 模板管理栏置顶（主体功能优先）：预制·自定义模板区为第 1 块，其余段顺序不变相对后移。
    // #77：模板区是一张**与下面几张卡同款的卡片**（此前它是一条裸行，没有壳）。折叠态只露出卡片头行，点开才是完整列表。
    // pad 取 4px 6px 8px：内嵌浏览器自带 8px 内边距，6 + 8 = 14px，与其它卡的内容左轨对齐。
    h(SettingGroup, { key: 'list', pad: '4px 6px 8px' }, [
      // #165 需求 4：屏蔽预置开关（与底栏按钮同一全局位，开=屏蔽；缺省开）。
      // #179：行首补上与底栏按钮同一份眼睛 SVG（同一个 PresetEyeIcon，不再各画一套）。
      h(SettingRow, {
        key: 'hide-preset',
        'data-dsh-prompt-setting': 'hidePreset',
        icon: h(PresetEyeIcon, { open: hideOn }),
        label: t('hidePresetToggle'),
        description: t('hidePresetHint'),
        control: h(Check, {
          checked: hideOn,
          'data-dsh-prompt-hide-toggle': '1',
          onChange: (e: any) => {
            const on = !!e.target.checked
            saveHidePreset(on)
            hideState[1](loadHidePreset())
          },
        }),
      }),
      // #179 触发方式：模板卡片内「屏蔽预制模板」行下方新增一行 ——
      // 左侧行首指针图标 + 「触发方式」，右侧与底栏同款、同文案的状态式胶囊按钮（正文=当前状态，title=状态+去向；点它切模式，两处同步翻转）。
      h(SettingRow, {
        key: 'trigger-mode',
        'data-dsh-prompt-setting': 'triggerMode',
        icon: h(TriggerPointerIcon, { clickOnly: !hoverTriggerOn }),
        label: t('triggerRowLabel'),
        description: t('triggerHint'),
        control: h(TriggerModeButton, { hover: hoverTriggerOn, lang }),
      }),
      hairline('sep-hide-browser'),
      h(TemplateBrowser, { key: 'browser', compact: false, collapsible: true }),
    ]),
    // 智能推荐配置区已随智能卡退场（裁剪批次 4b），此处只留日志组。
    logGroup,
    // 存储说明那句（原「自定义模板与使用次数保存在 DSH 缓存目录…」）已按作者决定删除：
    // 它孤零零悬在两张卡之间，说的是上面那张模板卡的事，却谁也不属于。
  ])
}

/** 记一条日志事件。出口只有一个：日志能力装进 globalThis.__dshPromptLog 的那个实例。
 *  走槽而不是 import 的原因：本仓既有回归脚本会把客户端模块逐个转译后单独 require
 *  （scripts/.rt-tmp/*.cjs），而单文件 bundle 里也没有可用的模块内 require——槽是两边都能用的唯一机制。
 *  能力缺席时是空操作，绝不因为记日志失败而影响功能。 */
function logEvent(event: string, fields?: Record<string, unknown>): void {
  try {
    const log = (globalThis as any).__dshPromptLog
    if (log && typeof log.log === 'function') log.log(event, fields)
  } catch (e) { /* ignore */ }
}
