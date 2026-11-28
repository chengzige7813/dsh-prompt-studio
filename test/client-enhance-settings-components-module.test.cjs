'use strict';

// 目标模式：设置页容器、增强按钮、错误提示普通模块与产物接线锁。
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { REPO_ROOT } = require('../scripts/lib/chunk-decode.mjs');
const { createEnhanceButton } = require('../src/client/domains/enhance/button.cjs');
const { createEnhanceBar } = require('../src/client/domains/enhance/bar.cjs');
const { createModelPluginsSection } = require('../src/client/domains/settings/plugins-section.cjs');

function createReactStub() {
  const effects = [];
  return {
    Fragment: 'fragment',
    effects,
    createElement(type, props) {
      const kids = Array.from(arguments).slice(2).flat(9).filter((x) => x !== null && x !== undefined && x !== false);
      return { type, props: Object.assign({}, props || {}, kids.length ? { children: kids.length === 1 ? kids[0] : kids } : {}) };
    },
    useState(initial) { return [typeof initial === 'function' ? initial() : initial, () => {}]; },
    useRef(initial) { return { current: initial }; },
    useCallback(fn) { return fn; },
    useEffect(fn) { effects.push(fn); },
  };
}

function textOf(node, out) {
  if (node === null || node === undefined || node === false) return out;
  if (typeof node === 'string' || typeof node === 'number') { out.push(String(node)); return out; }
  if (Array.isArray(node)) { for (const item of node) textOf(item, out); return out; }
  if (node.props) textOf(node.props.children, out);
  return out;
}

/** 按 role 收集节点（判 tab 数量与顺序用；只读树，不执行任何副作用）。 */
function collectByRole(node, role, out) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) { for (const item of node) collectByRole(item, role, out); return out; }
  if (node.props) {
    if (node.props.role === role) out.push(node);
    collectByRole(node.props.children, role, out);
  }
  return out;
}

function makeButtonDeps() {
  return {
    React: createReactStub(),
    makeT: () => (key) => key,
    dshEnhId: (prefix) => prefix + '-id',
    subscribe: () => () => {},
    storeFor: () => ({ phase: 'idle', seq: 0, optimized: false, error: null }),
    notify: () => {},
    releaseStoreIfIdle: () => {},
    setLastDraft: () => {},
    subscribeConfig: () => () => {},
    subscribeCorrection: () => () => {},
    subscribeVoiceConfig: () => () => {},
    setActiveSession: () => {},
    getActiveSession: () => null,
    safeSetDraft: () => {},
    clearResultStore: () => {},
    clearSeen: () => {},
    guardPasses: () => true,
    saveConfig: () => {},
    configState: { value: { memory: false, mode: 'standard' } },
    enhance: () => {},
    cancelEnhance: () => {},
    undo: () => {},
    modeShortLabel: (t, mode) => mode,
    prettifyModel: (model) => model,
    timerSvc: null,
    host: { call: () => Promise.resolve({ ok: false }) },
    correctionSnapshot: () => null,
    correctionPhaseOf: () => 'idle',
    CORRECTION_PHASES: { IDLE: 'idle', RUNNING: 'running', FAILED: 'failed' },
    correctionFailureTicket: () => '',
    consumeCorrectionFailure: () => false,
    correctionPhaseView: () => ({ cls: 'dsh-enh-btn-text' }),
  };
}

test('CESC-01 三个旧交互 chunk 退役，普通工厂模块与聚合入口在位', () => {
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'src/client/components/enhance-button.js')), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'src/client/components/enhance-bar.js')), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'src/client/components/model-plugins-section.js')), false);
  assert.equal(typeof createEnhanceButton, 'function');
  assert.equal(typeof createEnhanceBar, 'function');
  assert.equal(typeof createModelPluginsSection, 'function');
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'src/client/domains/enhance/components.cjs')), true);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'src/client/domains/settings/shell.cjs')), true);
});

test('CESC-02 EnhanceButton 工厂返回同名组件并保留 ARIA/title 结构', () => {
  const deps = makeButtonDeps();
  const EnhanceButton = createEnhanceButton(deps);
  assert.equal(EnhanceButton.name, 'EnhanceButton');
  const tree = EnhanceButton({ sessionId: 's1', inputActions: { setDraft() {} }, input: { draft: '草稿' }, t: (key) => key });
  assert.equal(tree.type, 'button');
  assert.equal(tree.props['aria-label'], 'enhanceButton');
  assert.ok(textOf(tree, []).join(' ').includes('✨'));
  // Tab 可达：宿主控件（加号/模式/模型/发送）与模板入口全是 0。
  //   2026-11-28 M1-19 截图验收实测：真人浏览器里 ✨ 曾是 -1 ⇒ Tab 走不到，只有程序聚焦。
  assert.equal(tree.props.tabIndex, 0, '✨ 按钮须在 Tab 序列里（0），不能是 -1');
  const buttonSrc = fs.readFileSync(path.join(REPO_ROOT, 'src/client/domains/enhance/button.cjs'), 'utf8');
  assert.equal(/tabIndex:\s*-1/.test(buttonSrc), false, '⛔ 常态钮与忙态取消钮都不得回退到 -1');
});

