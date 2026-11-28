/**
 * 提示词入口按钮（conversation.input.right，模型名左侧）（#171 N6：可 import 者 —— index）。
 * 跑浏览器 bundle 线；禁被 src/update/host 进口（DO-NOT-IMPORT），禁跨运行时进口。
 */
/**
 * dsh-prompt — 入口按钮（conversation.input.right）
 *
 * 按钮改造（M1-15/M1-16/M1-17）：从 input.left 挪到 input.right（模型名左边），
 * 去掉可见文字只剩 14px 图标，配色全走宿主别名令牌（悬停/按下用交互底色，不再用
 * accent 琥珀兜底）。原 #66 的窄栏收字规则随文字一起退场 —— 没有文字可收了。
 *
 * 为什么 28×28 + 圆角 24：宿主输入条自身的图标按钮就是这个尺寸（`.row` 里 + 号
 * 25×28 圆角 14、模型胶囊 28 高），本按钮要与之同高同圆角才不出错齿。
 *
 * 裁剪批次 1：远程模式整块删除后，这里只剩入口按钮本体。
 */
import { getReact, keepComposerFocus } from './template-browser'
import { isPanelOpen, setPanelOpen, cancelPanelClose, schedulePanelClose, noteHoverOpen, takeHoverOpen, isHoverTriggerEnabled } from './panel-visibility'
import { tr, STR } from './strings'
import { resolveLocale, subscribeLocale } from './locale'
import { applyOwnedStyle, styleDocument } from './style-ownership'

/**
 * 悬停/按下底色：内联 style 写不了伪类，必须一段自家样式表。
 * 只用宿主交互令牌（不写死色值、不加 !important），并交给归属缝登记，
 * 卸载/换页面时由宿主样式账本统一回收。
 */
const ENTRY_STYLE_ID = 'dsh-prompt-entry'
const ENTRY_CSS = [
  '[data-dsh-prompt-entry]:hover { background: var(--dsw-alias-interactive-bg-hover); }',
  '[data-dsh-prompt-entry]:active { background: var(--dsw-alias-interactive-bg-active); }',
].join('\n')

let entryStyleReady = false

/** 注入悬停样式（幂等；任何失败都不影响按钮本身可用） */
function ensureEntryStyle(): void {
  if (entryStyleReady) return
  try {
    applyOwnedStyle(styleDocument(), ENTRY_STYLE_ID, ENTRY_CSS)
    entryStyleReady = true
  } catch (e) { /* 注入失败时保持无悬停底色 */ }
}

/** 仅供测试：重置注入缓存 */
export function __resetEntryStyle(): void {
  entryStyleReady = false
}

/**
 * #112 同手势宽限：hover 开窗后多久内的跟进单击仍算"同一手势"（保持开）。
 * 鼠标 hover→click 同手势通常 <500ms，取 1000ms 宽容；超窗的单击视为稳态意图（取反，可手动关）。
 */
const HOVER_CLICK_GRACE_MS = 1000

/**
 * 入口按钮本体。
 *
 * 交互三条（与远程模式退场前一致）：hover 开窗（可关）、点击开关、鼠标离开延迟关。
 * `title` 与 `aria-label` 都取词表里的 `entryBtn`：图标化后按钮没有可见文字，
 * 可访问名必须由 aria-label 顶上（WCAG 2.5.3 名称与可见标签一致）。
 */
export function EntryButton(props: any): any {
  const react = getReact()
  if (!react) return null
  const h = react.createElement
  const open = props.open ?? false
  const langState = react.useState(resolveLocale())
  const lang = langState[0]
  const label = tr(lang, STR.entryBtn)
  // 语言跟随：共享单例订阅器（#137；观察者与去重都在 locale.ts 一处）
  react.useEffect(() => subscribeLocale((l) => { langState[1](l) }), [])

  ensureEntryStyle()

  const style: any = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: 28, height: 28, padding: 0, borderRadius: 24,
    background: 'transparent', border: 'none',
    color: 'var(--dsw-alias-label-secondary)',
    cursor: 'pointer', flex: 'none',
  }
  return h('button', {
    key: 'entry',
    style, title: label,
    'aria-label': label,
    'data-dsh-prompt-entry': '1',
    // #190 契约钩子：面板开合状态（open/closed）恒挂在入口按钮上 —— 面板关时 panel-root
    // 整个卸载，只有入口按钮是「关」态也存在的稳定载体（真机用例据此判开合）。
    'data-dsh-prompt-panel-state': open ? 'open' : 'closed',
    // #61 保焦（宿主输入条自家按钮同款 keepFocus）：click 开面板时不把焦点从作曲家抢走，
    // 面板内搜索框聚焦时不抢（见 keepComposerFocus）；键盘 Tab+Enter 无 mousedown，不受影响。
    onMouseDown: keepComposerFocus,
    // hover 触发：进入即开；离开延迟 150ms 关（列表接管时取消）
    // #112 去闪关：只有闭→开这一跳才打同手势点——稳态已开时移入不重新武装，
    // 否则逛过面板回来点按钮就永远关不掉了。
    // #179 仅点击模式：进入不开、离开不排关（不 note 不 cancel，鼠标划过不再闪）；
    onMouseEnter: () => {
      if (!isHoverTriggerEnabled()) return
      cancelPanelClose()
      if (!isPanelOpen()) { setPanelOpen(true); noteHoverOpen() }
    },
    onMouseLeave: () => {
      if (!isHoverTriggerEnabled()) return
      schedulePanelClose(150)
    },
    // click 保留：触屏 tap / 键盘 focus+Enter 的 fallback + 手动开关
    // #112 去闪关：hover 已开窗的同手势跟进单击是"确认/保持"，不是"取反关"——
    // mouseEnter 先开了窗，click 再按旧状态取反就会闪关；标记消费一次，
    // 原位第二次单击即走取反（可手动关，不粘住）。超窗视为稳态，同样取反。
    onClick: () => {
      cancelPanelClose()
      if (isPanelOpen() && takeHoverOpen(HOVER_CLICK_GRACE_MS)) return
      setPanelOpen(!isPanelOpen())
    },
  }, [
    // 图标：灯泡（模板库语义）；stroke 取 currentColor ⇒ 颜色由按钮的令牌决定
    h('svg', {
      width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      style: { flex: 'none' }, 'aria-hidden': true,
    }, [
      h('path', { key: 'b1', d: 'M15 14c.2-1 .7-1.7 1.5-2.5C17.5 10.6 18 9.3 18 8a6 6 0 1 0-12 0c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5' }),
      h('path', { key: 'b2', d: 'M9 18h6' }),
      h('path', { key: 'b3', d: 'M10 22h4' }),
      h('path', { key: 'b4', d: 'M18.5 2.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z' }),
    ]),
  ])
}
