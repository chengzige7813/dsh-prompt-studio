'use strict';

// 设置页容器普通组件（构建期由客户端运行时内联）。
// tab 键盘导航、面板关联、保存状态与用户可见结构保持不变。
function createModelPluginsSection(deps) {
  const d = deps && typeof deps === 'object' ? deps : {};
  const React = d.React;
  const makeT = d.makeT;
  const dshEnhId = d.dshEnhId;
  const subscribeConfig = d.subscribeConfig;
  const subscribeSaveStatus = d.subscribeSaveStatus;
  const saveStatus = d.saveStatus;
  const ModelConfigTab = d.ModelConfigTab;
  const ParamsTab = d.ParamsTab;

function ModelPluginsSection(props) {
  const t = makeT(props);
  // M2-6 合并：模板 tab 由外层合并装配注入（vendor 模板半的 SettingsPage）；为空 = 模板半缺席。
  // 必须**每次渲染**重读 getter：注入发生在 createClientApp() 之后（合并 factory 里模板半先建、
  // 再经 setTemplateSettingsPage 注入），构造期捕获的值会永远是 null ⇒ 模板 tab 永不出现。
  const templateTab = typeof d.templateTab === 'function' ? d.templateTab() : null;
  const [tab, setTab] = React.useState(templateTab ? 'templates' : 'models');
  const [, force] = React.useState(0);
  const tabsId = React.useState(() => dshEnhId('dsh-plg-tabs'))[0];
  const tabRefs = React.useRef([]);
  React.useEffect(() => subscribeConfig(() => force((v) => v + 1)), []);
  React.useEffect(() => subscribeSaveStatus(() => force((v) => v + 1)), []);

  // 整表顺序即显示顺序（TODO.md M2-6 裁定：模板 / 增强 / 模型与语音）。
  const tabs = [
    ['templates', t('tabTemplates')],
    ['params', t('tabParams')],
    ['models', t('tabModels')],
  ];
  // 模板半缺席时整项删掉（绝不出现点了就空白的死页签）。
  const visibleTabs = tabs.filter((entry) => entry[0] !== 'templates' || !!templateTab);
  // 正文分派：模板支渲染注入进来的组件（缺席时该 tab 已不可见，这里再兜一层避免 createElement(null)）。
  const body = tab === 'templates' && templateTab ? React.createElement(templateTab, props)
    : tab === 'models' ? React.createElement(ModelConfigTab, props)
      : React.createElement(ParamsTab, props);
  const onTabKeyDown = (event, index) => {
    let nextIndex;
    switch (event.key) {
      case 'ArrowRight': nextIndex = (index + 1) % visibleTabs.length; break;
      case 'ArrowLeft': nextIndex = (index - 1 + visibleTabs.length) % visibleTabs.length; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = visibleTabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setTab(visibleTabs[nextIndex][0]);
    const nextTab = tabRefs.current[nextIndex];
    if (nextTab) nextTab.focus();
  };

  return React.createElement('div', { className: 'dsh-plg-root' },
    React.createElement('h2', { className: 'dsh-plg-title' }, t('navModelPlugins')),
    React.createElement('p', { className: 'dsh-plg-intro' }, t('secPluginsIntro')),
    React.createElement('div', { className: 'dsh-cfg-tabs', role: 'tablist', 'aria-label': t('navModelPlugins') },
      visibleTabs.map((entry, index) => React.createElement('button', {
        key: entry[0],
        ref: (element) => { tabRefs.current[index] = element; },
        id: tabsId + '-tab-' + entry[0],
        type: 'button',
        role: 'tab',
        'aria-selected': tab === entry[0],
        'aria-controls': tabsId + '-panel-' + entry[0],
        tabIndex: tab === entry[0] ? 0 : -1,
        className: 'dsh-cfg-tab' + (tab === entry[0] ? ' dsh-cfg-tab-active' : ''),
        onClick: () => setTab(entry[0]),
        onKeyDown: (event) => onTabKeyDown(event, index),
      }, entry[1])),
    ),
    React.createElement('div', {
      id: tabsId + '-panel-' + tab,
      role: 'tabpanel',
      'aria-labelledby': tabsId + '-tab-' + tab,
    }, body),
    saveStatus.phase === 'saving'
        ? React.createElement('div', { className: 'dsh-plg-save dsh-plg-save-busy', role: 'status' },
            React.createElement('span', { className: 'dsh-enh-spin', 'aria-hidden': true }),
            React.createElement('span', null, t('cfgSaving')))
        : saveStatus.phase === 'failed'
          ? React.createElement('div', { className: 'dsh-plg-save dsh-plg-save-fail', role: 'status' }, t('cfgSaveFailed'))
          : saveStatus.phase === 'saved'
            ? React.createElement('div', { className: 'dsh-plg-save dsh-plg-save-ok', role: 'status' }, t('cfgSaved'))
            : null,
  );
}

  return { ModelPluginsSection };
}

module.exports = { createModelPluginsSection };