test('CESC-03 EnhanceBar 工厂返回同名组件并保留错误提示与关闭按钮', () => {
  const deps = makeButtonDeps();
  deps.storeFor = () => ({ phase: 'idle', seq: 0, optimized: false, error: 'NETWORK' });
  deps.errorKey = () => 'errNETWORK';
  const EnhanceBar = createEnhanceBar(deps);
  assert.equal(EnhanceBar.name, 'EnhanceBar');
  const tree = EnhanceBar({ sessionId: 's1', inputActions: { setDraft() {} }, t: (key) => key });
  assert.equal(tree.props.className, 'dsh-enh-bar dsh-enh-bar-error');
  assert.ok(JSON.stringify(tree).includes('dismiss'));
});

test('CESC-04 设置页容器 = 模板 / 增强 / 模型与语音三 tab，且模板 tab 随模板半在位与否条件出现', () => {
  const makeDeps = () => ({
    React: createReactStub(),
    makeT: () => (key) => key,
    dshEnhId: (prefix) => prefix + '-id',
    subscribeConfig: () => () => {},
    subscribeSaveStatus: () => () => {},
    saveStatus: { phase: 'idle' },
    ModelConfigTab: function ModelConfigTab() { return null; },
    ParamsTab: function ParamsTab() { return null; },
  });

  // ① 模板半在位：三 tab，顺序 = 模板 / 增强 / 模型与语音（TODO.md M2-6 的裁定顺序）。
  //    注入发生在 createClientApp() 之后（合并 factory 里 __promptModule 先建、再 setter 注入）
  //    ⇒ 组件必须在**渲染时**重读 getter，构造期捕获的值会永远是 null。
  let templatePage = null;
  const withTemplate = createModelPluginsSection(Object.assign(makeDeps(), { templateTab: () => templatePage }));
  assert.equal(withTemplate.ModelPluginsSection.name, 'ModelPluginsSection');
  templatePage = function TemplateSettingsPage() { return null; };
  const tabsAll = collectByRole(withTemplate.ModelPluginsSection({ t: (key) => key }), 'tab', []);
  assert.deepEqual(tabsAll.map((b) => b.props.children), ['tabTemplates', 'tabParams', 'tabModels'],
    '三个 tab 的标签须依次为 模板 / 增强 / 模型与语音；实得 ' + JSON.stringify(tabsAll.map((b) => b.props.children)));
  // ② 默认停在模板 tab（入口已叫「提示词」，第一页就是模板管理）
  assert.equal(tabsAll[0].props['aria-selected'], true, '模板半在位时默认选中「模板」tab');
  assert.equal(tabsAll.filter((b) => b.props['aria-selected'] === true).length, 1, '同时只能有一个 tab 被选中');

  // ③ 模板半缺席：整项不出现（绝不出点了就空白的死页签），默认回落到「模型与语音」
  const withoutTemplate = createModelPluginsSection(Object.assign(makeDeps(), { templateTab: () => null }));
  const tabsCore = collectByRole(withoutTemplate.ModelPluginsSection({ t: (key) => key }), 'tab', []);
  assert.deepEqual(tabsCore.map((b) => b.props.children), ['tabParams', 'tabModels'],
    '模板半缺席时只出两个已有实现的 tab；实得 ' + JSON.stringify(tabsCore.map((b) => b.props.children)));
  assert.equal(tabsCore[1].props['aria-selected'], true, '模板半缺席时默认选中「模型与语音」tab');

  // ④ 源码锚点：三个 tab 都在同一张表里声明，正文分派三支各自接到同名组件
  const source = fs.readFileSync(path.join(REPO_ROOT, 'src/client/domains/settings/plugins-section.cjs'), 'utf8');
  assert.ok(source.includes("['templates', t('tabTemplates')]"));
  assert.ok(source.includes("['params', t('tabParams')]"));
  assert.ok(source.includes("['models', t('tabModels')]"));
  assert.ok(source.includes('React.createElement(templateTab, props)'));
  assert.ok(source.includes('React.createElement(ModelConfigTab, props)'));
  assert.ok(source.includes('React.createElement(ParamsTab, props)'));
});

test('CESC-05 产物内联三个交互模块，旧 chunk 与相对 require 均不存在', () => {
  const build = fs.readFileSync(path.join(REPO_ROOT, 'scripts/build-client.mjs'), 'utf8');
  const client = fs.readFileSync(path.join(REPO_ROOT, 'lib/client.cjs'), 'utf8');
  assert.ok(build.includes("entry: 'src/client/app.cjs'"));
  assert.ok(build.includes("entry: 'src/client/app.cjs'"));
  for (const mod of [
    'src/client/domains/enhance/button.cjs',
    'src/client/domains/enhance/bar.cjs',
    'src/client/domains/settings/plugins-section.cjs',
  ]) assert.ok(client.includes(mod), '产物缺模块 ' + mod);
  assert.ok(client.includes('createEnhanceButton({'));
  assert.ok(client.includes('createEnhanceBar({'));
  assert.ok(client.includes('createModelPluginsSection({'));
  assert.equal(client.includes('src/client/components/enhance-button.js'), false);
  assert.equal(client.includes('src/client/components/enhance-bar.js'), false);
  assert.equal(client.includes('src/client/components/model-plugins-section.js'), false);
  assert.equal((client.match(/require\(['"]\.\.?\//g) || []).length, 0);
});
