window.__ModuleLoader__.load({
	id: "dsh-prompt",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region src/client/templates.ts
		const PRESET_TEMPLATES = [
			{
				id: "fp",
				name: "第一性原理拆解",
				nameEn: "First Principles",
				domain: "思考框架",
				stage: "执行前",
				action: ["拆解"],
				labels: [
					"思考框架",
					"执行前",
					"拆解"
				],
				builtin: true,
				body: [
					"请用第一性原理分析以下主题，按编号结构化输出，结论先行：",
					"1. 这个问题的基本组成单元是什么？",
					"2. 哪些是真正不可改变的真理（而非假设）？",
					"3. 如果去掉所有既有假设，问题本身还剩下什么？",
					"4. 有哪些被大多数人默认为常识、但其实可以颠覆的？",
					"5. 基于以上推演给出你的原创见解，并说明它与主流看法的差异。",
					"主题："
				].join("\n")
			},
			{
				id: "socratic",
				name: "苏格拉底式追问",
				nameEn: "Socratic Questioning",
				domain: "思考框架",
				stage: "执行前",
				action: ["检验"],
				labels: [
					"思考框架",
					"执行前",
					"检验"
				],
				builtin: true,
				body: [
					"请用苏格拉底式追问帮助我思考，按编号结构化输出：",
					"1. 先复述我当前的观点或核心假设；",
					"2. 提出 3 个最有力的质疑；",
					"3. 找出一个我尚未考虑到的视角；",
					"4. 如果你是深思熟虑的对话者，你会问我哪几个我没想到的问题？",
					"5. 追问结束后，把整个过程浓缩成一个更精准的问题。",
					"主题："
				].join("\n")
			},
			{
				id: "deep",
				name: "深度多维分析",
				nameEn: "Deep Analysis",
				domain: "思考框架",
				stage: "执行前",
				action: ["归因"],
				labels: [
					"思考框架",
					"执行前",
					"归因"
				],
				builtin: true,
				body: [
					"请从多个维度深度分析以下主题，按编号结构化输出，结论先行：",
					"1. 本质是什么？",
					"2. 有哪些常见的误解？",
					"3. 支持和反对的证据分别是什么？",
					"4. 这个问题的边界在哪里（什么情况下它不再成立）？",
					"5. 如果你必须做出一个判断，会是什么？",
					"6. 你最强的那个结论，弱点在哪里？",
					"主题："
				].join("\n")
			},
			{
				id: "adversarial",
				name: "对抗式审查",
				nameEn: "Adversarial Review",
				domain: "思考框架",
				stage: "执行前",
				action: ["检验"],
				labels: [
					"思考框架",
					"执行前",
					"检验"
				],
				builtin: true,
				body: [
					"请对以下方案/结论做对抗式审查（红队角色），先给一段结论摘要，再按编号展开：",
					"1. 找出其中最强的 5 个假设，逐一论证它们可能如何失效；",
					"2. 构造最可能推翻它的 3 个反例或失败场景；",
					"3. 指出其中隐藏的认知偏差与利益相关方视角的盲区；",
					"4. 给出「如果这个方案失败，最可能的原因是什么」的排序清单；",
					"5. 最后给出：在何种条件下你才会认为它是错的——以及何种证据能让你改变立场。",
					"方案 / 结论："
				].join("\n")
			},
			{
				id: "decision",
				name: "决策博弈分析",
				nameEn: "Decision Analysis",
				domain: "思考框架",
				stage: "执行前",
				action: ["决策"],
				labels: [
					"思考框架",
					"执行前",
					"决策"
				],
				builtin: true,
				body: [
					"你是一位冷静的决策分析师。请分析我的处境，按编号结构化输出（你的选择仅作参考，重点是分析过程）：",
					"1. 列出每个选项最坏的结果是什么；",
					"2. 每个选项最好的结果是什么；",
					"3. 最可能的结果是什么；",
					"4. 如果 10 年后回头看，我可能会后悔什么；",
					"5. 有没有哪条路是「没有回头路」的；",
					"6. 给出你本人的选择并说明理由；再指出我可能忽略的第三个选项。",
					"我的处境（选项与背景）："
				].join("\n")
			},
			{
				id: "premortem",
				name: "事前验尸",
				nameEn: "Pre-mortem",
				domain: "思考框架",
				stage: "执行前",
				action: ["决策"],
				labels: [
					"思考框架",
					"执行前",
					"决策"
				],
				builtin: true,
				body: [
					"假设以下方案/项目已经在一年后彻底失败。请以「事后回溯」的方式写失败分析，按编号结构化输出：",
					"1. 按可能性从高到低列出 8 个失败原因；",
					"2. 对前 3 个原因，给出现在就能做的预防措施；",
					"3. 指出哪些早期信号现在就该监控；",
					"4. 最后说明：这个方案是否从一开始就有致命缺陷。",
					"方案描述："
				].join("\n")
			},
			{
				id: "feynman",
				name: "费曼技巧",
				nameEn: "Feynman Technique",
				domain: "思考框架",
				stage: "执行后",
				action: ["理解"],
				labels: [
					"思考框架",
					"执行后",
					"理解"
				],
				builtin: true,
				body: [
					"请用费曼技巧确认我是否真正理解了以下概念，按编号结构化输出：",
					"1. 用最简单的语言、面向完全不懂的人解释这个概念（禁止术语）；",
					"2. 给出 2 个生动类比和 2 个反例；",
					"3. 指出我理解中的错误或不准确之处；",
					"4. 设计 3 个判断题检验我是否真的懂了。",
					"概念：",
					"我的理解（可选）："
				].join("\n")
			},
			{
				id: "fivewhys",
				name: "五个为什么",
				nameEn: "Five Whys",
				domain: "思考框架",
				stage: "执行中",
				action: ["归因"],
				labels: [
					"思考框架",
					"执行中",
					"归因"
				],
				builtin: true,
				body: ["针对以下问题，请连续追问五个「为什么」，每层基于上一层的事实回答，最后区分根本原因与表层触发因素并给出解决方向：", "问题描述："].join("\n")
			},
			{
				id: "mece",
				name: "MECE 拆解",
				nameEn: "MECE Decomposition",
				domain: "思考框架",
				stage: "执行前",
				action: ["拆解"],
				labels: [
					"思考框架",
					"执行前",
					"拆解"
				],
				builtin: true,
				body: [
					"请用 MECE 原则拆解以下问题，按编号结构化输出：",
					"1. 给出 3~6 个相互独立（Mutually Exclusive）的分类维度；",
					"2. 每个维度下列出所有子项，确保完全穷尽（Collectively Exhaustive）；",
					"3. 指出拆解中可能的遗漏与重叠；",
					"4. 给出按重要性排序后的关键子问题清单。",
					"问题："
				].join("\n")
			},
			{
				id: "bias",
				name: "认知偏差检查",
				nameEn: "Cognitive Bias Check",
				domain: "思考框架",
				stage: "执行前",
				action: ["检验"],
				labels: [
					"思考框架",
					"执行前",
					"检验"
				],
				builtin: true,
				body: [
					"请审查以下推理/计划/结论中的认知偏差，按编号结构化输出：",
					"1. 列出可能影响它的偏差（确认偏误、沉没成本、可得性、锚定、乐观/悲观偏差、群体思维等），并指出具体证据；",
					"2. 对每条偏差，给出「如何检验是否真的受影响」的方法；",
					"3. 给出一个反事实检验：如果结论被证明是错的，最可能因为哪条偏差？",
					"推理 / 计划 / 结论："
				].join("\n")
			},
			{
				id: "learnpath",
				name: "学习路线设计",
				nameEn: "Learning Path",
				domain: "学习",
				stage: "执行前",
				action: ["路线"],
				labels: [
					"学习",
					"执行前",
					"路线"
				],
				builtin: true,
				body: [
					"请为以下领域/技能设计一条从零到可实战的学习路线，按编号结构化输出：",
					"1. 按阶段拆分（入门→进阶→实战），每个阶段给出学习目标；",
					"2. 每个阶段推荐 2~3 个核心主题和练习方式；",
					"3. 指出常见的「伪学习陷阱」（只收藏不练习等）；",
					"4. 给出一个 30 天内可完成的最小闭环，以及检验掌握程度的基准。",
					"领域 / 技能：",
					"当前水平（可选）：",
					"目标（可选）："
				].join("\n")
			},
			{
				id: "concept",
				name: "概念澄清",
				nameEn: "Concept Clarification",
				domain: "学习",
				stage: "执行前",
				action: ["概念"],
				labels: [
					"学习",
					"执行前",
					"概念"
				],
				builtin: true,
				body: [
					"请帮我彻底理解以下概念，按编号结构化输出：",
					"1. 一句话定义 + 一个最小例子；",
					"2. 它与常见相近概念的本质区别（各给一个对比场景）；",
					"3. 这个概念在什么情况下不适用（边界）；",
					"4. 给出 3 个由浅入深的练习场景让我检验理解。",
					"概念：",
					"相近概念（可选，不知道可留空，AI 自行选常见相近概念对比）："
				].join("\n")
			},
			{
				id: "quiz",
				name: "AI 反向考验",
				nameEn: "AI Quiz",
				domain: "学习",
				stage: "执行后",
				action: ["考验"],
				labels: [
					"学习",
					"执行后",
					"考验"
				],
				builtin: true,
				body: [
					"请通过出题检验我是否真正理解了以下主题/交付内容：",
					"1. 设计选择题/判断题/简答题/案例题（由浅入深）；",
					"2. 我作答后指出错误与盲区；",
					"3. 直到回答正确、知识点无盲区后再确认交付。",
					"主题 / 交付内容："
				].join("\n")
			},
			{
				id: "codereview",
				name: "代码审查",
				nameEn: "Code Review",
				domain: "工程",
				stage: "执行前",
				action: ["审查"],
				labels: [
					"工程",
					"执行前",
					"审查"
				],
				builtin: true,
				body: [
					"请审查以下代码，先给总体结论，再按严重程度排序输出，每个问题附具体修改建议（含示例代码）：",
					"1. 正确性：潜在 bug、边界条件、并发/异步问题；",
					"2. 安全：注入、鉴权、敏感信息、依赖风险；",
					"3. 可维护性：命名、结构、重复、可读性；",
					"4. 性能：明显的低效点。",
					"代码过长时可分段审查，但最终汇总为一页结论。",
					"代码 / 文件 / 技术栈："
				].join("\n")
			},
			{
				id: "testdesign",
				name: "测试用例设计",
				nameEn: "Test Design",
				domain: "工程",
				stage: "执行中",
				action: ["测试"],
				labels: [
					"工程",
					"执行中",
					"测试"
				],
				builtin: true,
				body: [
					"请为以下功能设计测试用例，按编号结构化输出：",
					"1. 正常路径用例（含输入/预期输出）；",
					"2. 边界与极端值用例；",
					"3. 异常与错误处理用例；",
					"4. 并发/重复/幂等场景（如适用）；",
					"5. 指出哪些用例最容易漏、以及对应的风险。",
					"功能描述："
				].join("\n")
			},
			{
				id: "refactor",
				name: "重构方案",
				nameEn: "Refactoring Plan",
				domain: "工程",
				stage: "执行中",
				action: ["重构"],
				labels: [
					"工程",
					"执行中",
					"重构"
				],
				builtin: true,
				body: [
					"请为以下代码提出重构方案，按编号结构化输出：",
					"1. 指出当前结构的主要问题（职责、耦合、可测试性）；",
					"2. 给出目标结构（抽象与拆分建议，含示例）；",
					"3. 按「小步重构」顺序列出步骤，每一步可独立提交且行为不变；",
					"4. 指出哪些重构有风险、需要测试保护。",
					"代码 / 模块："
				].join("\n")
			},
			{
				id: "explain",
				name: "解释代码",
				nameEn: "Explain Code",
				domain: "工程",
				stage: "执行中",
				action: ["解读"],
				labels: [
					"工程",
					"执行中",
					"解读"
				],
				builtin: true,
				body: [
					"请解释以下代码，按编号结构化输出：",
					"1. 这段代码做什么（一句话）；",
					"2. 逐段讲解执行流程与关键数据结构；",
					"3. 指出其中「为什么这样写」的设计取舍；",
					"4. 指出潜在问题与改进点；",
					"5. 用一句话概括它在我更大的系统里扮演的角色。",
					"代码："
				].join("\n")
			},
			{
				id: "blindspot",
				name: "盲区检查",
				nameEn: "Blind Spot Pass",
				domain: "执行",
				stage: "执行前",
				action: ["启动"],
				labels: [
					"执行",
					"执行前",
					"启动"
				],
				builtin: true,
				body: [
					"在我开始以下任务之前，请帮我做一次盲区检查，按编号结构化输出：",
					"1. 我可能遗漏的关键变量有哪些？",
					"2. 潜在的风险与最容易忽略的影响因素？",
					"3. 哪些点需要提前决策、哪些可以后置？",
					"4. 给我一个 3 分钟内可完成的快速检查清单。",
					"我的计划（目标 / 约束）："
				].join("\n")
			},
			{
				id: "snapshot",
				name: "零丢失快照",
				nameEn: "Zero-loss Snapshot",
				domain: "执行",
				stage: "执行中",
				action: ["固化"],
				labels: [
					"执行",
					"执行中",
					"固化"
				],
				builtin: true,
				body: [
					"请执行一次「零丢失快照」：",
					"1. 把我们从会话开始至今的关键信息，按「目的地 / 约束与偏好 / 已确认的决定 / 待决问题 / 雾区（隐约可见但还不清晰）」五类逐条列出——不压缩、不合并，宁可啰嗦不可省略；",
					"2. 每条标注出处（引用我原话）；",
					"3. 单独列一节「可疑遗漏」：凡是我提过但你觉得与主线无关、太模糊或像执行细节而没纳入的，全部摆出并写明理由；",
					"4. 列完后停下等我逐条核对，确认后再落盘。"
				].join("\n")
			},
			{
				id: "kickoff",
				name: "任务启动",
				nameEn: "Task Kickoff",
				domain: "执行",
				stage: "执行前",
				action: ["启动"],
				labels: [
					"执行",
					"执行前",
					"启动"
				],
				builtin: true,
				body: [
					"在开始以下任务之前，请先确认起点并澄清细节，按编号结构化输出：",
					"1. 最终目标（要做什么）；",
					"2. 当前进度（目前想到哪一步）；",
					"3. 经验水平（新手 / 有经验 / 专家）；",
					"4. 不熟悉的地方；",
					"5. 成功的标准；",
					"6. 通过提问澄清细节（成功标准之外还有哪些约束、有哪些风险现在就该知道）。",
					"最终目标：",
					"当前进度（可选）：",
					"经验水平（新手 / 有经验 / 专家）：",
					"不熟悉的地方（可选）："
				].join("\n")
			},
			{
				id: "prototype",
				name: "原型验证",
				nameEn: "Prototype Validate",
				domain: "执行",
				stage: "执行前",
				action: ["启动"],
				labels: [
					"执行",
					"执行前",
					"启动"
				],
				builtin: true,
				body: [
					"请为以下主题/想法做原型验证，每轮输出保持克制（方向概要即可，不要太长）：",
					"1. 给出 2~4 个方向差距很大的候选方案；",
					"2. 每个方向给出最小的验证方式（怎么快速试错）；",
					"3. 由我选择和反馈，几轮后逐步收敛到满意的方向；",
					"4. 收敛后给出下一步的执行计划要点。",
					"主题 / 想法："
				].join("\n")
			},
			{
				id: "plan",
				name: "执行计划",
				nameEn: "Execution Plan",
				domain: "执行",
				stage: "执行前",
				action: ["启动"],
				labels: [
					"执行",
					"执行前",
					"启动"
				],
				builtin: true,
				body: [
					"请为以下目标制定执行计划，按编号结构化输出（时间安排是可调整的草案）：",
					"1. 明确步骤（含顺序与依赖）；",
					"2. 时间安排（每步预计时长/里程碑）；",
					"3. 所需资源和工具；",
					"4. 交付物和验收标准；",
					"5. 风险和应对方案。",
					"目标：",
					"约束（可选）："
				].join("\n")
			},
			{
				id: "deviation",
				name: "记录偏离",
				nameEn: "Deviation Log",
				domain: "执行",
				stage: "执行中",
				action: ["记录"],
				labels: [
					"执行",
					"执行中",
					"记录"
				],
				builtin: true,
				body: [
					"请担任我的过程记录员（多轮持续角色）：从现在起，在每次交互后更新一份简洁的偏离记录，按编号结构化：",
					"1. 遇到了什么新的情况？",
					"2. 为什么改变了方案？",
					"3. 做了哪些关键决定？",
					"4. 对结果有什么影响？",
					"每次只输出「新增/变更」条目，不要重复已记录内容。"
				].join("\n")
			},
			{
				id: "retro",
				name: "过程复盘",
				nameEn: "Retrospective",
				domain: "执行",
				stage: "执行后",
				action: ["复盘"],
				labels: [
					"执行",
					"执行后",
					"复盘"
				],
				builtin: true,
				body: [
					"请帮我复盘刚刚完成的以下任务/项目，按编号结构化输出：",
					"1. 整体步骤回顾（实际 vs 计划的差异）；",
					"2. 使用的资料和工具；",
					"3. 遇到的困难；",
					"4. 解决思路与可复用经验；",
					"5. 如果重来一次，哪些地方会做得不同？",
					"任务 / 项目："
				].join("\n")
			}
		];
		function getPresetById(id) {
			return PRESET_TEMPLATES.find((t) => t.id === id);
		}
		//#endregion
		//#region src/client/template-library.ts
		const MAX_PIN = 5;
		/** 输入分隔符：逗号（中英）/顿号/空白 */
		const LABEL_SEP = /[,，、\s]+/;
		/** 回落词：空标签回落（#19 R2 D4；不是归属维度，见自定义页签语义）。
		*  #141 身份：它在读写两侧都是**存量中文拼写**，读侧归一到范围身份 'custom'
		*  （见 label-identity.ts 的 LegacyChineseStorageAdapter）—— 但它本身是数据值，显示与落盘都不翻译、不改写。 */
		const LABEL_FALLBACK = "自定义";
		const STORE_URL = "/_dsh/dsh-prompt/store";
		const PUT_URL = "/_dsh/dsh-prompt/customs/put";
		const DELETE_URL = "/_dsh/dsh-prompt/customs/delete";
		const BUMP_URL = "/_dsh/dsh-prompt/usage/bump";
		const PINNED_URL = "/_dsh/dsh-prompt/pinned/set";
		const HIDE_URL = "/_dsh/dsh-prompt/hide/set";
		const HOVER_TRIGGER_URL = "/_dsh/dsh-prompt/trigger/set";
		const cache = {
			customs: [],
			usage: {},
			pinned: [],
			lastUsed: null,
			hidePreset: true,
			hoverTrigger: true
		};
		let storeLoaded = false;
		let loadPromise = null;
		let loadRetried = false;
		const storeListeners = /* @__PURE__ */ new Set();
		function notifyStore() {
			storeListeners.forEach((fn) => {
				try {
					fn();
				} catch (e) {}
			});
		}
		/** 订阅存储变更（React 侧用 effect 订阅 + refresh；返回取消函数）。 */
		function subscribeStore(fn) {
			storeListeners.add(fn);
			return () => {
				storeListeners.delete(fn);
			};
		}
		async function fetchJSON(url, init) {
			try {
				if (typeof fetch === "undefined") return null;
				const res = await fetch(url, init);
				if (!res.ok) return null;
				return await res.json();
			} catch (e) {
				return null;
			}
		}
		/** 路由名（日志里只记这个枚举，不记 URL 原文；与事件清单的 route 取值一一对应）。 */
		const ROUTE_NAMES = {
			[PUT_URL]: "customs.put",
			[DELETE_URL]: "customs.delete",
			[BUMP_URL]: "usage.bump",
			[PINNED_URL]: "pinned.set",
			[HIDE_URL]: "hide.set",
			[HOVER_TRIGGER_URL]: "trigger.set"
		};
		/** 拉取 host 快照并装入缓存（失败 → 保持内存默认 + 记事件，不读旧 localStorage；#91 起失败补一次 2500ms 延迟重拉，与 remote 同构）。 */
		function ensureLoaded() {
			if (storeLoaded) return Promise.resolve();
			if (loadPromise) return loadPromise;
			loadPromise = (async () => {
				const startedAt = Date.now();
				const data = await fetchJSON(STORE_URL);
				if (data && data.ok && data.value) {
					const v = data.value;
					if (Array.isArray(v.customs)) cache.customs = v.customs;
					if (v.usage && typeof v.usage === "object") cache.usage = v.usage;
					if (Array.isArray(v.pinned)) cache.pinned = v.pinned.filter((x) => typeof x === "string");
					cache.lastUsed = typeof v.lastUsed === "string" ? v.lastUsed : null;
					cache.hidePreset = normalizeHidePreset(v.hidePreset);
					cache.hoverTrigger = normalizeHoverTrigger(v.hoverTrigger);
					logEvent$3("store.snapshot.ok", {
						customs: cache.customs.length,
						pinned: cache.pinned.length,
						latencyMs: Date.now() - startedAt
					});
				} else {
					logEvent$3("store.snapshot.fail", {
						reason: typeof fetch === "undefined" ? "no-fetch" : "http-or-json-fail",
						latencyMs: Date.now() - startedAt
					});
					if (!loadRetried) {
						loadRetried = true;
						try {
							if (typeof setTimeout === "function") {
								const tid = setTimeout(() => {
									loadPromise = null;
									storeLoaded = false;
									ensureLoaded().catch(() => void 0);
								}, 2500);
								try {
									if (tid && typeof tid.unref === "function") tid.unref();
								} catch (e) {}
							}
						} catch (e) {}
					}
				}
				storeLoaded = true;
				notifyStore();
			})().finally(() => {});
			return loadPromise;
		}
		/** 落盘形状（#23：只写 labels；旧 tag 与占位三件套不写回，读时映射即可，不双写）
		*  #159：color 经 {...rest} 原样透传 —— 有意为之：存量逐字节不变、带外值绝不改写回存储
		*  （回落只发生在读侧 inkColorOf，不回写）。 */
		function toHostShape(t) {
			const rest = { ...t };
			delete rest.tag;
			delete rest.domain;
			delete rest.stage;
			delete rest.action;
			return {
				...rest,
				labels: templateLabels(t)
			};
		}
		/** fire-and-forget 落盘（失败记事件，不回滚内存、不抛给 UI）。 */
		function persist(url, body) {
			try {
				if (typeof fetch === "undefined") return;
				fetch(url, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify(body)
				}).then(() => void 0, (e) => {
					logEvent$3("store.persist.fail", {
						route: ROUTE_NAMES[url] ?? "unknown",
						errorHash: String(e && e.message || e)
					});
				});
			} catch (e) {}
		}
		function loadUsage() {
			return { ...cache.usage };
		}
		function bumpUsage(id) {
			cache.usage[id] = (cache.usage[id] || 0) + 1;
			cache.lastUsed = id;
			notifyStore();
			persist(BUMP_URL, { id });
		}
		/** 读侧归一：只有显式 false 是展示，其余一律屏蔽（缺键/非法值/存量脏数据全部回落 true）。 */
		function normalizeHidePreset(v) {
			return v === false ? false : true;
		}
		/** 当前是否屏蔽预制（读走内存缓存，与 loadPinned 同构）。 */
		function loadHidePreset() {
			return cache.hidePreset;
		}
		/** 翻转/设置屏蔽（内存先行 + notifyStore 刷 UI，再 fire-and-forget 落 host）。 */
		function saveHidePreset(hide) {
			cache.hidePreset = hide === false ? false : true;
			notifyStore();
			persist(HIDE_URL, { hide: cache.hidePreset });
		}
		/** 屏蔽过滤（纯函数）：hide=true 去掉 builtin（无 builtin 键视为自定义），不改原数组。 */
		function applyHidePreset(list, hide) {
			if (!hide) return [...list];
			return list.filter((x) => !x.builtin);
		}
		/** 读侧归一：只有显式 false 是「仅点击」，其余一律悬浮触发（缺键/非法值/存量脏数据全部回落 true）。 */
		function normalizeHoverTrigger(v) {
			return v === false ? false : true;
		}
		/** 当前是否悬浮触发（true=悬浮开菜单；false=仅点击开菜单）。 */
		function loadHoverTrigger() {
			return cache.hoverTrigger;
		}
		/** 设置触发方式（内存先行 + notifyStore 刷底栏/设置页两处 UI，再 fire-and-forget 落 host）。 */
		function saveHoverTrigger(hover) {
			cache.hoverTrigger = hover === false ? false : true;
			notifyStore();
			persist(HOVER_TRIGGER_URL, { hover: cache.hoverTrigger });
		}
		/** 全部模板（预制 + 自定义） */
		function allTemplates() {
			return [...PRESET_TEMPLATES, ...cache.customs];
		}
		/** id 索引（#171：O(T)→O(1)；全部写入口都重赋 cache.customs，故以数组 identity 为失效键） */
		let idIndexCache = null;
		function getTemplate(id) {
			if (idIndexCache?.list !== cache.customs) {
				const map = /* @__PURE__ */ new Map();
				for (const t of allTemplates()) map.set(t.id, t);
				idIndexCache = {
					list: cache.customs,
					map
				};
			}
			return idIndexCache.map.get(id);
		}
		/** 字数（按码点，CJK 一字计一） */
		function labelLen(s) {
			return Array.from(s).length;
		}
		/**
		* 模板标签：预制 = labels（回填值，恒 3 个）；自定义 = 自选 labels。
		* 读时兼容旧形状：labels 缺失/为空 → 预制按领域+阶段+动作机械派生（#19 R2 D3 公式），
		* 自定义取旧单 tag 为首元、空则回落「自定义」（#19 R2 D4；旧占位三件套直接丢弃）。
		*/
		function templateLabels(t) {
			const own = t.labels;
			if (Array.isArray(own) && own.length > 0) return [...own];
			if (t.builtin) {
				const derived = [
					t.domain,
					t.stage,
					...t.action || []
				].filter((x) => typeof x === "string");
				if (derived.length > 0) return derived;
			} else {
				const tag = (t.tag || "").trim();
				if (tag) return [tag];
			}
			return [LABEL_FALLBACK];
		}
		/** 标签命中（筛选共用；单选语义：包含所选标签即命中，#19 R3 D5） */
		function matchLabel(t, label) {
			return templateLabels(t).indexOf(label) >= 0;
		}
		/** 已有词（自定义标签输入的选取来源：预制 23 词 + 在用自定义词，去重保序） */
		function allKnownLabels() {
			const seen = /* @__PURE__ */ new Set();
			const out = [];
			const push = (l) => {
				if (l && !seen.has(l)) {
					seen.add(l);
					out.push(l);
				}
			};
			for (const t of PRESET_TEMPLATES) templateLabels(t).forEach(push);
			for (const t of cache.customs) templateLabels(t).forEach(push);
			return out;
		}
		/** 归一化：拆分 → 去首尾空 → 去空 → 去重（保序）。空标签与重复是自动清理项，不是错误。 */
		function normalizeLabels(input) {
			const parts = Array.isArray(input) ? input.slice() : typeof input === "string" ? input.split(LABEL_SEP) : [];
			const seen = /* @__PURE__ */ new Set();
			const out = [];
			for (const p of parts.flatMap((x) => String(x).split(LABEL_SEP))) {
				const w = p.trim();
				if (!w || seen.has(w)) continue;
				seen.add(w);
				out.push(w);
			}
			return out;
		}
		/**
		* 校验（保存时阻断并行内提示，不静默截断）：
		* 空输入 → 回落 ['自定义']（#19 R2 D4）；超长 → 阻断；超数 → 阻断。
		* #141 起不再有保留词：任何 1–10 字的词都能建（'任意' 从此是普通用户词，地图 #134 第二轮对抗结论已采纳）。
		*/
		function validateLabels(input) {
			const cleaned = normalizeLabels(input);
			if (cleaned.length === 0) return {
				ok: true,
				labels: [LABEL_FALLBACK]
			};
			for (const w of cleaned) {
				const n = labelLen(w);
				if (n < 1 || n > 10) return {
					ok: false,
					error: "labelTooLong"
				};
			}
			if (cleaned.length > 3) return {
				ok: false,
				error: "labelsTooMany"
			};
			return {
				ok: true,
				labels: cleaned
			};
		}
		const HEX_RE = /^#[0-9a-fA-F]{6}$/;
		/** sRGB 单通道线性化（WCAG 2.2 相对亮度定义里的第一步） */
		function linearize(v) {
			const s = v / 255;
			return s <= .04045 ? s / 12.92 : Math.pow((s + .055) / 1.055, 2.4);
		}
		/** 六位 hex（带 #）判定：大小写都收（存储回原样，不归一） */
		function isHexColor(v) {
			return typeof v === "string" && HEX_RE.test(v);
		}
		/** WCAG 相对亮度 L = 0.2126R + 0.7152G + 0.0722B（入参须是合法 hex） */
		function relativeLuminance(hex) {
			return .2126 * linearize(parseInt(hex.slice(1, 3), 16)) + .7152 * linearize(parseInt(hex.slice(3, 5), 16)) + .0722 * linearize(parseInt(hex.slice(5, 7), 16));
		}
		/** 可读性判据：形状合法 **且** L 落在裸 3:1 带内 */
		function isReadableInk(v) {
			if (!isHexColor(v)) return false;
			const l = relativeLuminance(v);
			return l >= .17602 && l <= .3;
		}
		/**
		* 写入口守卫：合法原样返回，非法 / 带外 / 空 ⇒ undefined（＝未选颜色）。
		* 不吸附、不补默认白、不改大小写 —— 改写用户数据是 ADR-0007 明令禁止的。
		*/
		function sanitizeInkColor(v) {
			return isReadableInk(v) ? v : void 0;
		}
		/**
		* 读侧唯一入口：模板 → 能用的颜色或 undefined。
		* 存储里可能是手改 / 外部写入的带外值，这里一律回落成「未选颜色」（跟随主题、无描边）；
		* 回落只发生在内存里，**不回写存储**。消费颜色的地方（小列表 / 大列表 / 设置页）都走这里。
		*/
		function inkColorOf(t) {
			return sanitizeInkColor(t ? t.color : void 0);
		}
		/**
		* #162 读侧唯一入口：这个模板的名字要不要描边。
		* 规则只有两条：① **只有选了颜色才有描边可言**（未选颜色恒 false —— 用户口径「不选颜色的 prompt
		* 不提供描边」）；② 存储里 `outline: false` 才是关，缺键（含 #162 之前的全部存量）＝开。
		* 只认严格的 false，`'false'` / 0 / 其它杂值一律当作开 —— 读侧不做语义猜测（与 inkColorOf 同精神）。
		*/
		function inkOutlineOf(t) {
			if (inkColorOf(t) === void 0) return false;
			return t ? t.outline !== false : true;
		}
		/** #178 R2：光标标记 —— 正文里写 {{cursor}} 表示「插入后光标停这儿」；第一个生效，其余在插入时删除。 */
		const CURSOR_MARKER = "{{cursor}}";
		/** #178 R2：剥掉正文里所有光标标记，并给出第一个标记在**剥后文本**中的偏移（插入后的光标目标）。
		*  无标记 → caret = null（插入文本与旧版逐字符一致：#181 起走单笔 insertText，光标落在插入文本之后；
		*  宿主能力不足时降级为整框 setDraft、光标置尾）。
		*  标记不参与任何展示、检索与评分；标记以外的字（含换行、空格）逐字节原样。 */
		function stripCursorMarkers(body) {
			const parts = (body == null ? "" : String(body)).split(CURSOR_MARKER);
			return {
				text: parts.join(""),
				caret: parts.length > 1 ? parts[0].length : null
			};
		}
		/** 检索串（面板搜索与 /prompt 触发源共用）：名称/英文名/正文/领域/阶段/动作/标签（旧找法不断）
		*  #178 R2：正文先剥光标标记 —— 搜索不能把 {{cursor}} 当关键词命中。 */
		function templateHaystack(t) {
			return (t.name + " " + (t.nameEn || "") + " " + stripCursorMarkers(t.body || "").text + " " + (t.domain || "") + " " + (t.stage || "") + " " + (t.action || []).join(" ") + " " + templateLabels(t).join(" ")).toLowerCase();
		}
		/**
		* #178 R1：保存路径的正文清洗 —— 只削「行首/行尾的空格与 tab」，**保留所有换行**（含正文开头/结尾的空行）。
		* 旧实现用的是 body.trim()：它会把首尾换行一并吃掉，于是「正文顶部的空行」「结尾的空行」存不下来。
		* 之所以不引入 \n 转义语言：真换行本来就能存能插，存量正文里的 C:\new、/\n/ 等字面文本不能被解码误伤
		* （见 docs/adr/0010 与 ADR-0007 的「用户数据逐字节不变」价值观）。
		*/
		function trimBodyEdges(body) {
			return (body == null ? "" : String(body)).replace(/^[ \t]+|[ \t]+$/g, "");
		}
		/** #178 R1：展示用首行 —— 先剥光标标记，再取第一个**非空**行（行首尾空白削掉）；正文以空行开头时不产生空简介。 */
		function firstLineIntro(body) {
			const lines = stripCursorMarkers(body).text.split("\n");
			for (let i = 0; i < lines.length; i++) {
				const line = lines[i].trim();
				if (line) return line;
			}
			return "";
		}
		/** #178 R1：展示用单行预览 —— 先剥光标标记，再把空白（含换行）压成单空格并削首尾；远程大卡简介与设置页展开预览用。 */
		function oneLinePreview(body) {
			return stripCursorMarkers(body).text.split(/\s+/).filter((x) => !!x).join(" ");
		}
		/** 排序（#68 决议 2026-09-15）：设置页与 /prompt 忽略置顶，只按用量计数降序 → 末键。
		*  置顶仅悬浮列表生效（见 sortedTemplatesBottomUp）。用量仅供排序，不显示数字（显示由 #69/#71 落地）。
		*  #22 决议中“设置页置顶绝对优先”一句被本票推翻；降序方向本身维持（管理面与菜单首屏例外，见 #22 Q2/Q6）。 */
		function sortedTemplates(list) {
			const usage = cache.usage;
			return [...list].sort((a, b) => {
				const d = (usage[b.id] || 0) - (usage[a.id] || 0);
				if (d !== 0) return d;
				return tieBreakOrder(a, b);
			});
		}
		/** 统一末键（#22：三面 bottom-up 共用）——置顶原始顺序（预制按 final.md 定稿顺序，自定义按 createdAt） */
		const presetOrderMap = new Map(PRESET_TEMPLATES.map((t, i) => [t.id, i]));
		function tieBreakOrder(a, b) {
			const aCustom = a;
			const bCustom = b;
			const aBuilt = !!a.builtin;
			const bBuilt = !!b.builtin;
			if (aBuilt && bBuilt) return (presetOrderMap.get(a.id) ?? 9999) - (presetOrderMap.get(b.id) ?? 9999);
			if (!aBuilt && !bBuilt) return (aCustom.createdAt || 0) - (bCustom.createdAt || 0);
			return aBuilt ? -1 : 1;
		}
		/** bottom-up 排序（#68 终式 2026-09-15）：置顶簇在底部聚拢，分区内维持 bottom-up。
		*  - 一级分区：非置顶在上、置顶在下（置顶簇整体占底部连续段，不再按用量散插）——
		*    本票推翻 #22“用量主键、置顶只做同分 tie-break”（该式导致不同用量下置顶必散）。
		*  - 二级：分区内用量升序（0→max，max 最靠底；置顶簇内最常用置顶在非常底部，
		*    非置顶中最常用紧贴置顶簇之上）。
		*  - 三级：置顶簇内同用量时按 pin 顺序（维持 #22 原式）。
		*  - 末键：预制原始顺序 / 自定义创建时间（tieBreakOrder，维持 #22 原式）。
		*  设置页与 /prompt 不走此函数（走 sortedTemplates，忽略置顶）。
		*/
		function sortedTemplatesBottomUp(list) {
			const usage = cache.usage;
			const pinned = cache.pinned;
			const isPinned = (id) => pinned.indexOf(id) >= 0;
			const pinIdx = (id) => pinned.indexOf(id);
			return [...list].sort((a, b) => {
				const ap = isPinned(a.id), bp = isPinned(b.id);
				if (ap !== bp) return ap ? 1 : -1;
				const ua = usage[a.id] || 0, ub = usage[b.id] || 0;
				if (ua !== ub) return ua - ub;
				if (ap && bp) {
					const pa = pinIdx(a.id), pb = pinIdx(b.id);
					if (pa !== pb) return pa - pb;
				}
				return tieBreakOrder(a, b);
			});
		}
		/** 置顶切换（置顶数 ≤5）；返回是否成功（超限返回 false） */
		function togglePin(id) {
			const pinned = [...cache.pinned];
			const i = pinned.indexOf(id);
			if (i >= 0) pinned.splice(i, 1);
			else if (pinned.length >= MAX_PIN) return {
				pinned,
				ok: false
			};
			else pinned.push(id);
			cache.pinned = pinned;
			notifyStore();
			persist(PINNED_URL, { ids: pinned });
			return {
				pinned: [...pinned],
				ok: true
			};
		}
		function isPinned(id) {
			return cache.pinned.indexOf(id) >= 0;
		}
		/**
		* 新增自定义模板（#23）。
		* labels 接受数组或单字符串（单字符串兼容旧调用：视为一个标签）。
		* 先归一化+校验，不合法直接抛错——面板侧已做行内校验先行，此处是契约守卫，不静默截断。
		* 落盘新形状（只写 labels，不写旧 tag 与占位三件套）。
		* #159：color 可选；未选（缺参 / 非法 / 带外）时**根本不写这个键** —— 不是写默认白。
		* #162：outline 可选；**只在「有颜色且用户关掉描边」时写 `false`**，其余一律不写键（默认态零改动）。
		*/
		function addCustom(name, labels, body, color, outline) {
			const checked = validateLabels(labels);
			if (!checked.ok) throw new Error("[dsh-prompt] invalid labels: " + checked.error);
			const t = {
				id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36),
				name,
				nameEn: "",
				labels: checked.labels,
				body,
				builtin: false,
				createdAt: Date.now()
			};
			const ink = sanitizeInkColor(color);
			if (ink !== void 0) t.color = ink;
			if (ink !== void 0 && outline === false) t.outline = false;
			cache.customs = [...cache.customs, t];
			notifyStore();
			persist(PUT_URL, { template: toHostShape(t) });
			return t;
		}
		/** 更新自定义模板（#23：labels 数组或单字符串；兼容旧 patch.tag，折算为单标签）。
		*  #159：patch.color 是写入口 —— 合法（带内六位 hex）原样落；非法 / 空 / 带外落回「未选颜色」
		*  （删键，不吸附到最近的合法色）；缺参（undefined）表示这一项不改。
		*  #162：patch.outline —— `false` 表示用户关掉描边（只在**有颜色**时落键）；`true` / 缺参一律不写键。
		*  清空颜色的同时把 `outline` 一并删掉：无颜色＝无描边，不留孤儿数据。 */
		function updateCustom(id, patch) {
			cache.customs = cache.customs.map((t) => {
				if (t.id !== id) return t;
				const next = { ...t };
				if (patch.name !== void 0) next.name = patch.name;
				const incoming = patch.labels !== void 0 ? patch.labels : patch.tag;
				if (incoming !== void 0) {
					const checked = validateLabels(incoming);
					if (!checked.ok) throw new Error("[dsh-prompt] invalid labels: " + checked.error);
					next.labels = checked.labels;
					delete next.tag;
				}
				if (patch.body !== void 0) next.body = patch.body;
				if (patch.color !== void 0) {
					const ink = sanitizeInkColor(patch.color);
					if (ink === void 0) {
						delete next.color;
						delete next.outline;
					} else next.color = ink;
				}
				if (patch.outline !== void 0) {
					const hasInk = inkColorOf(next) !== void 0;
					if (hasInk && patch.outline === false) next.outline = false;
					else if (hasInk) delete next.outline;
				}
				persist(PUT_URL, { template: toHostShape(next) });
				return next;
			});
			notifyStore();
		}
		/** 删除自定义模板（仅限 builtin=false）；返回是否成功 */
		function removeCustom(id) {
			const next = cache.customs.filter((t) => t.id !== id);
			if (next.length === cache.customs.length) return false;
			cache.customs = next;
			cache.pinned = cache.pinned.filter((p) => p !== id);
			notifyStore();
			persist(DELETE_URL, { id });
			persist(PINNED_URL, { ids: cache.pinned });
			return true;
		}
		/** 复制预制为自定义（#23：标签照搬预制派生串，最多 3 个天然合规）。
		*  #141 裁决：'（副本）' 拼进 name **落进用户数据**，一律不动 —— 它既不是铬、也不是身份键，
		*  是用户数据的一部分；要本地化只能「新建那一刻按当前语言取一次」，已存数据永不改写。
		*  #142 边缘裁决 a：grep 确认无把后缀 parse 回的代码（仅本行拼进去），故加可选 suffix 参数 ——
		*  调用方（panel handleCopy）传 tr(lang, STR.copySuffix)，缺省仍是 '（副本）'（既有调用与回归不动）；
		*  已存 name 永不改写（切语言不回写）。store 不 import i18n/locale，后缀由调用方按订阅 lang 取。 */
		function copyPresetToCustom(id, suffix) {
			const src = getPresetById(id);
			if (!src) return null;
			const tail = typeof suffix === "string" ? suffix : "（副本）";
			return addCustom(src.name + tail, templateLabels(src), src.body);
		}
		/** 记一条日志事件。出口只有一个：日志能力装进 globalThis.__dshPromptLog 的那个实例。
		*  走槽而不是 import 的原因：本仓既有回归脚本会把客户端模块逐个转译后单独 require
		*  （scripts/.rt-tmp/*.cjs），而单文件 bundle 里也没有可用的模块内 require——槽是两边都能用的唯一机制。
		*  能力缺席时是空操作，绝不因为记日志失败而影响功能。 */
		function logEvent$3(event, fields) {
			try {
				const log = globalThis.__dshPromptLog;
				if (log && typeof log.log === "function") log.log(event, fields);
			} catch (e) {}
		}
		//#endregion
		//#region src/client/panel-visibility.ts
		/**
		* 面板显隐布尔 + hover 手势标记（UI 瞬态）（#171 N6：可 import 者 —— entry-button、index、template-browser）。
		* 跑浏览器 bundle 线；禁被 src/update/host 进口（DO-NOT-IMPORT），禁跨运行时进口。
		*/
		/**
		* dsh-prompt — 面板开合状态（入口按钮 ↔ 面板共享，模块级 + 订阅）
		*/
		let panelOpen = false;
		const listeners = /* @__PURE__ */ new Set();
		let closeTimer = null;
		function isPanelOpen() {
			return panelOpen;
		}
		/**
		* #112 hover-click 同手势标记：入口按钮 hover 开窗时打点，click 凭它区分
		* “同手势跟进单击（保持开，防闪关）”与“稳态明确单击（取反，可手动关）”。
		* 读一次消费一次——第二次 click 即走取反；超窗视为稳态（过期不算同手势）；
		* 关窗即手势结束——任何关窗都清点，不留给下一次开窗（code-review Spec c1）。
		*/
		let hoverOpenedAt = 0;
		function noteHoverOpen() {
			hoverOpenedAt = Date.now();
		}
		function takeHoverOpen(graceMs) {
			if (hoverOpenedAt === 0) return false;
			const age = Date.now() - hoverOpenedAt;
			hoverOpenedAt = 0;
			return age <= graceMs;
		}
		function setPanelOpen(v) {
			if (panelOpen !== v) {
				panelOpen = v;
				if (!v) hoverOpenedAt = 0;
				listeners.forEach((fn) => {
					try {
						fn(v);
					} catch (e) {}
				});
			}
		}
		/** 面板 hover 自动关窗在弹窗打开期间应抑制（#14 回归） */
		let hoverCloseSuppressed = false;
		function setHoverCloseSuppressed(v) {
			hoverCloseSuppressed = v;
			if (v && closeTimer !== null) {
				clearTimeout(closeTimer);
				closeTimer = null;
			}
		}
		/**
		* #179 触发方式（全局设置，缺省=悬浮触发）：true=悬浮开/离开延迟关（#12 既定行为，一字不动）；
		* false=仅点击触发 —— 入口 onMouseEnter 不再开窗，且所有 hover 排关失效
		* （四条排关位：入口 leave / 根节点 leave / 远程根 leave / #14 补关），只保留显式关闭。
		* 本文件仍是纯 UI 瞬态位：值由 index.ts 从 template-library 的 host 快照读入后同步过来，
		* 不在 panel-visibility 里 import store（保住 #171 N6 的 import 边界）。
		*/
		let hoverTriggerEnabled = true;
		function isHoverTriggerEnabled() {
			return hoverTriggerEnabled;
		}
		function setHoverTriggerEnabled(on) {
			const next = on !== false;
			if (hoverTriggerEnabled === next) return;
			hoverTriggerEnabled = next;
			if (!next) cancelPanelClose();
		}
		/** hover 离开后延迟关窗（短暂计时，防止从按钮移动到列表之间的误关） */
		function schedulePanelClose(ms) {
			if (!hoverTriggerEnabled) return;
			if (hoverCloseSuppressed) return;
			if (closeTimer !== null) clearTimeout(closeTimer);
			closeTimer = setTimeout(() => setPanelOpen(false), ms);
		}
		/** 取消待执行的延迟关窗（鼠标进入列表/按钮时调用） */
		function cancelPanelClose() {
			if (closeTimer !== null) {
				clearTimeout(closeTimer);
				closeTimer = null;
			}
		}
		function onPanelOpen(fn) {
			listeners.add(fn);
			return () => {
				listeners.delete(fn);
			};
		}
		//#endregion
		//#region src/client/locale.ts
		/**
		* 归一语言标签：zh* → zh；形如 BCP47 的已知非中文标签 → en（与 dsh-plugin-update 同构）；
		* 空/垃圾/非字符串 → def。大小写不敏感，下划线视作横线。
		* 非 BCP47 垃圾（如 '123'）→def（旧 getLang 会落 en，此处有意收敛到 zh，与 update 包同构）。
		*/
		function normalizeLangTag(tag, def = "zh") {
			if (typeof tag !== "string") return def;
			const s = tag.trim().toLowerCase().replace(/_/g, "-");
			if (!s) return def;
			if (s === "zh" || s.startsWith("zh-")) return "zh";
			if (s === "en" || s.startsWith("en-")) return "en";
			if (/^[a-z]{2,3}(-[a-z0-9]+)*$/.test(s)) return "en";
			return def;
		}
		/** 读 html[lang]；缺席/异常回 null（只读，永不写）。 */
		function readDocumentLang() {
			try {
				const v = globalThis.document?.documentElement?.lang;
				return typeof v === "string" && v.trim() ? v : null;
			} catch (e) {
				return null;
			}
		}
		/** 读 navigator.languages（逐条过滤）＋ navigator.language；缺席/异常回空数组。 */
		function readNavigatorLangs() {
			try {
				const nav = globalThis.navigator;
				if (!nav) return [];
				const out = [];
				const list = nav.languages;
				if (Array.isArray(list)) {
					for (const c of list) if (typeof c === "string" && c.trim()) out.push(c);
				}
				if (typeof nav.language === "string" && nav.language.trim()) out.push(nav.language);
				return out;
			} catch (e) {
				return [];
			}
		}
		/**
		* 解出当前语言。纯函数（只读全局信号），无信号/任何异常落默认（默认 zh 保历史行为）。
		* 不传 override 时，已安装的宿主服务适配器即为隐式覆盖（宿主快照比 DOM 更新鲜，见 research §5）。
		*/
		function resolveLocale(override, def = "zh") {
			const src = override != null ? override : service || void 0;
			if (src != null) {
				if (typeof src === "object") try {
					const fn = src.getActive;
					if (typeof fn === "function") {
						const v = fn.call(src);
						if (typeof v === "string" && v.trim()) return normalizeLangTag(v, def);
					}
				} catch (e) {}
				else if (typeof src === "string" && src.trim()) return normalizeLangTag(src, def);
			}
			const docLang = readDocumentLang();
			if (docLang !== null) return normalizeLangTag(docLang, def);
			const navs = readNavigatorLangs();
			if (navs.length) return normalizeLangTag(navs[0], def);
			return def;
		}
		/** 宿主语言面适配器（installLocaleService 装入）；未安装即 null。 */
		let service = null;
		/** 宿主服务订阅（全模块至多一个）；无面在册时释放。 */
		let serviceUnsub = null;
		/** html[lang] 观察者（全模块至多一个）；最后一个面退订即断开。 */
		let observer = null;
		const entries = /* @__PURE__ */ new Set();
		/** 把新值投给所有变了的订阅者：先全部算出，再逐个投（某个面抛错不拖垮其余面）。 */
		function notifyAll() {
			const pending = [];
			for (const e of [...entries]) {
				let next;
				try {
					next = resolveLocale();
				} catch (err) {
					continue;
				}
				if (next !== e.last) pending.push([e, next]);
			}
			for (const [e, next] of pending) {
				e.last = next;
				try {
					e.cb(next);
				} catch (err) {}
			}
		}
		function ensureObserver() {
			if (observer) return;
			try {
				const g = globalThis;
				const docEl = g.document?.documentElement;
				const MO = g.MutationObserver;
				if (!docEl || typeof MO !== "function") return;
				const obs = new MO(() => notifyAll());
				obs.observe(docEl, {
					attributes: true,
					attributeFilter: ["lang"]
				});
				observer = obs;
			} catch (e) {
				observer = null;
			}
		}
		function releaseObserver() {
			try {
				if (observer && typeof observer.disconnect === "function") observer.disconnect();
			} catch (e) {}
			observer = null;
		}
		function ensureServiceSub() {
			if (serviceUnsub || !service) return;
			try {
				const fn = service.subscribe;
				if (typeof fn !== "function") return;
				const un = fn.call(service, () => notifyAll());
				serviceUnsub = typeof un === "function" ? un : null;
			} catch (e) {
				serviceUnsub = null;
			}
		}
		function releaseServiceSub() {
			try {
				if (typeof serviceUnsub === "function") serviceUnsub();
			} catch (e) {}
			serviceUnsub = null;
		}
		/**
		* 订阅语言变化：html[lang] 变（兜底，永远在册）或宿主服务发布时投递新语言。
		* 模块级单例 —— 多个面共用一个观察者与一个服务订阅，不是每面一套。
		* 返回 unsubscribe：退订该面；最后一个面退订时断开观察者与服务订阅（无泄漏）。
		* 无 DOM / 无宿主面的环境安全降级：只记回调、永不触发，不抛。
		*/
		function subscribeLocale(cb) {
			if (typeof cb !== "function") return () => void 0;
			const entry = {
				cb,
				last: resolveLocale()
			};
			entries.add(entry);
			ensureObserver();
			ensureServiceSub();
			let done = false;
			return () => {
				if (done) return;
				done = true;
				entries.delete(entry);
				if (entries.size === 0) {
					releaseObserver();
					releaseServiceSub();
				}
			};
		}
		/**
		* 装上宿主语言面适配器（index.ts 把 ctx.get('locale') 包成 { getActive, subscribe } 后调用）。
		* 有面在册才真的订它（无面时零订阅）。返回卸载函数：摘服务并回落 html[lang]，供 ctx.effect 收尾。
		*/
		function installLocaleService(next) {
			releaseServiceSub();
			const installed = next && typeof next === "object" ? next : null;
			service = installed;
			if (installed && entries.size > 0) ensureServiceSub();
			notifyAll();
			return () => {
				if (service !== installed) return;
				service = null;
				releaseServiceSub();
				notifyAll();
			};
		}
		//#endregion
		//#region src/client/strings.ts
		/**
		* 双语词表 STR/tr（Strings，解析已收口 locale）（#171 N6：可 import 者 —— entry-button、index、label-identity、settings-page、template-browser）。
		* 跑浏览器 bundle 线；禁被 src/update/host 进口（DO-NOT-IMPORT），禁跨运行时进口。
		*/
		/**
		* dsh-prompt — 双语词表与兼容入口（中文为主，html[lang] 跟随）
		*
		* #137 起语言解析与订阅收口在 ./locale（normalizeLangTag / resolveLocale / subscribeLocale）；
		* 本模块只留词表面（STR / tr）与 getLang 兼容薄壳 —— 新代码请直接用 ./locale，
		* 不要经这个历史入口（它保留只是为了不动既有调用点的表面签名）。
		*/
		/** @deprecated #137：兼容薄壳，内部走 resolveLocale（签名与默认值 zh 不变）。新代码用 ./locale 的 resolveLocale。 */
		function getLang() {
			return resolveLocale();
		}
		function tr(lang, m) {
			return lang === "zh" ? m.zh : m.en;
		}
		const STR = {
			panelTitle: {
				zh: "Prompt",
				en: "Prompt"
			},
			templatesToggleHint: {
				zh: "点击展开/收起模板列表",
				en: "Click to expand or collapse the template list"
			},
			sectionName: {
				zh: "提示词",
				en: "Prompt"
			},
			entryBtn: {
				zh: "Prompt",
				en: "Prompt"
			},
			add: {
				zh: "新增自定义模板",
				en: "Add custom template"
			},
			addShort: {
				zh: "新增",
				en: "Add"
			},
			searchPh: {
				zh: "搜索模板…",
				en: "Search templates…"
			},
			tabAll: {
				zh: "全部",
				en: "All"
			},
			tabBefore: {
				zh: "执行前",
				en: "Before"
			},
			tabDuring: {
				zh: "执行中",
				en: "During"
			},
			tabAfter: {
				zh: "执行后",
				en: "After"
			},
			tabCustom: {
				zh: "自定义",
				en: "Custom"
			},
			domainAll: {
				zh: "全领域",
				en: "All domains"
			},
			presetCount: {
				zh: "预制",
				en: "Preset"
			},
			scopePreset: {
				zh: "预制",
				en: "Preset"
			},
			showPreset: {
				zh: "展示预制模板",
				en: "Show presets"
			},
			hidePreset: {
				zh: "屏蔽预制模板",
				en: "Hide presets"
			},
			hidePresetToggle: {
				zh: "屏蔽预制模板",
				en: "Hide preset templates"
			},
			hidePresetHint: {
				zh: "打开后列表与标签云不再展示预制模板",
				en: "When on, preset templates are hidden from the list and label cloud"
			},
			triggerRowLabel: {
				zh: "触发方式",
				en: "Trigger mode"
			},
			switchToClick: {
				zh: "点击触发",
				en: "Click to open"
			},
			switchToHover: {
				zh: "悬浮触发",
				en: "Hover to open"
			},
			triggerNowHover: {
				zh: "当前：悬浮触发",
				en: "Hover now"
			},
			triggerNowClick: {
				zh: "当前：点击触发",
				en: "Click now"
			},
			triggerTitleHover: {
				zh: "当前：悬浮触发，点击切换为点击触发",
				en: "Now hover-to-open; click to switch to click-to-open"
			},
			triggerTitleClick: {
				zh: "当前：点击触发，点击切换为悬浮触发",
				en: "Now click-to-open; click to switch to hover-to-open"
			},
			triggerHint: {
				zh: "缺省悬浮即开；切到点击触发后，鼠标划过不再闪烁，只有点击才开。",
				en: "Hover opens the menu by default. With click-to-open, only a click opens it — an accidental pointer pass no longer flickers."
			},
			customCount: {
				zh: "自定义",
				en: "Custom"
			},
			labelFallback: {
				zh: "自定义",
				en: "Custom"
			},
			copySuffix: {
				zh: "（副本）",
				en: " (copy)"
			},
			goSettings: {
				zh: "设置 → 模板管理",
				en: "Settings → Templates"
			},
			goSettingsShort: {
				zh: "模板管理",
				en: "Templates"
			},
			goSettingsFail: {
				zh: "没打开设置：走 ⚙ → 提示词",
				en: "Settings not opened: use ⚙ → Prompt"
			},
			edit: {
				zh: "编辑",
				en: "Edit"
			},
			del: {
				zh: "删除",
				en: "Delete"
			},
			copy: {
				zh: "复制",
				en: "Copy"
			},
			pin: {
				zh: "置顶/取消置顶",
				en: "Pin/Unpin"
			},
			noMatch: {
				zh: "无匹配模板",
				en: "No matching templates"
			},
			addTitle: {
				zh: "新增自定义模板",
				en: "Add custom template"
			},
			editTitle: {
				zh: "编辑自定义模板",
				en: "Edit custom template"
			},
			namePh: {
				zh: "模板名称",
				en: "Template name"
			},
			colorLabel: {
				zh: "文字颜色",
				en: "Text color"
			},
			colorDefault: {
				zh: "默认（跟随主题，无描边）",
				en: "Default (follows theme, no outline)"
			},
			colorHue: {
				zh: "色相",
				en: "Hue"
			},
			colorShade: {
				zh: "灰掉的格子看不清，不能选",
				en: "greyed cells are unreadable and cannot be picked"
			},
			colorHexPh: {
				zh: "或输入十六进制色值（#rrggbb）",
				en: "Or enter a hex value (#rrggbb)"
			},
			colorOutOfBand: {
				zh: "该颜色在深色或浅色主题下对比度不足，请换一档深浅。",
				en: "This color lacks contrast in one theme — pick another shade."
			},
			colorField: {
				zh: "文字颜色",
				en: "Text color"
			},
			colorDefaultShort: {
				zh: "默认",
				en: "Default"
			},
			colorPreview: {
				zh: "预览",
				en: "Preview"
			},
			colorPreviewSample: {
				zh: "模板名字长这样",
				en: "Your template name"
			},
			colorDone: {
				zh: "完成",
				en: "Done"
			},
			colorOutline: {
				zh: "文字描边",
				en: "Text outline"
			},
			colorWallHint: {
				zh: "所列颜色均通过深色与浅色主题的可读性校验，可直接点选。",
				en: "All colors shown are verified for readability in both dark and light themes."
			},
			labelsPh: {
				zh: "添加标签（逗号/空格/顿号分隔，回车确认）",
				en: "Add labels (comma/space separated, Enter to confirm)"
			},
			labelsHint: {
				zh: "最多 3 个，每条 1–10 字；可从已有词里选，也可新造",
				en: "At most 3 labels, 1–10 chars each; pick existing or invent new"
			},
			labelsTooMany: {
				zh: "最多 3 个标签",
				en: "At most 3 labels"
			},
			labelTooLong: {
				zh: "每条标签 1–10 字",
				en: "Each label 1–10 chars"
			},
			removeLabel: {
				zh: "移除标签",
				en: "Remove label"
			},
			labelPicker: {
				zh: "标签选择",
				en: "Pick tags"
			},
			labelDone: {
				zh: "完成",
				en: "Done"
			},
			bodyPh: {
				zh: "Prompt 正文（≤10000 字）",
				en: "Prompt body (≤10000 chars)"
			},
			bodyHint: {
				zh: "换行会原样保留（包括开头和结尾的空行，只忽略首尾空格与制表符）。把 {{cursor}} 放进正文，插入后光标会停在那儿；只认第一个，其余会被删掉。",
				en: "Line breaks are kept exactly as written — including blank lines at the start or end; only edge spaces and tabs are ignored. Put {{cursor}} in the body and the caret lands there after inserting; only the first one counts, the rest are removed."
			},
			cancel: {
				zh: "取消",
				en: "Cancel"
			},
			save: {
				zh: "保存",
				en: "Save"
			},
			addOk: {
				zh: "添加",
				en: "Add"
			},
			nameRequired: {
				zh: "名称必填",
				en: "Name is required"
			},
			bodyTooLong: {
				zh: "正文超过 10000 字上限",
				en: "Body exceeds 10000 chars"
			},
			delTitle: {
				zh: "删除确认",
				en: "Confirm delete"
			},
			delMsg: {
				zh: "确定删除自定义模板",
				en: "Delete custom template"
			},
			nameQuote: {
				zh: "「{name}」",
				en: "“{name}”"
			},
			delUnrecover: {
				zh: "此操作不可撤销。",
				en: "This cannot be undone."
			},
			delOk: {
				zh: "删除",
				en: "Delete"
			},
			pinFull: {
				zh: "置顶已达上限（5 个）",
				en: "Pin limit reached (5)"
			},
			insertHint: {
				zh: "点击即插入",
				en: "Click to insert"
			},
			usageTitle: {
				zh: "已使用 {n} 次",
				en: "Used {n} times"
			},
			rowExpandHint: {
				zh: "点击展开/收起简介",
				en: "Click to expand or collapse the summary"
			},
			close: {
				zh: "关闭",
				en: "Close"
			},
			plusGlyph: {
				zh: "＋",
				en: "+"
			},
			smartToggle: {
				zh: "智能模式悬浮卡（输入匹配时推荐模板；默认关）",
				en: "Smart card (recommends templates while typing; off by default)"
			},
			smartToggleHint: {
				zh: "默认关；打开后仅在输入匹配时出卡",
				en: "Off by default; when on, the card appears on match"
			},
			smartDot: {
				zh: "智能模式 · 拖动调整位置；输入匹配时出卡",
				en: "Smart mode · drag to move; card appears on match"
			},
			smartTitle: {
				zh: "智能推荐",
				en: "Smart suggest"
			},
			smartHint: {
				zh: "点击即填入",
				en: "Click to insert"
			},
			smartFill: {
				zh: "点击填入",
				en: "Insert"
			},
			smartDismiss: {
				zh: "收起（继续输入可再次出现）",
				en: "Dismiss (reappears as you type)"
			},
			smartRecent: {
				zh: "最近使用",
				en: "Recently used"
			},
			smartCommon: {
				zh: "常用模板",
				en: "Common templates"
			},
			smartCommonSuffix: {
				zh: "·常用",
				en: "·Common"
			},
			smartScoreSuffix: {
				zh: "·分{n}",
				en: "·Score {n}"
			},
			gitHubRepo: {
				zh: "GitHub 仓库",
				en: "GitHub repo"
			},
			feedback: {
				zh: "反馈故障",
				en: "Report issue"
			},
			starTip: {
				zh: "你的 ⭐是我夜空中最亮的星。",
				en: "Your ⭐ is the brightest star in my night sky."
			},
			feedbackTip: {
				zh: "提交反馈、建议和意见🌹",
				en: "Feedback, suggestions and ideas — all welcome 🌹"
			},
			logToggle: {
				zh: "调试日志",
				en: "Debug log"
			},
			logToggleHint: {
				zh: "关闭只停信息与调试两级，错误与告警始终记录。",
				en: "Off stops only info and debug; errors and warnings are always recorded."
			},
			logGroup: {
				zh: "诊断日志",
				en: "Diagnostics"
			},
			logWhere: {
				zh: "落点：~/.dsh/logs/dsh-prompt/",
				en: "Location: ~/.dsh/logs/dsh-prompt/"
			},
			smartGroup: {
				zh: "智能推荐",
				en: "Smart suggestions"
			},
			remoteGroup: {
				zh: "远程模式-配合网易UU远程等手机App",
				en: "Remote mode"
			},
			remoteToggle: {
				zh: "远程模式-配合网易UU远程等手机App",
				en: "Remote mode"
			},
			remoteSize: {
				zh: "大小",
				en: "Size"
			},
			remoteSizeMin: {
				zh: "1档",
				en: "1"
			},
			remoteSizeMax: {
				zh: "10档",
				en: "10"
			},
			remoteSizeValue: {
				zh: "{n}档·{p}%",
				en: "{n} · {p}%"
			},
			remotePersistFail: {
				zh: "持久化失败：本次选择当次有效，下次恢复默认并请重试。",
				en: "Persist failed: this choice works for now, defaults return next time — please retry."
			},
			remoteOrientation: {
				zh: "方向偏好",
				en: "Orientation"
			},
			remoteOrientationHint: {
				zh: "自动跟整机方向，无桥时跟视口；锁定先切整机方向，失败只锁自家布局。",
				en: "Auto follows the system display, falling back to viewport without a bridge; a lock tries the system display first, falling back to our own layout."
			},
			remoteOrientationAuto: {
				zh: "自动",
				en: "Auto"
			},
			remoteOrientationLandscape: {
				zh: "横屏",
				en: "Landscape"
			},
			remoteOrientationPortrait: {
				zh: "竖屏",
				en: "Portrait"
			},
			remoteOrientationBusy: {
				zh: "正在切换整机方向…",
				en: "Switching system orientation…"
			},
			remoteOrientationOsFail: {
				zh: "整机未改变，已锁定自家布局（原因：{code}）。",
				en: "System display unchanged; own layout locked (reason: {code})."
			},
			remoteNeedOn: {
				zh: "需先开启远程模式",
				en: "Turn on remote mode first"
			},
			remoteEffectiveNow: {
				zh: "当前：{orient}（{source}）",
				en: "Now: {orient} ({source})"
			},
			remoteSourceSystem: {
				zh: "整机",
				en: "system display"
			},
			remoteSourceViewport: {
				zh: "视口",
				en: "viewport"
			},
			remoteLockedOrientation: {
				zh: "锁定为{orient}",
				en: "Locked to {orient}"
			},
			remoteDensity: {
				zh: "宫格密度",
				en: "Grid density"
			},
			remoteDensityA: {
				zh: "12宫格",
				en: "12"
			},
			remoteDensityB: {
				zh: "8宫格",
				en: "8 large"
			},
			remoteHostPending: {
				zh: "整机待宿主",
				en: "Waiting on host"
			},
			remoteSystemOrientation: {
				zh: "整机跟手转（需宿主 H1）",
				en: "Rotate whole system (needs host H1)"
			},
			remoteSystemOrientationHint: {
				zh: "宿主支持时一键切外部系统横竖屏；缺席只灰这一行，总闸照常可用。",
				en: "One tap rotates the outside system when the host supports it; when absent only this row is greyed and the master switch still works."
			},
			remoteSystemFont: {
				zh: "整机字号跟随（需宿主 H2）",
				en: "System font follow (needs host H2)"
			},
			remoteSystemFontHint: {
				zh: "宿主支持时整机字号一起走；缺席先放大自家面并明示。",
				en: "The whole system follows when the host supports it; when absent our own surface still enlarges."
			},
			remoteConfigKey: {
				zh: "远程设置",
				en: "Remote settings"
			},
			remoteConfigKeyFallbackHint: {
				zh: "打开设置页远程段",
				en: "Opens the settings remote section"
			},
			sidebarExpand: {
				zh: "展开右侧边栏",
				en: "Expand right sidebar"
			},
			sidebarCollapse: {
				zh: "折叠右侧边栏",
				en: "Collapse right sidebar"
			},
			dockCollapse: {
				zh: "收起工具条",
				en: "Collapse toolbar"
			},
			dockExpand: {
				zh: "展开工具条",
				en: "Expand toolbar"
			},
			workspaceLeftExpand: {
				zh: "展开左侧工作区",
				en: "Expand left workspace"
			},
			workspaceLeftCollapse: {
				zh: "折叠左侧工作区",
				en: "Collapse left workspace"
			},
			workspacePicker: {
				zh: "选择会话",
				en: "Pick session"
			},
			pickerSearch: {
				zh: "搜索：标题 + 工作区名…",
				en: "Search: title + workspace…"
			},
			pickerLoading: {
				zh: "加载中…",
				en: "Loading…"
			},
			pickerCancel: {
				zh: "取消等待",
				en: "Cancel"
			},
			pickerRetry: {
				zh: "整面重试",
				en: "Retry"
			},
			pickerEmpty: {
				zh: "真无会话：当前没有任何可用会话",
				en: "No sessions available"
			},
			pickerEmptySearch: {
				zh: "搜无结果：换个关键词（不回退全量）",
				en: "No matches — try another keyword"
			},
			pickerProbeFail: {
				zh: "探测缺席：宿主机会面不可用，原地重试",
				en: "Host surface unavailable — retry here"
			},
			pickerSwitchFail: {
				zh: "切换失败：留屏，可原地重试",
				en: "Switch failed — retry here"
			},
			pickerSwitchFailBadge: {
				zh: "切换失败",
				en: "Failed"
			},
			pickerSwitching: {
				zh: "正在切换",
				en: "Switching"
			},
			pickerCurrent: {
				zh: "当前",
				en: "Current"
			},
			pickerBlank: {
				zh: "空白",
				en: "Blank"
			},
			pickerUntitled: {
				zh: "（空白会话）",
				en: "(Blank session)"
			},
			pickerUngrouped: {
				zh: "未归属",
				en: "Ungrouped"
			},
			pickerUnassignedShort: {
				zh: "散",
				en: "misc"
			},
			pickerWorkspaces: {
				zh: "工作区",
				en: "Workspaces"
			},
			pickerSessions: {
				zh: "会话",
				en: "Sessions"
			},
			pickerPrev: {
				zh: "上一页",
				en: "Previous"
			},
			pickerNext: {
				zh: "下一页",
				en: "Next"
			},
			pickerOpBar: {
				zh: "翻页与关闭",
				en: "Paging and close"
			},
			logExport: {
				zh: "导出日志",
				en: "Export log"
			},
			logCopyPath: {
				zh: "复制路径",
				en: "Copy path"
			},
			logClear: {
				zh: "清空日志",
				en: "Clear log"
			},
			logClearConfirm: {
				zh: "确认清空",
				en: "Confirm clear"
			},
			logClearAsk: {
				zh: "再点一次「确认清空」会删掉今天以前的日志文件（正在排查的证据也会一起删掉）。",
				en: "Click \"Confirm clear\" again to delete log files from before today — including any evidence you are collecting."
			},
			logSwitchOn: {
				zh: "日志已开启（信息与调试也会记录）。",
				en: "Logging enabled (info and debug are recorded too)."
			},
			logSwitchOff: {
				zh: "日志已关闭：错误、告警与关键轨迹（启动、面板打开等）仍会记录。",
				en: "Logging disabled: errors, warnings and key traces (startup, panel open, …) are still recorded."
			},
			logSwitchFail: {
				zh: "开关未保存，仍按原值：",
				en: "Switch not saved, previous value kept: "
			},
			logExportSaved: {
				zh: "已导出到下载目录：",
				en: "Exported to your downloads: "
			},
			logExportDownloadBlocked: {
				zh: "浏览器拦下了下载，请改用「复制正文」：",
				en: "The browser blocked the download — use \"Copy text\" instead: "
			},
			logExportEmpty: {
				zh: "当天还没有日志文件（开关关闭时只有错误、告警与关键轨迹会落盘）。",
				en: "No log file for today yet (with the switch off, only errors, warnings and key traces are written)."
			},
			logExportFail: {
				zh: "导出失败：",
				en: "Export failed: "
			},
			logPathCopied: {
				zh: "已复制日志文件路径：",
				en: "Log file path copied: "
			},
			logPathFail: {
				zh: "拿不到日志路径，请改用「导出日志」。",
				en: "Could not resolve the log path — use \"Export log\" instead."
			},
			logClearOk: {
				zh: "已删除历史日志",
				en: "Deleted past log files: "
			},
			logClearNone: {
				zh: "没有可删的历史日志（今天这一份会保留）。",
				en: "No past log files to delete (today's file is kept)."
			},
			logClearFail: {
				zh: "清空失败，请稍后再试。",
				en: "Clear failed, please try again."
			},
			logWorking: {
				zh: "处理中…",
				en: "Working…"
			},
			logDropped: {
				zh: "日志管道已丢弃条数：",
				en: "Entries dropped by the log pipeline: "
			},
			logUnavailable: {
				zh: "日志能力当前不可用（宿主未接通）。",
				en: "Logging is currently unavailable (host not reachable)."
			},
			logBytes: {
				zh: "字节",
				en: "bytes"
			},
			bytesParen: {
				zh: "（{v}）",
				en: "({v})"
			},
			logFiles: {
				zh: "个文件",
				en: "file(s)"
			},
			logReasonHost: {
				zh: "宿主不可达",
				en: "host unreachable"
			},
			logReasonRejected: {
				zh: "宿主拒绝写入",
				en: "host rejected the write"
			},
			logReasonTimeout: {
				zh: "宿主超时未应答",
				en: "host timed out"
			},
			logReasonStale: {
				zh: "已有更新的开关操作，本次作废",
				en: "a newer switch action superseded this one"
			},
			logReasonOther: {
				zh: "未知原因",
				en: "unknown reason"
			},
			remoteInputKey: {
				zh: "遥控输入（实时镜子）",
				en: "Remote input (live mirror)"
			},
			remoteInputTitle: {
				zh: "✎ 遥控输入",
				en: "✎ Remote input"
			},
			remoteInputSub: {
				zh: "实时镜子 · 自动同步当前会话草稿",
				en: "Live mirror · auto-syncs current draft"
			},
			remoteInputPh: {
				zh: "在此输入…自动同步到当前会话输入框（去抖串行 setDraft）",
				en: "Type here… auto-syncs to current input (debounced serial setDraft)"
			},
			remoteInputSend: {
				zh: "➤ 发送（禁用）",
				en: "➤ Send (disabled)"
			},
			remoteInputSendTitle: {
				zh: "宿主未给提交面",
				en: "No host submit surface"
			},
			remoteInputExplicitMain: {
				zh: "草稿已同步，去大屏那头发起发送",
				en: "Draft synced — send from the big screen"
			},
			remoteInputExplicitSub: {
				zh: "宿主未提供提交面，此键恒禁用、绝不伪造回车。",
				en: "No host submit surface; this key stays disabled, never fakes Enter."
			},
			remoteInputStale: {
				zh: "会话已切换，本框已停写（防串写），请重开。",
				en: "Session switched; writes paused to avoid cross-talk. Reopen."
			},
			remoteInputMeta: {
				zh: "实时镜子 · 去抖300ms串行 · session校验 · 组词中延迟",
				en: "Live mirror · 300ms debounced serial · session check · IME deferred"
			},
			remoteInputChars: {
				zh: "{n}字",
				en: "{n} chars"
			},
			remoteModelKey: {
				zh: "模型切换（休眠中）",
				en: "Model switch (dormant)"
			},
			remoteModelTitle: {
				zh: "▤ 模型切换",
				en: "▤ Model switch"
			},
			remoteModelEmpty: {
				zh: "宿主暂无模型面（首次出现会提示一次）",
				en: "No host model surface yet (first appearance shows once)"
			}
		};
		const SCOPE_PRESET = "preset";
		const SCOPE_CUSTOM = "custom";
		/** 别名表：键 = 全小写的读入形（查表时对 readForm 结果再 .toLowerCase()）；值 = 规范身份。 */
		const SCOPE_ALIASES = {
			all: "all",
			"全部": "all",
			preset: SCOPE_PRESET,
			"预置": SCOPE_PRESET,
			"预制": SCOPE_PRESET,
			custom: SCOPE_CUSTOM,
			"自定义": SCOPE_CUSTOM
		};
		/** 读入形：非串 → ''；全角空格/不换行空格压半角 → trim（保大小写；大小写不敏感仅用于别名查表时的二次小写）。 */
		function readForm(raw) {
			if (typeof raw !== "string") return "";
			return raw.replace(/[\u3000\u00A0]/g, " ").trim();
		}
		/**
		* 键读入（通用）：别名（查表大小写不敏感）→ 范围身份；其余非空串 → 用户词身份（trim 后原文，保大小写）；
		* 空/垃圾 → null。**不拒绝建词**：任何非空词都合法。
		* 用户词身份=trim 后原文（保大小写）；大小写不敏感仅用于范围别名查表；
		* P1 身份直存必须用本函数，禁止另起小写归一。
		*/
		function normalizeKey(raw) {
			const s = readForm(raw);
			if (!s) return null;
			const hit = SCOPE_ALIASES[s.toLowerCase()];
			return hit === void 0 ? s : hit;
		}
		/** 范围选中态（范围钮点击的产物）。 */
		function scopeSelection(key) {
			return {
				kind: "scope",
				key
			};
		}
		/** 用户词选中态（行动云里那个词，原文即身份）。 */
		function wordSelection(word) {
			return {
				kind: "word",
				word
			};
		}
		/** 无选择 = null，或范围 'all'（#70：'全部' 归一到 null，两种写法同一态）。 */
		function isNoFilter(sel) {
			if (sel === null || sel === void 0) return true;
			return sel.kind === "scope" && sel.key === "all";
		}
		/** 范围钮选中态：'all' 钮 = 无选择态；'preset'/'custom' 钮 = 同身份即选中。 */
		function selectionActive(sel, key) {
			if (key === "all") return isNoFilter(sel);
			if (!sel || sel.kind !== "scope") return false;
			return sel.key === key;
		}
		/** 用户词选中态：同词即选中（原文逐字比对）。 */
		function wordActive(sel, word) {
			return !!sel && sel.kind === "word" && sel.word === word;
		}
		/** 点范围钮：'all' 恒归一到 null；点已选项回 null（toggle）；点他项切过去。 */
		function toggleScope(sel, key) {
			if (key === "all") return null;
			return selectionActive(sel, key) ? null : scopeSelection(key);
		}
		/** 点行动词：点已选项回 null（toggle）；否则切到该词身份。 */
		function toggleWord(sel, word) {
			return wordActive(sel, word) ? null : wordSelection(word);
		}
		/**
		* 存量中文值的读侧适配器（#134 v3：具名 CanonicalKey，不用无名映射）。
		* 只做 trim + 别名查表（大小写不敏感）+ 「预置/预制」别名（外加 '自定义'→'custom' 这类范围身份）；
		* 不做迁移写 —— 存储里的 '自定义' 读成身份 'custom'，写回去仍是 '自定义'（写侧根本拿不到旧拼写）。
		* P0 生产未接线（故意）：scope 不持久化、标签不归一；P1 身份直存时由存储层调用 toCanonical/toStorage，本票仅钉住契约。
		*/
		const LegacyChineseStorageAdapter = {
			toCanonical: normalizeKey,
			toStorage(key) {
				return key;
			}
		};
		/**
		* 行动云/远程标签域的**去留词存量拼写**（与改前那份表逐字一致）。
		* 'all' 是非标签哨兵；'自定义' 是空标签回落词（store.LABEL_FALLBACK）在数据里的写法；
		* 其余 7 词是领域/阶段数据词。**比对一律用拼写**（数据词不归一，见模块头注释）。
		*/
		const EXCLUDED_LABEL_WORDS = [
			"all",
			"思考框架",
			"学习",
			"工程",
			"执行",
			"执行前",
			"执行中",
			"执行后",
			"自定义"
		];
		EXCLUDED_LABEL_WORDS.map((w) => LegacyChineseStorageAdapter.toCanonical(w));
		/** 云/远程标签域去留判定：数据词**原文**命中存量拼写表即出局（不归一，语义逐字不动）。 */
		function isExcludedLabel(word) {
			return EXCLUDED_LABEL_WORDS.indexOf(word) >= 0;
		}
		/**
		* 预制词英译表（#145）：预制模板派生标签（4 领域 + 3 阶段 + 16 行动词）的**显示形**。
		*
		* 边界（与 ADR-0006 §1 同一套身份-显示分离）：
		*   · 只翻**预制词**（词表由本仓拥有）；**用户词永不翻**（原文即身份，folksonomy 不进词表）；
		*   · 本表只服务显示位，逻辑位（matchLabel / isExcludedLabel / 评分 / 落盘）继续用中文原文；
		*   · 表里没有的原样返回 —— 新增预制词忘了登记时，表现为"少翻一个词"，而不是把用户词翻错。
		* 条目选择按"云行胶囊不加宽太多"取舍：优先短词（如 归因→Attribution、固化→Freeze）。
		*/
		const PRESET_WORD_EN = {
			"思考框架": "Thinking",
			"学习": "Learning",
			"工程": "Engineering",
			"执行": "Execution",
			"执行前": "Before",
			"执行中": "During",
			"执行后": "After",
			"拆解": "Decompose",
			"检验": "Verify",
			"归因": "Attribution",
			"决策": "Decide",
			"理解": "Understand",
			"路线": "Roadmap",
			"概念": "Concepts",
			"考验": "Quiz",
			"审查": "Review",
			"测试": "Test",
			"重构": "Refactor",
			"解读": "Explain",
			"启动": "Kickoff",
			"固化": "Freeze",
			"记录": "Log",
			"复盘": "Retrospect"
		};
		/** 单个数据词的显示形：en 且命中预制词表 → 英文；其余（zh / 用户词 / 表外词）→ 原文原样。 */
		function displayWord(word, lang) {
			if (lang !== "en") return word;
			const hit = PRESET_WORD_EN[word];
			return hit === void 0 ? word : hit;
		}
		/**
		* #142 回落词显示映射 + #145 预制词英译（只读展示位专用，逻辑位一律不用）。
		* templateLabels(t) 里**全等** LABEL_FALLBACK（'自定义'，===，大小写敏感）的段换成 tr(lang, STR.labelFallback)；
		* 预制词段走 displayWord；其余段原文原样（大小写不动，遵 #134 code-review 结论：用户词保大小写）。
		* 存储与全部比较（matchLabel/isExcludedLabel/过滤/评分/落盘）继续用原值，本函数永不回写。
		* 循环依赖检查（2026-10-09）：template-library.ts 仅 import ./templates，strings.ts 仅 import ./locale，
		* 均不 import keys —— keys → store/templates + keys → i18n/locale 单向，无环（tsc + 转译测试双重验证）。
		* 门禁口径（#138）：这些位置是**数据词**（dataWords 剔除），故英译后 en 铬无 CJK 断言不受影响，
		* 也不进 P1 溢出预算（预算只卡铬键）。
		*/
		function displayLabels(t, lang) {
			return templateLabels(t).map((seg) => {
				if (seg === "自定义") return tr(lang, STR.labelFallback);
				return displayWord(seg, lang);
			});
		}
		/** 标签串显示形（展示共用；分隔符 '/'，与 store.labelString 同口径，仅回落段与预制词跟语言）。 */
		function displayLabelString(t, lang, sep = "/") {
			return displayLabels(t, lang).join(sep);
		}
		//#endregion
		//#region src/client/template-browser.ts
		function getReact() {
			if (typeof require === "function") try {
				return require("react");
			} catch (e) {}
			if (typeof globalThis !== "undefined" && globalThis.React) return globalThis.React;
			return null;
		}
		/**
		* 插件标志（灯泡）单一定义 —— 模板浏览头行（本文件两条分支）自用。
		* （设置页头行已在裁剪批次 3b 连同引流区一起删掉，不再有第二个消费者。）
		* 放在 template-browser.ts 而不是新开模块：本仓每个回归脚本都自己列一遍要转译的客户端模块，
		* 往 template-browser.ts 这条被普遍加载的路径上新增 import 边会让既有脚本全部找不到模块；
		* 导出比新模块代价小，且保住「标志只有一份定义」。改标志只改这里。
		*/
		function PromptMark(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const s = props && props.size || 15;
			return h("svg", {
				width: s,
				height: s,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "var(--dsw-specific-accent,#f0a45c)",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				style: { flex: "none" }
			}, [
				h("path", {
					key: "a",
					d: "M15 14c.2-1 .7-1.7 1.5-2.5C17.5 10.6 18 9.3 18 8a6 6 0 1 0-12 0c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"
				}),
				h("path", {
					key: "b",
					d: "M9 18h6"
				}),
				h("path", {
					key: "c",
					d: "M10 22h4"
				}),
				h("path", {
					key: "d",
					d: "M18.5 2.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z"
				})
			]);
		}
		/**
		* #165 屏蔽图标（眼睛）：底栏「展示/屏蔽预制模板」与设置页行首图标共用这一份几何（#179 追加设置行用法）。
		* 睁眼=accent 橙（当前屏蔽中，点它展示）、闭眼斜线=dim 灰（当前展示中，点它藏起）。
		*/
		function PresetEyeIcon(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const s = props && props.size || 14;
			const color = props && props.open ? "var(--dsw-specific-accent,#f0a45c)" : "var(--dsw-alias-label-tertiary)";
			const kids = props && props.open ? [h("path", {
				key: "o",
				d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
			}), h("circle", {
				key: "p",
				cx: 12,
				cy: 12,
				r: 3
			})] : [
				h("path", {
					key: "o1",
					d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"
				}),
				h("path", {
					key: "o2",
					d: "M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"
				}),
				h("path", {
					key: "o3",
					d: "M14.12 14.12a3 3 0 1 1-4.24-4.24"
				}),
				h("line", {
					key: "o4",
					x1: 1,
					y1: 1,
					x2: 23,
					y2: 23
				})
			];
			return h("svg", {
				width: s,
				height: s,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: color,
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				style: {
					flex: "none",
					display: "block"
				}
			}, kids);
		}
		/**
		* #179 触发方式图标（鼠标指针）：底栏「点击触发/悬浮触发」钮与设置页「触发方式」行首共用这一份几何。
		* 仅点击触发（click 模式）时走 accent 橙（状态可见），悬浮触发时为 dim 灰。
		*/
		function TriggerPointerIcon(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const s = props && props.size || 14;
			return h("svg", {
				width: s,
				height: s,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: props && props.clickOnly ? "var(--dsw-specific-accent,#f0a45c)" : "var(--dsw-alias-label-tertiary)",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				style: {
					flex: "none",
					display: "block"
				}
			}, [h("path", {
				key: "p",
				d: "M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
			}), h("path", {
				key: "q",
				d: "M13 13l6 6"
			})]);
		}
		/**
		* 底栏动作式幽灵胶囊（#165 屏蔽钮 / #179 触发方式钮同款外形）：按钮永不整块发黄，状态只走图标双色；
		* hover/active/focus 反馈由 `BAR_UI_CSS` 统一注入（内联表达不了伪类）。
		*/
		const GHOST_PILL_STYLE = {
			display: "inline-flex",
			alignItems: "center",
			gap: 4,
			padding: "4px 12px",
			borderRadius: 8,
			border: "1px solid var(--dsw-alias-border-l1)",
			background: "transparent",
			color: "var(--dsw-alias-label-tertiary)",
			cursor: "pointer",
			fontFamily: "var(--dsw-font-family)",
			fontSize: "0.85em",
			whiteSpace: "nowrap",
			flex: "none"
		};
		/**
		* #179 触发方式状态按钮（底栏与设置页共用）：幽灵胶囊 + 指针图标 + 状态式文案。
		* - 按钮正文 = 当前状态（悬浮中「当前：悬浮触发」，点击中「当前：点击触发」），一眼看出当前在哪档；
		* - title/aria = 状态 + 去向（「当前：…，点击切换为…」），读屏与悬停都能确认点后去哪；
		* - aria-pressed=true 表示「当前=仅点击触发」（读屏与静态/渲染门禁都认这一位）；
		* - 点它 = 切到另一种触发方式（内存先行 + notifyStore 自动回刷底栏/设置页两处）；
		* - data-dsh-prompt-trigger 供门禁/测试定位；data-dsh-prompt-chrome 让设置入口的排己逻辑继续生效。
		* 注意：文案由调用方传入的 lang 决定（与父面同一份 lang 状态），本组件不自己订阅语言。
		*/
		function TriggerModeButton(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const hover = props.hover !== false;
			const labelKey = hover ? "triggerNowHover" : "triggerNowClick";
			const titleKey = hover ? "triggerTitleHover" : "triggerTitleClick";
			const label = tr(props.lang, STR[labelKey]);
			const title = tr(props.lang, STR[titleKey]);
			return h("button", {
				type: "button",
				style: { ...GHOST_PILL_STYLE },
				"data-dsh-prompt-trigger": "1",
				"data-dsh-prompt-trigger-mode": hover ? "hover" : "click",
				"data-dsh-prompt-chrome": labelKey,
				"aria-pressed": hover ? "false" : "true",
				title,
				"aria-label": title,
				onMouseDown: keepComposerFocus,
				onClick: () => {
					try {
						saveHoverTrigger(!hover);
					} catch (e) {}
				}
			}, TriggerPointerIcon({ clickOnly: !hover }), " " + label);
		}
		function actionCloudLabels() {
			return allKnownLabels().filter((l) => !isExcludedLabel(l));
		}
		/** #61 真根因（宿主源码实证：dsh-client-ui-conversation 包）。
		* 1) 会话输入框是 Lexical contenteditable div，根本没有 textarea —— 旧的 textarea 扫描全瞎；
		* 2) useInput 是裸 selector hook（renderer 的 bindSnapshotSelector 产物：裸函数，
		*    无 getState/getSnapshot/subscribe），只能在组件 render 内调用，事件回调里根本读不到 store。
		* 两条路全瞎 ⇒ setDraft(模板正文) 整框覆盖（宿主 setDraft 语义即全文替换、光标置尾）。
		* 真修复只信两样活的东西：
		* - H（hook 草稿）：render 内合法订阅到的已提交草稿，引用 chip 的存储形精确；
		* - D（DOM 活读）：点击瞬间 contenteditable 的 innerText 级文本 + getSelection 活光标，
		*   含 IME 组词中尚未提交的文字。
		* 合并铁律：看得见的不丢 —— D 非空即信 D（唯二例外：读不到 D 信 H；H 含引用 chip 时信 H 保编码）。 */
		const CHIP_RE = /[\uE100-\uE11D\uFFFC]/;
		/** render 内订阅到的已提交草稿（面板打开期间由 DraftTap 保持新鲜；设置页无桥，不写）。 */
		let tapDraft = "";
		let tapSeen = false;
		/** render 内订阅输入桥。只能在 render 里调 useInput(selector)：它是裸 hook，
		* 事件回调/ effect 里调即抛（这就是 Q3 删掉的分支死因）。调用点只此一处。 */
		function DraftTap(props) {
			const react = getReact();
			if (!react) return null;
			let ok = false;
			let d = "";
			try {
				d = props.useInput((s) => s && s.draft || "");
				ok = true;
			} catch (e) {}
			(react.useLayoutEffect || react.useEffect)(() => {
				if (ok) {
					tapDraft = typeof d === "string" ? d : "";
					tapSeen = true;
				}
			});
			return null;
		}
		/** 用户最后摸过的输入元（作曲家 editable 或 textarea，#61 前版只记后者故全瞎）。 */
		let lastFocusEl = null;
		let focusTrackArmed = false;
		let armedDoc = null;
		/** #76：挂输入区事件监听（focusin 记最后摸过的框、selectionchange 采落点）。
		*  插件启动即调用一次 —— 采样必须早于用户打字。 */
		function armInputFocusTrack() {
			try {
				const doc = typeof document !== "undefined" ? document : null;
				if (focusTrackArmed && armedDoc === doc) return;
				focusTrackArmed = true;
				armedDoc = doc;
				if (doc && typeof doc.addEventListener === "function") {
					doc.addEventListener("focusin", (e) => {
						try {
							const t = e && e.target;
							if (!t || !t.tagName) return;
							try {
								if (t.closest && (t.closest("[data-dsh-prompt-modal]") || t.closest("[data-dsh-prompt-modal-root]"))) return;
							} catch (err) {}
							if (t.tagName === "TEXTAREA") {
								lastFocusEl = t;
								return;
							}
							try {
								if (t.getAttribute && t.getAttribute("contenteditable") === "true" && t.closest && t.closest("[data-composer-card]")) lastFocusEl = t;
							} catch (err) {}
							sampleCaret();
						} catch (err) {}
					}, true);
					doc.addEventListener("selectionchange", () => {
						sampleCaret();
					});
				}
				sampleCaret();
			} catch (err) {}
		}
		let caretSample = null;
		/** 作曲家是否持有焦点（根自身或根内元素是 activeElement）。 */
		function composerFocused(root) {
			try {
				if (typeof document === "undefined" || !root) return false;
				const ae = document.activeElement;
				if (!ae) return false;
				if (ae === root) return true;
				try {
					return !!(root.contains && root.contains(ae));
				} catch (e) {
					return false;
				}
			} catch (e) {
				return false;
			}
		}
		/** 采样一次落点。只在作曲家持有焦点时写 —— 失焦后选择可能已被归一化，
		*  那种值不是"用户意图"，不能覆盖编辑期的采样。
		*  先做 O(1) 预检再查 DOM：selectionchange 是全页级的，页面里任何输入框动光标都会触发，
		*  热点路径上不能每次都去 querySelectorAll。 */
		function sampleCaret() {
			try {
				if (typeof document === "undefined") return;
				const ae = document.activeElement;
				if (!ae) return;
				let editable = false;
				try {
					editable = ae.isContentEditable === true;
				} catch (e) {
					editable = false;
				}
				if (!editable) try {
					editable = !!(ae.getAttribute && ae.getAttribute("contenteditable") === "true");
				} catch (e) {
					editable = false;
				}
				if (!editable) return;
				for (const r of composerRoots()) {
					if (!composerFocused(r)) continue;
					const read = readEditable(r);
					caretSample = {
						root: r,
						text: read.text,
						caret: read.caret
					};
					return;
				}
			} catch (e) {}
		}
		/** 作曲家可编辑根：宿主 Lexical 编辑器绑定的 contenteditable（自家弹窗已排除）。 */
		function composerRoots() {
			try {
				if (typeof document === "undefined" || !document.querySelectorAll) return [];
				const out = [];
				const push = (el) => {
					try {
						if (el.closest && (el.closest("[data-dsh-prompt-modal]") || el.closest("[data-dsh-prompt-modal-root]"))) return;
					} catch (e) {}
					if (out.indexOf(el) < 0) out.push(el);
				};
				try {
					const scoped = document.querySelectorAll("[data-composer-card] [contenteditable=\"true\"]");
					for (let i = 0; i < scoped.length; i++) push(scoped[i]);
				} catch (e) {}
				if (out.length === 0) try {
					const all = document.querySelectorAll("[contenteditable=\"true\"]");
					for (let i = 0; i < all.length; i++) push(all[i]);
				} catch (e) {}
				return out;
			} catch (e) {
				return [];
			}
		}
		const BLOCK_TAGS = {
			P: 1,
			DIV: 1,
			LI: 1,
			UL: 1,
			OL: 1,
			H1: 1,
			H2: 1,
			H3: 1,
			H4: 1,
			H5: 1,
			H6: 1,
			BLOCKQUOTE: 1,
			PRE: 1,
			SECTION: 1,
			ARTICLE: 1,
			HEADER: 1,
			FOOTER: 1
		};
		/** 把 caret（from 里的下标）映射到 to 里的同义位置。
		*  两份草稿的可见字符完全一致（调用方已保证），差异只在换行 —— 落点靠两件事定位：
		*  1) 光标前有多少个可见字符（唯一的锚点）；
		*  2) 光标相对换行的侧向：紧跟着一个可见字符 ⇒ 落点属于"那一行"，目标处整段跨过换行，
		*     别停在空行上；否则（光标后面是换行/文末）⇒ 只按左侧已有的换行数跨，保住"行尾"语义。
		*  from === to 时是恒等映射。 */
		function mapCaret(from, caret, to) {
			const end = Math.max(0, Math.min(caret, from.length));
			let visible = 0;
			let newlinesBefore = 0;
			for (let i = 0; i < end; i++) if (from.charCodeAt(i) === 10) newlinesBefore++;
			else {
				visible++;
				newlinesBefore = 0;
			}
			const beforeVisible = end < from.length && from.charCodeAt(end) !== 10;
			let j = 0;
			let seen = 0;
			while (j < to.length && seen < visible) if (to.charCodeAt(j) === 10) j++;
			else {
				seen++;
				j++;
			}
			let run = 0;
			while (j + run < to.length && to.charCodeAt(j + run) === 10) run++;
			return Math.max(0, Math.min(j + (beforeVisible ? run : Math.min(newlinesBefore, run)), to.length));
		}
		/** 抑制解除后补关窗判定（纯函数，可单测；真 bug 修复的决策位）。
		* 背景：抑制期间（弹窗开/搜索聚焦与组词/远程搜索态）`schedulePanelClose` 直接丢弃、不排计时；
		* 若弹窗在指针已离场后关闭，此后永再无 mouseleave → 面板永久开着。补排仅当四者齐备：
		* 紧凑浮层（hover 语义面）、无其他抑制理由、指针有 hover 能力、指针已不在入口键/浮层内。
		* 键盘（指针在内 → 不排）、触屏（无 hover 能力 → 不排）、仍在输入（有其他抑制理由 → 不排）
		* 一律沿旧行为；误判的最坏情况也只是“没修”，修不坏。 */
		function shouldCompensateClose(opts) {
			if (!opts.compact) return false;
			if (opts.otherSuppressed) return false;
			if (!opts.hoverCapable) return false;
			return !opts.entryHovered && !opts.rootHovered;
		}
		/** 读一个元素是否处于 :hover（只读探测；任何异常一律按“不在”处理，由调用方决定 fail-safe 方向）。 */
		function matchesHover(el) {
			try {
				return !!(el && typeof el.matches === "function" && el.matches(":hover"));
			} catch (e) {
				return false;
			}
		}
		/** 读一个可编辑根的纯文本与活光标（同一套块映射，文本与光标同源，绝不错位）。
		* 文本≈宿主 clipboardText（段落↔\n，空段落即空行）；光标=当前 selection 锚点，无选择即末尾。
		* 尾部换行：末空块多计出的那一个先去掉；剩下的只截光标之后的 —— 光标落在尾部空行里即用户所敲，
		* 无框内有效选择时沿旧行为全截（防编辑器装饰空块污染）。
		* 元素锚点按宿主自己的规则解：offset 是该元素子节点下标 —— 越过末子节点 → 元素末尾，
		* 否则 → 该子节点的起点（#76；旧实现"取首个 run 的起或末"会把块边界的落点翻到上一行）。 */
		function readEditable(root) {
			let text = "";
			try {
				const runs = [];
				const bounds = /* @__PURE__ */ new Map();
				const childStart = /* @__PURE__ */ new Map();
				const kids = root && root.childNodes ? Array.prototype.slice.call(root.childNodes) : [];
				const pushRun = (s, node) => {
					if (!s) return;
					runs.push({
						node,
						start: text.length,
						len: s.length
					});
					text += s;
				};
				const elementKids = (el) => {
					try {
						return el && el.childNodes ? Array.prototype.slice.call(el.childNodes) : [];
					} catch (e) {
						return [];
					}
				};
				if (!kids.some((k) => k && k.nodeType === 1)) pushRun(root.textContent || "", null);
				else {
					const sep = () => {
						if (text.length === 0) return;
						if (text.charCodeAt(text.length - 1) !== 10) text += "\n";
					};
					const forceBreak = () => {
						if (text.length === 0) return;
						text += "\n";
					};
					/** 走一个元素节点：记 bounds 与 childStart，再递归其子节点。 */
					const walkElement = (el) => {
						const tag = String(el && el.tagName || "").toUpperCase();
						const ch = elementKids(el);
						if (BLOCK_TAGS[tag] === 1) {
							sep();
							const start = text.length;
							childStart.set(el, start);
							for (const c of ch) walkNode(c);
							bounds.set(el, {
								start,
								end: text.length
							});
							if (text.length === start) forceBreak();
						} else if (ch.length === 0) try {
							pushRun(el.textContent || "", el);
						} catch (e) {}
						else {
							childStart.set(el, text.length);
							for (const c of ch) walkNode(c);
						}
					};
					const walkNode = (k) => {
						if (!k) return;
						if (k.nodeType === 3) {
							childStart.set(k, text.length);
							pushRun(k.nodeValue || "", k);
							return;
						}
						if (k.nodeType !== 1) return;
						if (String(k.tagName || "").toUpperCase() === "BR") {
							childStart.set(k, text.length);
							forceBreak();
							return;
						}
						walkElement(k);
					};
					for (const c of kids) walkNode(c);
					bounds.set(root, {
						start: 0,
						end: text.length
					});
					try {
						const lastKid = kids.length > 0 ? kids[kids.length - 1] : null;
						const lastTag = String(lastKid && lastKid.tagName || "").toUpperCase();
						if (lastKid && lastKid.nodeType === 1 && BLOCK_TAGS[lastTag] === 1 && String(lastKid.textContent || "") === "") text = text.replace(/\n$/, "");
					} catch (e) {}
				}
				let caret = text.length;
				let selInside = false;
				try {
					const g = typeof window !== "undefined" ? window : globalThis;
					const sel = g && typeof g.getSelection === "function" ? g.getSelection() : null;
					const an = sel && sel.rangeCount > 0 ? sel.anchorNode : null;
					if (an && root.contains) {
						let inside = false;
						try {
							inside = root.contains(an);
						} catch (e) {}
						if (inside) {
							const hit = anchorToOffset(an, sel && typeof sel.anchorOffset === "number" ? sel.anchorOffset : 0);
							if (typeof hit === "number" && hit >= 0) {
								caret = hit;
								selInside = true;
							}
						}
					}
					function anchorToOffset(an, ao) {
						if (an && an.nodeType === 3) {
							for (const r of runs) if (r.node === an) return r.start + Math.max(0, Math.min(ao, r.len));
							return -1;
						}
						const b = bounds.get(an);
						if (b) {
							const ch = elementKids(an);
							if (ao >= ch.length) return b.end;
							const cs = childStart.get(ch[ao]);
							if (typeof cs === "number" && cs >= 0) return cs;
							return b.end;
						}
						for (const r of runs) if (r.node === an) return ao > 0 ? r.start + r.len : r.start;
						for (const r of runs) try {
							if (an && an.contains && an.contains(r.node)) return ao > 0 ? r.start + r.len : r.start;
						} catch (e) {}
						return -1;
					}
				} catch (e) {}
				if (selInside) text = text.slice(0, caret) + text.slice(caret).replace(/\n+$/, "");
				else text = text.replace(/\n+$/, "");
				return {
					text,
					caret: Math.max(0, Math.min(caret, text.length))
				};
			} catch (e) {
				return {
					text: "",
					caret: 0
				};
			}
		}
		/** 选当前作曲家根：焦点命中的 > 用户最后摸过的 > 首个非空 > 首个。 */
		function pickEditable() {
			const roots = composerRoots();
			if (roots.length === 0) return null;
			try {
				if (typeof document !== "undefined" && document) {
					const ae = document.activeElement;
					if (ae && roots.indexOf(ae) >= 0) return ae;
				}
			} catch (e) {}
			try {
				if (lastFocusEl && roots.indexOf(lastFocusEl) >= 0) return lastFocusEl;
			} catch (e) {}
			try {
				for (const r of roots) try {
					if (readEditable(r).text) return r;
				} catch (e) {}
			} catch (e) {}
			return roots[0];
		}
		/** 把焦点送到指定的作曲家根（#180：插入前与尾部兜底共用；根必须还是当前该用的那个）。 */
		function focusComposerRoot(el) {
			if (el && typeof el.focus === "function") try {
				el.focus({ preventScroll: true });
			} catch (e2) {
				try {
					el.focus();
				} catch (e3) {}
			}
		}
		/** 把焦点送回作曲家（宿主 input.left 自家按钮同款 keepFocus 语义）。 */
		function focusComposer() {
			try {
				if (typeof document === "undefined") return;
				focusComposerRoot(pickEditable());
			} catch (e) {}
		}
		/** 保焦（行/入口 mousedown）：只拦焦点转移，click 照常；焦点已在面板内（搜索框）
		* 或编辑器内时绝不抢焦点 —— 抢了会 blur 搜索框，#34 的 hover 抑制一松面板就误关。 */
		function keepComposerFocus(e) {
			sampleCaret();
			try {
				if (e && typeof e.preventDefault === "function") e.preventDefault();
			} catch (err) {}
			try {
				if (typeof document === "undefined") return;
				const ae = document.activeElement;
				if (ae && ae.closest && typeof ae.closest === "function") try {
					if (ae.closest("[data-dsh-prompt-panel-root]") || ae.closest("[data-dsh-prompt-modal-root]") || ae.closest("[data-dsh-prompt-modal]")) return;
				} catch (err) {}
				if (ae && ae.getAttribute && typeof ae.getAttribute === "function") try {
					if (ae.getAttribute("contenteditable") === "true") return;
				} catch (err) {}
				if (ae && ae.tagName === "TEXTAREA") return;
				focusComposer();
			} catch (err) {}
		}
		/** 决议当前草稿与插入点（#61 真修复 + #76 落点与换行保真）。
		*  H=宿主模型草稿（render 内订阅，宿主自己的 clipboard 投影），D=点击瞬间的 DOM 活读。
		*  文本：#76 —— 可见字符一致、只有换行形态有别时，信 H。理由在宿主源码里：setDraft 按 \n
		*  切段、段间补一个 \n，模型才是行结构的真值；DOM 只是渲染表象（空块、装饰器、末尾 BR
		*  都可能凭空多出或吞掉换行）。真机日志实证过 H 与 D 长度分歧（D 少 1–9 字符）。
		*  落点：作曲家持焦点 → 活读（看得见的）；已失焦 → 编辑期采样（selectionchange 留下）；
		*  都没有 → 活读兜底。真机实证失焦后选择会被归一化到上一行末尾，字就插错了行。
		*  #180：root 一并带回 —— 插入前要恢复焦点时，必须对准"决议这份草稿时读的那个根"。 */
		function resolveDraft() {
			const norm = (s) => (s || "").replace(/\r\n?/g, "\n");
			const H = norm(tapDraft);
			const root = pickEditable();
			if (root) {
				let d = "";
				let live = -1;
				try {
					const r = readEditable(root);
					d = norm(r.text);
					live = Math.max(0, Math.min(r.caret, d.length));
				} catch (e) {}
				let caret = live;
				let caretSrc = composerFocused(root) ? "live" : "live-blur";
				if (live < 0) {
					caret = d.length;
					caretSrc = "end";
				}
				if (!composerFocused(root) && caretSample && caretSample.root === root) {
					const st = norm(caretSample.text);
					if (d.length > 0 && st.length > d.length && st.startsWith(d) && /^\n*$/.test(st.slice(d.length))) d = st;
					caret = mapCaret(st, caretSample.caret, d || st);
					caretSrc = "sample";
				}
				if (!d) {
					if (H) return {
						text: H,
						caret: H.length,
						caretSrc: "end",
						root
					};
					return {
						text: "",
						caret: 0,
						caretSrc,
						root
					};
				}
				if (!H) return {
					text: d,
					caret,
					caretSrc,
					root
				};
				if (H === d) return {
					text: H,
					caret,
					caretSrc,
					root
				};
				if (CHIP_RE.test(H)) return {
					text: H,
					caret: H.length,
					caretSrc: "end",
					root
				};
				if (H.replace(/\n/g, "") === d.replace(/\n/g, "")) {
					const dTail = (/(\n*)$/.exec(d) || [])[1] || "";
					const hTail = (/(\n*)$/.exec(H) || [])[1] || "";
					let text = H;
					if (dTail.length > 0 && caret >= d.length - dTail.length && dTail.length !== hTail.length) text = H.slice(0, H.length - hTail.length) + dTail;
					return {
						text,
						caret: mapCaret(d, caret, text),
						caretSrc,
						root
					};
				}
				return {
					text: d,
					caret,
					caretSrc,
					root
				};
			}
			if (H) return {
				text: H,
				caret: H.length,
				caretSrc: "end",
				root
			};
			try {
				if (typeof document !== "undefined" && document.querySelectorAll) {
					const tas = document.querySelectorAll("textarea");
					for (let i = 0; i < tas.length; i++) {
						const ta = tas[i];
						try {
							if (ta.closest && (ta.closest("[data-dsh-prompt-modal]") || ta.closest("[data-dsh-prompt-modal-root]"))) continue;
						} catch (e) {}
						const v = ta.value || "";
						if (v) {
							let p = v.length;
							try {
								if (typeof ta.selectionStart === "number" && ta.selectionStart > 0) p = ta.selectionStart;
							} catch (e) {}
							return {
								text: v,
								caret: p,
								caretSrc: "legacy",
								root
							};
						}
					}
				}
			} catch (e) {}
			return {
				text: "",
				caret: 0,
				caretSrc: "none",
				root
			};
		}
		/** 上一次决议的落点诊断（只记数字与来源枚举，不记正文）：供 pick.insert 落盘。
		*  模块级暂存是刻意的诊断槽（同文件 tapDraft / lastFocusEl 同款）—— insertBody 的返回值
		*  被既有调用点与回归当作"插入前草稿长度"用，不能改签名去顺带回传这份诊断。 */
		let lastInsertProbe = {
			caret: 0,
			caretSrc: "none",
			draftLines: 0
		};
		/** #178 R2 / #181：一次插入的宿主侧计划 —— 先算出最终整篇文本（永远字符正确），再决定怎么交给宿主。
		*  #181 第一性原理：宿主公开的写草稿原语只有两条，undo 分组语义完全不同 ——
		*  · setDraft 是「整框 seed」，宿主用 history-merge 标签把它并进上一条历史记录（不是独立可撤销步）；
		*  · insertText 是 paste 记录，独立成一条 undo。用户意图写入必须走后者，否则「插入」会和插入前的
		*    输入焊成同一条撤销记录（#181：第二次撤销连插入前的草稿一起吞掉）。所以：
		*  1) 正文无光标标记：单次 insertText(正文, 折叠光标) —— 一次可撤销编辑，undo 回到插入前草稿，
		*     光标落在插入文本之后（#181 显式接受的契约变更）。宿主缺 action / 光标非折叠 / 坐标对不上 /
		*     草稿含引用 chip / insertText 返回 false 或抛错 ⇒ 降级 setDraft(最终文本)、mode=degraded，
		*     光标置尾（旧行为、文本永远正确）；正常成功路径的 mode 保持 plain（不把正常记成降级）。
		*  2) 有 {{cursor}}：两笔纯 paste 编辑 —— insertText(含一个标记的全文, 折叠光标) →
		*     captureInsertion() 取新 draftRev → insertText('', { draftRev, start: markerAt, end: markerAt + 标记长 }) 删标记。
		*     Lexical 删除文本后光标塌缩在删除区间起点 ⇒ 光标精确落在标记位、标记不留痕；
		*     两笔都是 paste 记录 ⇒ undo 第一下先撤「删标记」（标记回到正文），第二下撤整段插入、回插入前草稿。
		*  3) 任何一环不可用（旧宿主缺 action / insertText 返回 false / 抛错 / 坐标不一致 / 草稿含引用 chip）：
		*     降级为「剥标记 + 整框 setDraft」，光标置尾；文本永远正确、绝不留标记。
		*  「先算后写」：text 是最终整篇草稿文本，draftChars 仍是插入前的草稿长度（pick.insert 契约不变）。
		*  #180：这里是「宿主写入」的唯一收口（面板 onPick 从这里过），所以在
		*  第一次宿主编辑之前把焦点送回作曲家根 —— 失焦时宿主的两次编辑只改模型选择、不写 DOM 选择
		*  （skip-dom-selection），而事后再 focus 会让浏览器把 caret 放回文档开头、Lexical 随即同步成 0。
		*  root 由调用方传入「决议草稿时读的那个根」；不传则就地 pickEditable()。
		*  顺序（#180 × #181 的交叉点，别对调）：canEdit 时**先在失焦态**读一次 captureInsertion（落点一致性
		*  守卫要用"聚焦前"的模型选择，focus() 会把浏览器 caret 归零、模型选择跟着变 0），然后才 focus，
		*  再写。若聚焦前就读不到一致落点（失焦太久、模型选择已丢，只剩编辑期采样），有标记路径退回
		*  #178 v1 的整框落位，但先用一笔瞬时 paste 编辑把历史边界顶开（#181 修法 B）—— 保住 #180 的
		*  「光标落标记位」，同时 setDraft 不会并进用户输入那条记录，undo 仍能分两步回退。 */
		function applyInsert(inputActions, draft, caret, body, root) {
			const src = draft == null ? "" : String(draft);
			const pos = Math.max(0, Math.min(Number.isFinite(caret) ? caret : src.length, src.length));
			const parsed = stripCursorMarkers(body);
			const finalText = src.slice(0, pos) + parsed.text + src.slice(pos);
			const result = {
				draftChars: src.length,
				mode: "plain",
				marker: parsed.caret !== null,
				text: finalText
			};
			if (!inputActions || typeof inputActions.setDraft !== "function") return result;
			const canEdit = typeof inputActions.captureInsertion === "function" && typeof inputActions.insertText === "function" && !CHIP_RE.test(src);
			const captureAt = () => {
				const cap = inputActions.captureInsertion();
				if (!cap) return null;
				const rev = typeof cap.draftRev === "number" ? cap.draftRev : null;
				if (rev === null || cap.start !== pos || cap.end !== pos) return null;
				return rev;
			};
			let cap1 = null;
			if (canEdit) try {
				cap1 = captureAt();
			} catch (e) {
				cap1 = null;
			}
			const focusRoot = root || pickEditable();
			const wasFocused = focusRoot ? composerFocused(focusRoot) : false;
			if (focusRoot && !wasFocused) focusComposerRoot(focusRoot);
			if (parsed.caret === null) {
				if (cap1 !== null) try {
					if (inputActions.insertText(parsed.text, {
						draftRev: cap1,
						start: pos,
						end: pos
					}) === true) return result;
				} catch (e) {}
				inputActions.setDraft(finalText);
				result.mode = "degraded";
				return result;
			}
			const markerAt = pos + parsed.caret;
			if (cap1 === null && canEdit && focusRoot && !wasFocused) try {
				const capF = inputActions.captureInsertion();
				const revF = capF && typeof capF.draftRev === "number" ? capF.draftRev : null;
				if (revF !== null && inputActions.insertText("x", {
					draftRev: revF,
					start: 0,
					end: 0
				}) === true) {
					const withMarker = src.slice(0, pos) + parsed.text.slice(0, parsed.caret) + CURSOR_MARKER + parsed.text.slice(parsed.caret) + src.slice(pos);
					inputActions.setDraft(withMarker);
					const cap2 = inputActions.captureInsertion();
					const rev2 = cap2 && typeof cap2.draftRev === "number" ? cap2.draftRev : null;
					if (rev2 !== null && inputActions.insertText("", {
						draftRev: rev2,
						start: markerAt,
						end: markerAt + 10
					}) === true) {
						result.mode = "span";
						return result;
					}
				}
			} catch (e) {}
			if (cap1 !== null) {
				const markerBody = parsed.text.slice(0, parsed.caret) + CURSOR_MARKER + parsed.text.slice(parsed.caret);
				try {
					if (inputActions.insertText(markerBody, {
						draftRev: cap1,
						start: pos,
						end: pos
					}) === true) {
						const cap2 = inputActions.captureInsertion();
						const rev2 = cap2 && typeof cap2.draftRev === "number" ? cap2.draftRev : null;
						if (rev2 !== null && inputActions.insertText("", {
							draftRev: rev2,
							start: markerAt,
							end: markerAt + 10
						}) === true) {
							result.mode = "span";
							return result;
						}
					}
				} catch (e) {}
			}
			inputActions.setDraft(finalText);
			result.mode = "degraded";
			return result;
		}
		/** 插入正文到当前草稿（光标处优先，否则末尾；不覆盖；自动聚焦）。返回插入前的草稿长度，供调用点记日志。
		* #178 R2：宿主写入收口在 applyInsert —— 无标记时单编辑、光标尾（与旧版逐字节一致）；有标记时两编辑落位。
		* useInput 只为兼容旧签名保留：真正的桥订阅在 render 内的 DraftTap，事件回调里不再碰它（Q3）。 */
		function insertBody(useInput, inputActions, body) {
			armInputFocusTrack();
			const r = resolveDraft();
			const draft = r.text;
			const pos = Math.max(0, Math.min(r.caret, draft.length));
			lastInsertProbe = {
				caret: pos,
				caretSrc: r.caretSrc,
				draftLines: draft.length === 0 ? 0 : draft.split("\n").length
			};
			if (inputActions && typeof inputActions.setDraft === "function") applyInsert(inputActions, draft, pos, body, r.root);
			setTimeout(() => {
				try {
					focusComposer();
				} catch (e) {}
			}, 0);
			return draft.length;
		}
		/** 点击模板：插入 + 用量 +1 + 面板关闭（并记一条插入事件：只记种类与散列，不记模板名与正文）。
		* #61：无写入能力（设置页纯管理面不传输入桥）时直接返回 —— 不插入、不涨用量、不记事件。
		* #76：多记落点与落点来源（纯数字与枚举），真机再报错位时能一眼看出是活读、采样还是兜底。 */
		function onPick(t, useInput, inputActions) {
			if (!inputActions || typeof inputActions.setDraft !== "function") return;
			pickProbe(useInput, inputActions);
			const draftChars = insertBody(useInput, inputActions, t.body);
			logEvent$2("pick.insert", {
				source: "panel",
				templateKind: t.builtin ? "preset" : "custom",
				idHash: t.id,
				draftChars,
				caret: lastInsertProbe.caret,
				caretSrc: lastInsertProbe.caretSrc,
				draftLines: lastInsertProbe.draftLines
			});
			bumpUsage(t.id);
			setPanelOpen(false);
		}
		/** 模板浏览（面板 / 设置页共用） */
		const PANEL_Z = 9999;
		const MODAL_Z = 11e3;
		const modalMaskStyle = {
			position: "fixed",
			inset: 0,
			background: "rgba(0,0,0,0.55)",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			zIndex: MODAL_Z
		};
		const modalCardStyle = {
			width: 460,
			background: "var(--dsw-alias-bg-layer-1, var(--dsw-specific-menu))",
			backgroundColor: "var(--dsw-alias-bg-layer-1, var(--dsw-specific-menu))",
			border: "1px solid var(--dsw-alias-border-inverted)",
			borderRadius: 12,
			padding: 16,
			display: "flex",
			flexDirection: "column",
			gap: 10,
			fontFamily: "var(--dsw-font-family)",
			color: "var(--dsw-alias-label-primary)"
		};
		const modalFieldStyle = {
			width: "100%",
			background: "var(--dsw-alias-bg-layer-3)",
			border: "1px solid var(--dsw-alias-border-l1)",
			color: "var(--dsw-alias-label-primary)",
			borderRadius: 8,
			padding: "8px 10px",
			fontFamily: "var(--dsw-font-family)",
			fontSize: "0.96em",
			outline: "none",
			boxSizing: "border-box"
		};
		const modalBtnsStyle = {
			display: "flex",
			justifyContent: "flex-end",
			gap: 8
		};
		const modalBtn = (primary, danger) => ({
			padding: "6px 14px",
			borderRadius: 8,
			border: primary ? 0 : "1px solid var(--dsw-alias-border-l1)",
			background: primary ? "var(--dsw-specific-accent,#f0a45c)" : "var(--dsw-alias-bg-layer-3)",
			color: primary ? "#1a1a1e" : danger ? "var(--dsw-specific-danger,#e06c75)" : "var(--dsw-alias-label-primary)",
			cursor: "pointer",
			fontFamily: "var(--dsw-font-family)",
			fontSize: "0.96em"
		});
		/**
		* 染色钩子属性（唯一真相）：名字节点**只在确实有颜色时**带它 —— 「不选颜色不描边」因此由属性有无
		* 天然表达，不需要第二条 CSS 分支。描边样式段在 index.ts 启动时注入（那边写了为什么注入点不在本文件：
		* template-browser.ts:47-52 记着「往本文件加 import 边会让既有回归脚本全部找不到模块」的代价）。
		*/
		const INK_TINT_ATTR = "data-dsh-prompt-tint";
		/**
		* 染色描边的 CSS（与钩子属性同一处、唯一真相）：八向 1px `text-shadow`，颜色取宿主正文令牌
		* `--dsw-alias-label-primary`（浅色 #0f1115 / 深色 #f9fafb）⇒ 一条规则白拿「深色主题白描边、
		* 浅色主题黑描边」，零分支、零写死颜色，第三方用 ctx.theme 覆盖令牌时自动跟随（研究 152 §3）。
		* 为什么八向而不是四向：四向留对角缺口（实心环只有 36–59%）；为什么不用 -webkit-text-stroke：
		* 外露环只有半像素、DPR 1.25 时实心环掉 77%，且不带 paint-order 会把字心填色吃光（同 §1）。
		* 只命中带钩子属性的名字 —— 未选颜色的模板不加该属性，「不选颜色不描边」不需要第二条规则。
		* 注入在 index.ts 启动时做一次（那边写了为什么注入点不在本文件）。
		*/
		const INK_TINT_CSS = (function() {
			return "[data-dsh-prompt-tint]{text-shadow:" + [
				[1, 0],
				[-1, 0],
				[0, 1],
				[0, -1],
				[1, 1],
				[-1, 1],
				[1, -1],
				[-1, -1]
			].map((o) => o[0] + "px " + o[1] + "px 0 var(--dsw-alias-label-primary)").join(",") + ";}";
		})();
		/**
		* 取色浮层的交互反馈 CSS（真机反馈：色块、十六进制框、描边开关点上去没感觉）。
		* 为什么是样式段而不是内联样式：`:hover/:active/:focus` 内联表达不了。
		* 为什么走 filter / box-shadow / transform 而不是背景变色：这些控件的底色与边框多半是内联写死的
		* （内联优先级高于任何选择器）⇒ 只用内联没占用的三个通道；十六进制框内联写了 `outline:'none'`，
		* 所以它的聚焦环也用 box-shadow 而不是 outline。
		* 注入点在 index.ts 启动时（与染色样式同一套归属缝，`data-plugin='dsh-prompt'`，幂等可回收）。
		*/
		const INK_UI_CSS = (function() {
			return [
				"[data-dsh-prompt-ink-cell],[data-dsh-prompt-ink-default],[data-dsh-prompt-ink-field-btn],[data-dsh-prompt-ink-done],[data-dsh-prompt-ink-close],[data-dsh-prompt-ink-hex],[data-dsh-prompt-ink-outline-row]{transition:filter .12s ease,box-shadow .12s ease,transform .06s ease;}",
				"[data-dsh-prompt-ink-cell]:hover{filter:brightness(1.18);box-shadow:0 0 0 2px var(--dsw-alias-border-l2);}",
				"[data-dsh-prompt-ink-cell]:active{transform:scale(.9);}",
				"[data-dsh-prompt-ink-default],[data-dsh-prompt-ink-field-btn],[data-dsh-prompt-ink-done],[data-dsh-prompt-ink-close]:hover{filter:brightness(1.15);}",
				"[data-dsh-prompt-ink-default],[data-dsh-prompt-ink-field-btn],[data-dsh-prompt-ink-done],[data-dsh-prompt-ink-close]:active{transform:translateY(1px);}",
				"[data-dsh-prompt-ink-outline-row]:hover{box-shadow:0 0 0 2px var(--dsw-alias-border-l2);}",
				"[data-dsh-prompt-ink-hex]:hover{box-shadow:0 0 0 1px var(--dsw-alias-border-l2);}",
				"[data-dsh-prompt-ink-hex]:focus{box-shadow:0 0 0 2px var(--dsw-alias-label-primary);}",
				"[data-dsh-prompt-ink-cell]:focus-visible,[data-dsh-prompt-ink-default],[data-dsh-prompt-ink-field-btn],[data-dsh-prompt-ink-done],[data-dsh-prompt-ink-close]:focus-visible,[data-dsh-prompt-ink-outline]:focus-visible{outline:2px solid var(--dsw-alias-label-primary);outline-offset:2px;}",
				"[data-dsh-prompt-ink-default],[data-dsh-prompt-ink-field-btn],[data-dsh-prompt-ink-done],[data-dsh-prompt-ink-close]:focus:not(:focus-visible){outline:none;box-shadow:none;}",
				"[data-dsh-prompt-ink-outline]{accent-color:var(--dsw-alias-label-primary);cursor:pointer;}"
			].join("");
		})();
		/**
		* 小列表的交互反馈 CSS（#165 需求 1/3：关闭显眼 hover + 全控件悬浮反馈）。
		* 与 INK_UI_CSS 同理：`:hover/:active/:focus` 内联表达不了，走注入；只用 filter / box-shadow /
		* transform 三通道（底色与边框多半内联写死，内联优先级高于任何选择器）。
		* 语义（用户 10-16 拍板，原型 v3 定稿）：悬浮=中性环（border-l2）+ 提亮；焦点=accent 橙环；
		* 关闭 hover=危险底；按钮永不整块发黄（屏蔽钮幽灵态，状态只走眼睛图标开合+双色）。
		* 注入点在 index.ts（与染色/取色同一套归属缝，另一条私有标记，互不覆盖）。
		*/
		const BAR_UI_CSS = (function() {
			return [
				"[data-dsh-prompt-bar] button,[data-dsh-prompt-cloud] button,[data-dsh-prompt-act] button,[data-dsh-prompt-pin],[data-dsh-prompt-hide],[data-dsh-prompt-trigger],[data-dsh-prompt-remote-add],[data-dsh-prompt-remote-search],[data-dsh-prompt-remote-prev],[data-dsh-prompt-remote-next],[data-dsh-prompt-remote-close]{transition:filter .12s ease,box-shadow .12s ease,transform .06s ease;}",
				"[data-dsh-prompt-bar] button:hover,[data-dsh-prompt-cloud] button:hover,[data-dsh-prompt-act] button:hover,[data-dsh-prompt-pin]:hover,[data-dsh-prompt-hide]:hover,[data-dsh-prompt-trigger]:hover,[data-dsh-prompt-remote-add],[data-dsh-prompt-remote-search],[data-dsh-prompt-remote-prev],[data-dsh-prompt-remote-next],[data-dsh-prompt-remote-close]:hover{filter:brightness(1.25);box-shadow:0 0 0 2px var(--dsw-alias-border-l2);}",
				"[data-dsh-prompt-bar] button:active,[data-dsh-prompt-cloud] button:active,[data-dsh-prompt-act] button:active,[data-dsh-prompt-hide]:active,[data-dsh-prompt-trigger]:active,[data-dsh-prompt-remote-add],[data-dsh-prompt-remote-search],[data-dsh-prompt-remote-prev],[data-dsh-prompt-remote-next],[data-dsh-prompt-remote-close]:active{transform:translateY(1px);}",
				"[data-dsh-prompt-pin]:active{transform:scale(.9);}",
				"[data-dsh-prompt-bar] button:focus-visible,[data-dsh-prompt-cloud] button:focus-visible,[data-dsh-prompt-act] button:focus-visible,[data-dsh-prompt-pin]:focus-visible,[data-dsh-prompt-hide]:focus-visible,[data-dsh-prompt-trigger]:focus-visible,[data-dsh-prompt-remote-add],[data-dsh-prompt-remote-search],[data-dsh-prompt-remote-prev],[data-dsh-prompt-remote-next],[data-dsh-prompt-remote-close]:focus-visible{outline:2px solid var(--dsw-specific-accent);outline-offset:2px;}",
				"[data-dsh-prompt-hide-toggle]{transition:box-shadow .12s ease,filter .12s ease;border-radius:4px;}",
				"[data-dsh-prompt-hide-toggle]:hover{box-shadow:0 0 0 3px rgba(240,164,92,.3);filter:brightness(1.12);}",
				"[data-dsh-prompt-hide-toggle]:checked:hover{box-shadow:0 0 0 3px rgba(240,164,92,.55);}",
				"[data-dsh-prompt-hide-toggle]:focus-visible{outline:2px solid var(--dsw-specific-accent);outline-offset:2px;}",
				"[data-dsh-prompt-remote-toggle]{transition:box-shadow .12s ease,filter .12s ease;border-radius:4px;}",
				"[data-dsh-prompt-remote-toggle]:hover{box-shadow:0 0 0 3px rgba(240,164,92,.3);filter:brightness(1.12);}",
				"[data-dsh-prompt-remote-toggle]:checked:hover{box-shadow:0 0 0 3px rgba(240,164,92,.55);}",
				"[data-dsh-prompt-remote-toggle]:focus-visible{outline:2px solid var(--dsw-specific-accent);outline-offset:2px;}",
				"[data-dsh-prompt-trigger][aria-pressed=\"true\"]:hover{box-shadow:0 0 0 2px rgba(240,164,92,.55);}",
				"[data-dsh-prompt-close]:hover,[data-dsh-prompt-remote-close]:hover{background:rgba(224,108,117,.16)!important;color:var(--dsw-specific-danger)!important;box-shadow:0 0 0 2px rgba(224,108,117,.35);}",
				"[data-dsh-prompt-close]:focus-visible,[data-dsh-prompt-remote-close]:focus-visible{outline:2px solid var(--dsw-specific-danger);outline-offset:2px;}",
				"[data-dsh-prompt-search]:hover{box-shadow:0 0 0 1px var(--dsw-alias-border-l2);}",
				"[data-dsh-prompt-search]:focus{box-shadow:0 0 0 2px var(--dsw-specific-accent);}",
				"[data-dsh-prompt-remote-search-input]:hover{box-shadow:0 0 0 1px var(--dsw-alias-border-l2);}",
				"[data-dsh-prompt-remote-search-input]:focus{box-shadow:0 0 0 2px var(--dsw-specific-accent);}"
			].join("");
		})();
		/** 色块墙的候选网格：饱和度取样（只锁亮度，不锁死饱和度 —— 让饱和度也参与取样，才填得满带内的空间）。 */
		const INK_SAT_SAMPLES = [
			1,
			.85,
			.7,
			.55,
			.4
		];
		/** 亮度取样步长 3%：够密；每档色相最终只挑「墙面行数」那么多格（见 inkShadesOf）。 */
		const INK_LIGHT_STEPS = (function() {
			const out = [];
			for (let l = 8; l <= 92; l += 3) out.push(l);
			return out;
		})();
		/** 墙面行数：每档色相最多露这么多格（同色相内按亮度均匀取样，深→浅）。 */
		const INK_WALL_ROWS = 5;
		/** hex → [r,g,b]；非法/非六位回 null（颜色数学就地放本文件：本仓不为这点纯函数新开模块，#159 同结论）。 */
		function hexToRgb(v) {
			if (typeof v !== "string" || !/^#[0-9a-fA-F]{6}$/.test(v)) return null;
			return [
				parseInt(v.slice(1, 3), 16),
				parseInt(v.slice(3, 5), 16),
				parseInt(v.slice(5, 7), 16)
			];
		}
		function rgbToHex(r, g, b) {
			const f = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
			return "#" + f(r) + f(g) + f(b);
		}
		function hslToRgb(h, s, l) {
			const hh = (h % 360 + 360) % 360;
			const c = (1 - Math.abs(2 * l - 1)) * s;
			const x = c * (1 - Math.abs(hh / 60 % 2 - 1));
			const m = l - c / 2;
			let r = 0, g = 0, b = 0;
			if (hh < 60) {
				r = c;
				g = x;
			} else if (hh < 120) {
				r = x;
				g = c;
			} else if (hh < 180) {
				g = c;
				b = x;
			} else if (hh < 240) {
				g = x;
				b = c;
			} else if (hh < 300) {
				r = x;
				b = c;
			} else {
				r = c;
				b = x;
			}
			return [
				(r + m) * 255,
				(g + m) * 255,
				(b + m) * 255
			];
		}
		/** 控件侧带内判据：用 store 的 INK_PICK_L_*（比写入口的 INK_L_* 窄、留 3.2:1 余量），不另抄常量。 */
		function inkShadePickable(hex) {
			if (!hexToRgb(hex)) return false;
			const L = relativeLuminance(hex);
			return typeof L === "number" && L >= .19109 && L <= .27813;
		}
		/** 色块墙的横轴：12 档色相（每 30°）。 */
		const INK_HUES = [
			0,
			30,
			60,
			90,
			120,
			150,
			180,
			210,
			240,
			270,
			300,
			330
		];
		/**
		* 某色相下所有「看得清」的深浅：带外的直接不进墙 —— 而不是留在墙上灰掉。
		* 这是 #161 的要害：用户看到的每一个方块都是能点的颜色，不再需要理解「灰=看不清」。
		*/
		function inkShadesOf(hue) {
			const seen = {};
			const all = [];
			INK_SAT_SAMPLES.forEach((s) => INK_LIGHT_STEPS.forEach((l) => {
				const hex = rgbToHex(...hslToRgb(hue, s, l / 100));
				if (seen[hex]) return;
				seen[hex] = 1;
				if (inkShadePickable(hex)) all.push(hex);
			}));
			all.sort((a, b) => relativeLuminance(a) - relativeLuminance(b));
			if (all.length <= INK_WALL_ROWS) return all;
			const pick = [];
			for (let i = 0; i < INK_WALL_ROWS; i++) pick.push(all[Math.round(i * (all.length - 1) / 4)]);
			return pick.filter((v, i, arr) => arr.indexOf(v) === i);
		}
		/** 入口按钮的皮（与「悬浮式标签网格触发键」同一套宿主变量）。 */
		const inkFieldBtnStyle = {
			display: "flex",
			alignItems: "center",
			gap: 8,
			width: "100%",
			marginTop: "0.5em",
			padding: "0.55em 0.75em",
			borderRadius: "0.6em",
			border: "thin solid var(--dsw-alias-border-l1)",
			background: "var(--dsw-alias-bg-layer-3)",
			color: "var(--dsw-alias-label-primary)",
			cursor: "pointer",
			fontFamily: "var(--dsw-font-family)",
			fontSize: "1em"
		};
		/**
		* 浮层「一行收口」里各控件的公共皮（#164 真机反馈：默认 / 十六进制 / 文字描边）：同高（`2.6em`，
		* 随宿主字号缩放，1 档 ≈ 33px）、同字号、同圆角。
		* 真机反馈「这一行控件高度不一致」的根因：默认键的选中态把边框从 1px 加粗到 2px（比未选中高 2px），
		* 十六进制框又整段套 modalFieldStyle（0.96em + 8px 内边距 + 8px 圆角）—— 三个控件各按自己的盒子算高。
		* 现在统一：1px 边框 + box-sizing:border-box + 同一高度口径，选中态改用 inset 环（不碰边框宽度）。
		* 高度用 em 不用 px：插件自家面字号会随远程档位放大（#160），写死 32px 时 0.9em 文字从 2 档起就
		* 溢出这个盒子（headless Chrome 实测：1 档 32/32/32 装得下；3 档文字 50.4px 塞进 32px 盒 ⇒ 溢出；
		* 5 档更甚）。2.6em ≈ 1 档 33px，档位放大时控件跟着长高，三控件仍等高（同字号/同行高/同内边距）、
		* 永不溢出 —— 见 research/palette-ui-163/_probe-variants.html 的 A/B/C 三方案实测表。
		*/
		const inkRowCtlStyle = {
			height: "2.6em",
			boxSizing: "border-box",
			display: "inline-flex",
			alignItems: "center",
			gap: 6,
			padding: "0 0.7em",
			borderRadius: 6,
			border: "1px solid var(--dsw-alias-border-l1)",
			background: "transparent",
			color: "var(--dsw-alias-label-primary)",
			fontFamily: "var(--dsw-font-family)",
			fontSize: "0.9em",
			lineHeight: 1,
			cursor: "pointer"
		};
		/** 选中态：不碰边框宽度（会顶高整行），改用 1px inset 环。 */
		const inkRowCtlOnStyle = {
			borderColor: "var(--dsw-alias-label-primary)",
			boxShadow: "inset 0 0 0 1px var(--dsw-alias-label-primary)"
		};
		/** 鼠标粘滞杀（取色浮层动作键共用）：mousedown 默认行为就是聚焦按钮 —— 焦点一留，
		* :focus-visible 的环就常亮到下一次焦点转移（真机报障：默认/完成/× 的环常亮）。
		* 拦掉它：click 照常触发（mousedown 的 preventDefault 不取消 click），键盘 Tab/Enter
		* 全程不受影响（键盘不走 mousedown，Tab 停留时的环仍是正确的焦点指示）。
		* :active 按压反馈不受影响（激活行为完整，位移动画照常）。 */
		const noStickyFocus = (e) => {
			try {
				if (e && e.preventDefault) e.preventDefault();
			} catch (err) {}
		};
		/** 浮层卡片的皮（同「悬浮标签网格」那张卡）。 */
		const inkPopCardStyle = {
			width: "min(470px, 92vw)",
			maxHeight: "80vh",
			overflowY: "auto",
			background: "var(--dsw-alias-bg-layer-1, var(--dsw-specific-menu))",
			backgroundColor: "var(--dsw-alias-bg-layer-1, var(--dsw-specific-menu))",
			border: "1px solid var(--dsw-alias-border-inverted)",
			borderRadius: 12,
			padding: "0.9em",
			fontFamily: "var(--dsw-font-family)",
			color: "var(--dsw-alias-label-primary)",
			display: "flex",
			flexDirection: "column",
			gap: "0.7em"
		};
		/** 色块/预览用的小方块。 */
		function inkSwatchStyle(hex, size) {
			return {
				width: size,
				height: size,
				borderRadius: 5,
				boxSizing: "border-box",
				flex: "none",
				display: "inline-block",
				background: hex || "transparent",
				border: "1px solid var(--dsw-alias-border-l1)"
			};
		}
		/**
		* 取色控件（#161 改版，据用户真机反馈重做）：弹窗里只占**一行** —— 一个按钮（当前色块 + 当前值），
		* 点开浮层再选。浮层里的色块墙**每个格子都点得动**：横排 12 档色相，竖排该色相下亮度落在可读带内
		* （inkShadePickable，与写入口同口径）的深浅 —— 于是「灰格子」这种只有设计者看得懂的暗示彻底消失。
		* 浮层里还有一条真名预览（真名文本 + 该色 + INK_TINT_ATTR 描边钩子），选谁看谁。
		* 模块级稳定组件：写成 TemplateModal 里的内联组件会在父级每次重渲染时被卸载重建（与 #21 同因）。
		* 只管显示与选择：`value` 为 '' 即「默认」（不上色/跟随主题/无描边）；「这一项没动过」由调用方的 null
		* 表示（见 TemplateModal —— 那条是 ADR-0007「绝不改写存量」的实现位）。
		*/
		function InkPicker(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const t = props.t;
			const value = typeof props.value === "string" ? props.value : "";
			const outlineOn = props.outline !== false;
			const openState = react.useState(false);
			const open = openState[0];
			const setOpen = openState[1];
			const typedState = react.useState(value);
			const typed = typedState[0];
			const setTyped = typedState[1];
			const badState = react.useState(false);
			const bad = badState[0];
			const setBad = badState[1];
			const sample = String(props.name || "").trim() || t("colorPreviewSample");
			const pick = (hex) => {
				setTyped(hex);
				setBad(false);
				props.onChange(hex);
			};
			const onHex = (raw) => {
				setTyped(raw);
				const v = String(raw || "").trim();
				if (v === "") {
					setBad(false);
					return;
				}
				if (hexToRgb(v) && inkShadePickable(v)) {
					setBad(false);
					props.onChange(v.toLowerCase());
					return;
				}
				setBad(v.replace("#", "").length >= 6);
			};
			const close = () => setOpen(false);
			return h("div", {
				key: "ink",
				"data-dsh-prompt-ink-field": "1"
			}, [h("button", {
				key: "btn",
				type: "button",
				style: inkFieldBtnStyle,
				"data-dsh-prompt-ink-field-btn": "1",
				"aria-haspopup": "true",
				"aria-expanded": open ? "true" : "false",
				title: t("colorField"),
				onMouseDown: noStickyFocus,
				onClick: () => setOpen(!open)
			}, [
				h("span", {
					key: "sw",
					"data-dsh-prompt-ink-swatch": value || "default",
					style: inkSwatchStyle(value, "1.15em")
				}),
				h("span", {
					key: "l",
					style: {
						flex: "1 1 auto",
						textAlign: "left"
					}
				}, t("colorField") + " · " + (value ? value : t("colorDefaultShort"))),
				h("span", {
					key: "c",
					style: { color: "var(--dsw-alias-label-tertiary)" }
				}, "▾")
			]), open ? h(ModalPortal, { key: "pop" }, [h("div", {
				key: "mask",
				"data-dsh-prompt-ink-mask": "1",
				style: {
					position: "fixed",
					inset: 0,
					background: "rgba(0,0,0,0.45)",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					zIndex: MODAL_Z
				},
				onClick: (e) => {
					if (e.target === e.currentTarget) close();
				}
			}, [h("div", {
				key: "card",
				"data-dsh-prompt-ink-pop": "1",
				style: inkPopCardStyle
			}, [
				h("div", {
					key: "head",
					style: {
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between"
					}
				}, [h("span", {
					key: "t",
					style: {
						fontSize: "1em",
						fontWeight: 700
					}
				}, "🎨 " + t("colorField")), h("span", {
					key: "b",
					style: {
						display: "flex",
						gap: "0.5em"
					}
				}, [h("button", {
					key: "done",
					type: "button",
					"data-dsh-prompt-ink-done": "1",
					style: modalBtn(true),
					onMouseDown: noStickyFocus,
					onClick: close
				}, t("colorDone")), h("button", {
					key: "x",
					type: "button",
					"data-dsh-prompt-ink-close": "1",
					style: modalBtn(),
					onMouseDown: noStickyFocus,
					onClick: close
				}, "×")])]),
				h("div", {
					key: "pv",
					"data-dsh-prompt-ink-preview": value || "default",
					style: {
						display: "flex",
						alignItems: "baseline",
						gap: 8,
						padding: "0.5em 0.6em",
						borderRadius: 8,
						border: "1px solid var(--dsw-alias-border-l1)"
					}
				}, [h("span", {
					key: "l",
					style: {
						fontSize: "0.85em",
						color: "var(--dsw-alias-label-tertiary)",
						flex: "none"
					}
				}, t("colorPreview")), h("span", {
					key: "n",
					style: {
						fontSize: "1em",
						minWidth: 0,
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap",
						...value ? {
							color: value,
							paddingBlock: 2,
							marginBlock: -2,
							paddingInline: 2,
							marginInline: -2
						} : {}
					},
					...value && outlineOn ? { [INK_TINT_ATTR]: "" } : {}
				}, sample)]),
				h("div", {
					key: "wall",
					"data-dsh-prompt-ink-wall": "1",
					style: {
						display: "flex",
						gap: 4,
						alignItems: "flex-end",
						flexWrap: "wrap"
					}
				}, INK_HUES.map((hue) => h("div", {
					key: "h" + hue,
					"data-dsh-prompt-ink-hue-col": String(hue),
					style: {
						display: "flex",
						flexDirection: "column",
						gap: 4
					}
				}, inkShadesOf(hue).map((hex) => {
					const on = value.toLowerCase() === hex;
					return h("button", {
						key: hex,
						type: "button",
						"data-dsh-prompt-ink-cell": hex,
						"aria-pressed": on ? "true" : "false",
						title: hex,
						"aria-label": hex,
						style: {
							width: "1.5em",
							height: "1.15em",
							padding: 0,
							borderRadius: 5,
							cursor: "pointer",
							boxSizing: "border-box",
							background: hex,
							border: on ? "2px solid var(--dsw-alias-label-primary)" : "1px solid var(--dsw-alias-border-l1)"
						},
						onClick: () => pick(hex)
					});
				})))),
				h("div", {
					key: "row",
					"data-dsh-prompt-ink-row": "1",
					style: {
						display: "flex",
						alignItems: "center",
						gap: 8,
						flexWrap: "wrap"
					}
				}, [
					h("button", {
						key: "default",
						type: "button",
						"data-dsh-prompt-ink-default": "1",
						"aria-pressed": value === "" ? "true" : "false",
						title: t("colorDefault"),
						"aria-label": t("colorDefault"),
						style: {
							...inkRowCtlStyle,
							flex: "none",
							...value === "" ? inkRowCtlOnStyle : {}
						},
						onMouseDown: noStickyFocus,
						onClick: () => pick("")
					}, t("colorDefaultShort")),
					h("input", {
						key: "in",
						type: "text",
						value: typed,
						placeholder: t("colorHexPh"),
						"aria-label": t("colorHexPh"),
						"data-dsh-prompt-ink-hex": "1",
						style: {
							...inkRowCtlStyle,
							display: "inline-block",
							cursor: "text",
							width: "auto",
							flex: "1 1 8em",
							minWidth: "6em",
							background: "var(--dsw-alias-bg-layer-3)",
							outline: "none"
						},
						onChange: (e) => onHex(e.target.value)
					}),
					value ? h("label", {
						key: "ol",
						"data-dsh-prompt-ink-outline-row": "1",
						style: {
							...inkRowCtlStyle,
							flex: "none",
							userSelect: "none"
						}
					}, [h("input", {
						key: "cb",
						type: "checkbox",
						checked: outlineOn,
						"data-dsh-prompt-ink-outline": "1",
						style: {
							margin: 0,
							width: "1em",
							height: "1em",
							cursor: "pointer"
						},
						onChange: (e) => {
							props.onOutline && props.onOutline(!!(e.target && e.target.checked));
						}
					}), h("span", { key: "l" }, t("colorOutline"))]) : null,
					bad ? h("span", {
						key: "warn",
						"data-dsh-prompt-ink-warn": "1",
						style: {
							fontSize: "0.85em",
							color: "var(--dsw-specific-danger,#e06c75)"
						}
					}, t("colorOutOfBand")) : null
				])
			])])]) : null]);
		}
		/** 新建/编辑弹窗（模块级稳定组件，避免父级重渲染时被卸载重置） */
		function TemplateModal(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const lang = resolveLocale();
			const cardStyleScaled = {
				...modalCardStyle,
				fontSize: "calc(1em * 1)"
			};
			const editing = props.kind === "edit" && !!props.tpl;
			const s1 = react.useState(editing ? props.tpl.name : "");
			const name = s1[0];
			const setName = s1[1];
			const s2 = react.useState(editing ? templateLabels(props.tpl) : []);
			const labels = s2[0];
			const setLabels = s2[1];
			const s2b = react.useState("");
			const labelInput = s2b[0];
			const setLabelInput = s2b[1];
			const s3 = react.useState(editing ? props.tpl.body : "");
			const body = s3[0];
			const setBody = s3[1];
			const s4 = react.useState(editing ? inkColorOf(props.tpl) ?? null : null);
			const ink = s4[0];
			const setInk = s4[1];
			const s5 = react.useState(editing && inkColorOf(props.tpl) !== void 0 ? inkOutlineOf(props.tpl) : true);
			const outline = s5[0];
			const setOutline = s5[1];
			const errState = react.useState(null);
			const err = errState[0];
			const setErr = errState[1];
			const commitInput = () => {
				const fresh = normalizeLabels(labelInput);
				if (fresh.length === 0) {
					setLabelInput("");
					return;
				}
				setLabels(normalizeLabels([...labels, ...fresh]));
				setLabelInput("");
			};
			const doOk = () => {
				const nm = name.trim(), bd = trimBodyEdges(body);
				if (!nm) {
					setErr("nameRequired");
					return;
				}
				if (bd.length > 1e4) {
					setErr("bodyTooLong");
					return;
				}
				const checked = validateLabels([...labels, ...normalizeLabels(labelInput)]);
				if (!checked.ok) {
					setErr(checked.error);
					return;
				}
				props.onOk && props.onOk({
					name: nm,
					labels: checked.labels,
					body: bd,
					color: ink === null ? void 0 : ink,
					outline: outline ? true : false
				});
			};
			const known = allKnownLabels();
			const chipStyle = {
				display: "inline-flex",
				alignItems: "center",
				gap: 4,
				fontSize: "0.85em",
				color: "var(--dsw-alias-label-primary)",
				background: "var(--dsw-alias-bg-layer-3)",
				border: "1px solid var(--dsw-alias-border-l2)",
				padding: "1px 4px 1px 9px",
				borderRadius: 999,
				whiteSpace: "nowrap"
			};
			const chipXStyle = {
				border: 0,
				background: "transparent",
				color: "var(--dsw-alias-label-tertiary)",
				cursor: "pointer",
				fontSize: "1em",
				lineHeight: 1,
				padding: "0 2px",
				fontFamily: "var(--dsw-font-family)"
			};
			return h("div", {
				style: modalMaskStyle,
				"data-dsh-prompt-modal": "",
				"data-dsh-prompt-modal-kind": editing ? "edit" : "create",
				onClick: (e) => {
					if (e.target === e.currentTarget) props.onCancel();
				}
			}, [h("div", { style: {
				...cardStyleScaled,
				width: "min(640px, 94vw)",
				maxHeight: "92vh",
				overflowY: "auto"
			} }, [
				h("h3", { style: {
					fontSize: "1.08em",
					margin: 0
				} }, editing ? props.t("editTitle") : props.t("addTitle")),
				h("input", {
					style: modalFieldStyle,
					placeholder: props.t("namePh"),
					value: name,
					onChange: (e) => setName(e.target.value)
				}),
				h("div", { style: {
					display: "flex",
					flexWrap: "wrap",
					gap: 6
				} }, labels.map((l) => h("span", {
					key: l,
					style: chipStyle
				}, [l, h("button", {
					style: chipXStyle,
					title: props.t("removeLabel"),
					onClick: () => setLabels(labels.filter((x) => x !== l))
				}, "×")]))),
				h("input", {
					style: modalFieldStyle,
					placeholder: props.t("labelsPh"),
					value: labelInput,
					onChange: (e) => setLabelInput(e.target.value),
					onKeyDown: (e) => {
						if (e.key === "Enter") {
							e.preventDefault();
							commitInput();
						}
					},
					list: "dsh-prompt-labels"
				}),
				h("datalist", { id: "dsh-prompt-labels" }, known.map((w) => h("option", {
					key: w,
					value: w,
					label: displayWord(w, lang)
				}))),
				h("div", { style: {
					fontSize: "0.85em",
					color: "var(--dsw-alias-label-tertiary)"
				} }, props.t("labelsHint")),
				h(InkPicker, {
					key: "ink-picker",
					t: props.t,
					value: ink || "",
					name,
					outline,
					onOutline: (v) => setOutline(v),
					onChange: (v) => setInk(v)
				}),
				h("textarea", {
					style: {
						...modalFieldStyle,
						height: 200,
						resize: "vertical"
					},
					placeholder: props.t("bodyPh"),
					value: body,
					onChange: (e) => setBody(e.target.value)
				}),
				h("div", { style: {
					fontSize: "0.85em",
					color: "var(--dsw-alias-label-tertiary)"
				} }, props.t("bodyHint")),
				err ? h("div", { style: {
					fontSize: "0.92em",
					color: "var(--dsw-specific-danger,#e06c75)"
				} }, props.t(err)) : null,
				h("div", { style: modalBtnsStyle }, [h("button", {
					style: modalBtn(),
					onClick: props.onCancel
				}, props.t("cancel")), h("button", {
					style: modalBtn(true),
					onClick: doOk
				}, editing ? props.t("save") : props.t("addOk"))])
			])]);
		}
		/** 删除确认弹窗（同样模块级稳定组件） */
		function ConfirmDelete(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const cardStyleScaled = {
				...modalCardStyle,
				fontSize: "calc(1em * 1)"
			};
			return h("div", {
				style: modalMaskStyle,
				"data-dsh-prompt-modal": "",
				"data-dsh-prompt-modal-kind": "delete-confirm",
				onClick: (e) => {
					if (e.target === e.currentTarget) props.onCancel();
				}
			}, [h("div", { style: cardStyleScaled }, [
				h("h3", { style: {
					fontSize: "1.08em",
					margin: 0
				} }, props.t("delTitle")),
				h("div", { style: {
					fontSize: "0.96em",
					color: "var(--dsw-alias-label-tertiary)"
				} }, [
					props.t("delMsg"),
					h("span", { "data-dsh-prompt-chrome": "nameQuote" }, props.t("nameQuote").replace("{name}", props.tpl.name)),
					props.t("delUnrecover")
				]),
				h("div", { style: modalBtnsStyle }, [h("button", {
					style: modalBtn(),
					onClick: props.onCancel
				}, props.t("cancel")), h("button", {
					style: modalBtn(false, true),
					onClick: props.onOk
				}, props.t("delOk"))])
			])]);
		}
		function getReactDom() {
			if (typeof require === "function") try {
				return require("react-dom");
			} catch (e) {}
			if (typeof globalThis !== "undefined" && globalThis.ReactDOM) return globalThis.ReactDOM;
			return null;
		}
		/**
		* 顶层 Portal 底座（#21）：把 children 挂到 document.body，逃离宿主 slot 的祖先层叠上下文，
		* 使 z 在全局生效而非相对祖先生效。React 事件仍冒泡给 React 祖先（portal 语义），hover 门控不受影响。
		* 无 DOM（单测）或无 react-dom 时回退为内联渲染，保持 #14 回归覆盖。
		* 模块级稳定组件：与 TemplateModal 同理，避免父级重渲染时卸载重置。
		*/
		function TopPortal(props) {
			const react = getReact();
			if (!react) return null;
			const reactDom = getReactDom();
			if (typeof document === "undefined" || !reactDom || typeof reactDom.createPortal !== "function") return props.children;
			const attr = props.rootAttr || "data-dsh-prompt-top-root";
			const holder = react.useMemo(() => {
				try {
					const el = document.createElement("div");
					el.setAttribute(attr, "");
					return el;
				} catch (e) {
					return null;
				}
			}, [attr]);
			react.useEffect(() => {
				if (!holder) return;
				try {
					document.body.appendChild(holder);
				} catch (e) {}
				return () => {
					try {
						document.body.removeChild(holder);
					} catch (e) {}
				};
			}, [holder]);
			if (!holder) return props.children;
			return reactDom.createPortal(props.children, holder);
		}
		/**
		* 弹窗顶层 Portal（#21）：新增/编辑/删除确认弹窗经 TopPortal 挂到 body，
		* 逃离面板层叠上下文（compact 面板 PANEL_Z 上下文 / 设置页 settings.section 上下文）。
		* #40 起导出：更新弹窗复用同一套顶层机制与同一个 rootAttr（`test:issue-21` 钉着这条）。
		*/
		function ModalPortal(props) {
			const react = getReact();
			if (!react) return null;
			return react.createElement(TopPortal, { rootAttr: "data-dsh-prompt-modal-root" }, props.children);
		}
		/**
		* 浮层顶层 Portal（#21 R2）：compact 选择浮层经 TopPortal 挂到 body。
		* 真机 R1 证实：浮层留在 conversation.input.overlay 内时 PANEL_Z=9999 仍被右侧面板盖住——
		* 数值从不是问题（宿主面板 host z=25/面板 z=40/drop 遮罩 z=1000，见 dsh-better-sidebar 实测），
		* 问题是 slot 祖先层叠上下文把整棵子树压平。仅 overlay 实例（PanelHost）用，设置页保持内联。
		*/
		function PanelPortal(props) {
			const react = getReact();
			if (!react) return null;
			return react.createElement(TopPortal, { rootAttr: "data-dsh-prompt-panel-root" }, props.children);
		}
		function TemplateBrowser(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const { compact, inputActions, useInput } = props;
			const langState = react.useState(resolveLocale());
			const lang = langState[0];
			const setTick = react.useState(0)[1];
			const selectedState = react.useState(null);
			const selected = selectedState[0];
			const qState = react.useState("");
			const q = qState[0];
			const modalState = react.useState(null);
			const modal = modalState[0];
			const goHintState = react.useState(false);
			const goHint = goHintState[0];
			const goNavState = react.useState({
				phase: "idle",
				error: ""
			});
			const goNav = goNavState[0];
			/**
			* #77 设置页折叠（默认收起）：只渲染头行，列表整块不挂载。
			* 只认「compact 为假 + 调用方显式给了 collapsible」——悬浮面板永远是展开的，
			* 不传这个 prop 的挂载（含全部既有回归脚本）行为一字不动。
			*/
			const collapsible = !compact && !!props.collapsible;
			const listOpenState = react.useState(false);
			const listOpen = listOpenState[0];
			const showList = !collapsible || listOpen;
			const posState = react.useState(null);
			const pos = posState[0];
			const rootRef = react.useRef(null);
			const listRef = react.useRef(null);
			const highlightState = react.useState(null);
			const highlightId = highlightState[0];
			const hoverState = react.useState(null);
			const hoverId = hoverState[0];
			const pressedState = react.useState(null);
			const pressedId = pressedState[0];
			const expandedState = react.useState(/* @__PURE__ */ new Set());
			const expanded = expandedState[0];
			const toggleExpanded = (id) => {
				expandedState[1]((prev) => {
					const next = new Set(prev);
					if (next.has(id)) next.delete(id);
					else next.add(id);
					return next;
				});
			};
			const focusState = react.useState(false);
			const searchFocused = focusState[0];
			const compState = react.useState(false);
			const composing = compState[0];
			/** 抑制解除后补关窗（真 bug 修复的执行位，决策见 shouldCompensateClose）。
			* otherSuppressed 由调用方按“除本次解除项之外的剩余抑制理由”传入（闭包 state 现值）；
			* 指针位置经 :hover 只读探测。任何探测异常一律不排（沿旧行为）。 */
			const maybeCloseAfterSuppress = (otherSuppressed) => {
				try {
					if (!compact || otherSuppressed) return;
					const g = typeof globalThis !== "undefined" ? globalThis : null;
					const w = (typeof window !== "undefined" ? window : g && g.window) || null;
					let hoverCapable = false;
					try {
						hoverCapable = !!(w && typeof w.matchMedia === "function" && w.matchMedia("(hover: hover)") && w.matchMedia("(hover: hover)").matches);
					} catch (e) {
						hoverCapable = false;
					}
					if (!hoverCapable) return;
					const doc = typeof document !== "undefined" ? document : g && g.document || null;
					let entry = null;
					try {
						entry = doc && typeof doc.querySelector === "function" ? doc.querySelector("[data-dsh-prompt-entry]") : null;
					} catch (e) {
						entry = null;
					}
					const rootEl = rootRef ? rootRef.current : null;
					if (!shouldCompensateClose({
						compact,
						otherSuppressed,
						hoverCapable,
						entryHovered: matchesHover(entry),
						rootHovered: matchesHover(rootEl)
					})) return;
				} catch (e) {
					return;
				}
				schedulePanelClose(150);
			};
			react.useEffect(() => {
				logEvent$2("panel.open", {
					mode: compact ? "compact" : "full",
					rows: allTemplates().length
				});
			}, []);
			(react.useLayoutEffect || react.useEffect)(() => {
				if (!compact) return;
				let disposed = false;
				let raf = null;
				let timer = null;
				let tries = 0;
				const clearPending = () => {
					try {
						if (raf !== null && typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(raf);
						if (timer !== null) clearTimeout(timer);
					} catch (e) {}
					raf = null;
					timer = null;
				};
				const compute = () => {
					try {
						const btn = typeof document !== "undefined" ? document.querySelector("[data-dsh-prompt-entry]") : null;
						if (!btn) return false;
						const br = btn.getBoundingClientRect();
						if (br && br.width === 0 && br.height === 0 && br.left === 0 && br.top === 0) return false;
						const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
						const vh = typeof window !== "undefined" ? window.innerHeight : 800;
						const width = 560;
						let left = br.left;
						if (left < 8) left = 8;
						if (left + width > vw - 8) left = Math.max(8, vw - width - 8);
						if (!disposed) posState[1]({
							left,
							bottom: vh - br.top + 8
						});
						return true;
					} catch (e) {
						return false;
					}
				};
				const again = () => {
					raf = null;
					timer = null;
					if (disposed) return;
					if (compute()) return;
					if (++tries < 10) {
						if (typeof requestAnimationFrame !== "undefined") raf = requestAnimationFrame(again);
						else timer = setTimeout(again, 50);
					} else if (!disposed) {
						logEvent$2("panel.position.fail", { attempts: tries });
						posState[1]({
							left: 8,
							bottom: 8
						});
					}
				};
				again();
				const onResize = () => {
					compute();
				};
				if (typeof window !== "undefined") window.addEventListener("resize", onResize);
				return () => {
					disposed = true;
					clearPending();
					if (typeof window !== "undefined") window.removeEventListener("resize", onResize);
				};
			}, []);
			react.useEffect(() => subscribeLocale((l) => {
				langState[1](l);
			}), []);
			react.useEffect(() => {
				if (!compact) return;
				if (modal || searchFocused || composing) setHoverCloseSuppressed(true);
				else setHoverCloseSuppressed(false);
				return () => {
					setHoverCloseSuppressed(false);
				};
			}, [
				compact,
				!!modal,
				searchFocused,
				composing
			]);
			const refresh = () => setTick((n) => n + 1);
			const t = (k) => tr(lang, STR[k]);
			react.useEffect(() => {
				let on = true;
				ensureLoaded().then(() => {
					if (on) refresh();
				}, () => void 0);
				const off = subscribeStore(() => {
					if (on) refresh();
				});
				return () => {
					on = false;
					off();
				};
			}, []);
			const hide = loadHidePreset();
			const pool = applyHidePreset(allTemplates(), hide);
			const customs = pool.filter((x) => !x.builtin);
			const customWordSet = hide ? new Set(customs.reduce((acc, x) => acc.concat(templateLabels(x)), [])) : null;
			const effSelected = hide && selected !== null && (selected.kind === "scope" && selected.key === "preset" || selected.kind === "word" && !!customWordSet && !customWordSet.has(selected.word)) ? null : selected;
			const list = pool.filter((x) => {
				if (isNoFilter(effSelected)) return true;
				const sel = effSelected;
				if (sel.kind === "word") return matchLabel(x, sel.word);
				return sel.key === "preset" ? x.builtin : !x.builtin;
			});
			const ql = q.trim().toLowerCase();
			const filtered = ql ? list.filter((x) => templateHaystack(x).indexOf(ql) >= 0) : list;
			const sorted = compact ? sortedTemplatesBottomUp(filtered) : sortedTemplates(filtered);
			react.useEffect(() => {
				if (!compact) return;
				const el = listRef.current;
				if (!el) return;
				let raf1, raf2, tid;
				const scroll = () => {
					try {
						el.scrollTop = el.scrollHeight;
					} catch (e) {}
				};
				if (typeof requestAnimationFrame !== "undefined") raf1 = requestAnimationFrame(() => {
					raf2 = requestAnimationFrame(scroll);
					tid = setTimeout(scroll, 50);
				});
				else tid = setTimeout(scroll, 30);
				return () => {
					try {
						if (raf1) cancelAnimationFrame(raf1);
						if (raf2) cancelAnimationFrame(raf2);
						clearTimeout(tid);
					} catch (e) {}
				};
			}, [
				compact,
				selected,
				q,
				filtered.length,
				sorted.length
			]);
			const presetCount = hide ? 0 : PRESET_TEMPLATES.length;
			const customCount = customs.length;
			const base = "var(--dsw-alias-label-primary)";
			const muted = "var(--dsw-alias-label-secondary)";
			const dim = "var(--dsw-alias-label-tertiary)";
			const line = "1px solid var(--dsw-alias-border-l1)";
			const panelBottom = pos && typeof pos.bottom === "number" ? pos.bottom : 0;
			const panelStyle = compact ? {
				position: "fixed",
				left: pos && pos.left || 0,
				bottom: pos && pos.bottom || 0,
				visibility: pos ? "visible" : "hidden",
				zIndex: PANEL_Z,
				width: 560,
				maxHeight: "calc(100vh - " + panelBottom + "px - 8px)",
				display: "flex",
				flexDirection: "column",
				background: "var(--dsw-alias-bg-layer-1, var(--dsw-specific-menu))",
				backgroundColor: "var(--dsw-alias-bg-layer-1, var(--dsw-specific-menu))",
				border: "1px solid var(--dsw-alias-border-inverted)",
				borderRadius: 12,
				boxShadow: "var(--dsw-shadow-lv3)",
				overflow: "hidden",
				fontFamily: "var(--dsw-font-family)",
				fontSize: "var(--dsh-content-font-size, 14px)",
				color: base
			} : {
				display: "flex",
				flexDirection: "column",
				gap: 6,
				padding: "6px 8px",
				fontFamily: "var(--dsw-font-family)",
				fontSize: "var(--dsh-content-font-size, 14px)",
				color: base
			};
			const headStyle = {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				padding: "6px 8px",
				borderBottom: line,
				flexWrap: "wrap",
				rowGap: "0.15em",
				minWidth: 0
			};
			const titleStyle = {
				fontWeight: 700,
				fontSize: "1em",
				whiteSpace: "nowrap",
				flex: "none"
			};
			const addBtn = {
				width: 26,
				height: 26,
				borderRadius: 7,
				border: line,
				background: "var(--dsw-alias-bg-layer-3)",
				color: "var(--dsw-specific-accent,#f0a45c)",
				fontSize: "1.2em",
				lineHeight: 1,
				cursor: "pointer",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: 0
			};
			const closeBtn = {
				width: 26,
				height: 26,
				borderRadius: 7,
				border: line,
				background: "transparent",
				color: dim,
				fontSize: "1.2em",
				lineHeight: 1,
				cursor: "pointer",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: 0
			};
			const hideBtnStyle = { ...GHOST_PILL_STYLE };
			const hideToggleNode = (hookKey) => h("button", {
				key: hookKey,
				style: hideBtnStyle,
				"data-dsh-prompt-hide": "1",
				"aria-pressed": hide ? "true" : "false",
				title: t(hide ? "showPreset" : "hidePreset"),
				"aria-label": t(hide ? "showPreset" : "hidePreset"),
				onMouseDown: keepComposerFocus,
				onClick: () => {
					saveHidePreset(!hide);
					refresh();
				}
			}, h(PresetEyeIcon, { open: hide }), " " + t(hide ? "showPreset" : "hidePreset"));
			const cloudRowStyle = {
				display: "flex",
				gap: 4,
				padding: "3px 8px 0",
				flexWrap: "wrap"
			};
			const cloudBtn = (on) => ({
				padding: "2px 8px",
				borderRadius: 999,
				border: line,
				background: on ? "var(--dsw-alias-bg-layer-3)" : "transparent",
				color: on ? base : muted,
				cursor: "pointer",
				fontFamily: "var(--dsw-font-family)",
				fontSize: "0.85em"
			});
			const searchStyle = {
				margin: "5px 8px 4px",
				padding: "5px 9px",
				borderRadius: 8,
				border: line,
				background: "var(--dsw-alias-bg-layer-3)",
				color: base,
				fontFamily: "var(--dsw-font-family)",
				fontSize: "0.96em",
				outline: "none"
			};
			const searchStyleCompact = {
				...searchStyle,
				margin: 0,
				flex: "1 1 auto",
				minWidth: 0
			};
			const listStyle = compact ? {
				flex: "0 1 auto",
				minHeight: 0,
				overflow: "auto",
				padding: "2px 2px 4px",
				display: "flex",
				flexDirection: "column"
			} : { padding: "2px 2px 8px" };
			const itemStyle = {
				display: "flex",
				gap: 6,
				borderRadius: 8,
				cursor: "pointer",
				alignItems: compact ? "center" : "flex-start",
				padding: compact ? "3px 6px" : "4px 2px",
				transition: "background-color .12s ease"
			};
			const ROW_HOVER_BG = "var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-2, rgba(255,255,255,.06)))";
			const ROW_PRESSED_BG = "var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-layer-3))";
			const pinStyle = (on) => ({
				flex: "none",
				width: 20,
				height: 20,
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				cursor: "pointer",
				border: 0,
				background: "transparent",
				borderRadius: 6
			});
			const nmStyle = {
				flex: "0 1 auto",
				minWidth: 0,
				fontSize: "0.98em",
				color: base,
				fontWeight: 500,
				whiteSpace: "nowrap",
				overflow: "hidden",
				textOverflow: "ellipsis"
			};
			const subStyle = {
				display: "block",
				fontSize: "0.85em",
				color: dim,
				whiteSpace: "nowrap",
				overflow: "hidden",
				textOverflow: "ellipsis"
			};
			const tagStyle = {
				flex: "none",
				fontSize: "0.7em",
				fontWeight: 500,
				color: muted,
				background: "var(--dsw-alias-bg-layer-3)",
				border: "1px solid var(--dsw-alias-border-l2)",
				padding: "0 7px",
				borderRadius: 999,
				lineHeight: "15px",
				letterSpacing: "0.02em",
				whiteSpace: "nowrap"
			};
			const actStyle = {
				display: "flex",
				gap: 4,
				flex: "none"
			};
			const actBtn = (danger) => ({
				border: line,
				background: "transparent",
				color: danger ? "var(--dsw-specific-danger,#e06c75)" : dim,
				cursor: "pointer",
				fontSize: "0.85em",
				padding: "1px 8px",
				borderRadius: 999,
				fontFamily: "var(--dsw-font-family)",
				whiteSpace: "nowrap"
			});
			const footLink = {
				color: "var(--dsw-specific-accent,#f0a45c)",
				cursor: "pointer",
				textDecoration: "none",
				background: "transparent",
				border: 0,
				fontFamily: "var(--dsw-font-family)",
				fontSize: "0.85em"
			};
			const handlePick = (x) => {
				onPick(x, useInput, inputActions);
			};
			const handlePin = (e, x) => {
				e.stopPropagation();
				if (!togglePin(x.id).ok) alert(t("pinFull"));
				refresh();
			};
			const handleCopy = (e, id) => {
				e.stopPropagation();
				const c = copyPresetToCustom(id, tr(lang, STR.copySuffix));
				if (!c) return;
				togglePin(c.id);
				selectedState[1](scopeSelection(SCOPE_CUSTOM));
				highlightState[1](c.id);
				refresh();
				setTimeout(() => {
					highlightState[1](null);
					try {
						const el = typeof document !== "undefined" ? document.querySelector("[data-dsh-prompt-id=\"" + c.id + "\"]") : null;
						if (el) el.scrollIntoView({ block: "nearest" });
					} catch (err) {}
				}, 1600);
			};
			const handleDel = (e, x) => {
				e.stopPropagation();
				modalState[1]({
					kind: "del",
					t: x
				});
			};
			const handleEdit = (e, x) => {
				e.stopPropagation();
				modalState[1]({
					kind: "edit",
					t: x
				});
			};
			let modalNode = null;
			if (modal) {
				if (modal.kind === "add" || modal.kind === "edit") modalNode = h(ModalPortal, { key: "portal-tplmodal-" + modal.kind + (modal.t ? "-" + modal.t.id : "") }, [h("div", { key: "tplmodal-" + modal.kind + (modal.t ? "-" + modal.t.id : "") }, [h(TemplateModal, {
					kind: modal.kind,
					tpl: modal.t,
					t,
					onCancel: () => {
						setHoverCloseSuppressed(false);
						modalState[1](null);
						maybeCloseAfterSuppress(searchFocused || composing || searchFocused || composing);
					},
					onOk: (f) => {
						if (modal.kind === "edit" && modal.t) updateCustom(modal.t.id, f);
						else addCustom(f.name, f.labels, f.body, f.color || void 0, f.outline === false ? false : void 0);
						setHoverCloseSuppressed(false);
						modalState[1](null);
						maybeCloseAfterSuppress(searchFocused || composing || searchFocused || composing);
						refresh();
					}
				})])]);
				else if (modal.kind === "del" && modal.t) modalNode = h(ModalPortal, { key: "portal-del-" + modal.t.id }, [h("div", { key: "del-" + modal.t.id }, [h(ConfirmDelete, {
					tpl: modal.t,
					t,
					onCancel: () => {
						setHoverCloseSuppressed(false);
						modalState[1](null);
						maybeCloseAfterSuppress(searchFocused || composing || searchFocused || composing);
					},
					onOk: () => {
						removeCustom(modal.t.id);
						setHoverCloseSuppressed(false);
						modalState[1](null);
						maybeCloseAfterSuppress(searchFocused || composing || searchFocused || composing);
						refresh();
					}
				})])]);
			}
			const cloudWords = actionCloudLabels().filter((c) => !customWordSet || customWordSet.has(c));
			const cloudNodes = h("div", {
				style: cloudRowStyle,
				"data-dsh-prompt-cloud": "1"
			}, [
				h("button", {
					key: "scope-all",
					style: cloudBtn(isNoFilter(effSelected)),
					"data-dsh-prompt-scope": "all",
					"data-dsh-prompt-chrome": "tabAll",
					onClick: () => {
						selectedState[1](toggleScope(selected, "all"));
						refresh();
					}
				}, t("tabAll")),
				hide ? null : h("button", {
					key: "scope-preset",
					style: cloudBtn(selectionActive(selected, SCOPE_PRESET)),
					"data-dsh-prompt-scope": SCOPE_PRESET,
					"data-dsh-prompt-chrome": "scopePreset",
					onClick: () => {
						selectedState[1](toggleScope(selected, SCOPE_PRESET));
						refresh();
					}
				}, t("scopePreset")),
				h("button", {
					key: "scope-custom",
					style: cloudBtn(selectionActive(selected, SCOPE_CUSTOM)),
					"data-dsh-prompt-scope": SCOPE_CUSTOM,
					"data-dsh-prompt-chrome": "tabCustom",
					onClick: () => {
						selectedState[1](toggleScope(selected, SCOPE_CUSTOM));
						refresh();
					}
				}, t("tabCustom")),
				...cloudWords.map((c) => h("button", {
					key: c,
					style: cloudBtn(wordActive(effSelected, c)),
					onClick: () => {
						selectedState[1](toggleWord(selected, c));
						refresh();
					}
				}, displayWord(c, lang)))
			]);
			const rows = sorted.map((x) => {
				const pinned = isPinned(x.id);
				const custom = !x.builtin;
				const ink = inkColorOf(x);
				const tint = ink !== void 0 && inkOutlineOf(x);
				const acts = custom ? h("span", {
					style: actStyle,
					"data-dsh-prompt-act": "1"
				}, [h("button", {
					style: actBtn(),
					onClick: (e) => handleEdit(e, x)
				}, t("edit")), h("button", {
					style: actBtn(true),
					onClick: (e) => handleDel(e, x)
				}, t("del"))]) : h("span", {
					style: actStyle,
					"data-dsh-prompt-act": "1"
				}, [h("button", {
					style: actBtn(),
					onClick: (e) => handleCopy(e, x.id)
				}, t("copy"))]);
				const isPressed = pressedId === x.id;
				const isHover = hoverId === x.id;
				const itemBg = isPressed ? ROW_PRESSED_BG : isHover ? ROW_HOVER_BG : highlightId === x.id ? ROW_HOVER_BG : void 0;
				const itemOutline = isPressed ? "1px solid var(--dsw-alias-border-l1)" : void 0;
				const intro = firstLineIntro(x.body);
				const usageN = loadUsage()[x.id] || 0;
				const usageTitle = t("usageTitle").replace("{n}", String(usageN));
				const usageStyle = {
					flex: "none",
					fontSize: "0.75em",
					color: "var(--dsw-alias-label-tertiary)",
					minWidth: "4ch",
					textAlign: "right",
					fontVariantNumeric: "tabular-nums",
					fontFeatureSettings: "\"tnum\"",
					whiteSpace: "nowrap"
				};
				if (compact) {
					const rowInteract = {
						onMouseEnter: () => hoverState[1](x.id),
						onMouseLeave: () => {
							hoverState[1](null);
							pressedState[1]((cur) => cur === x.id ? null : cur);
						},
						onMouseDown: (e) => {
							keepComposerFocus(e);
							pressedState[1](x.id);
						},
						onMouseUp: () => pressedState[1](null),
						onPointerDown: () => pressedState[1](x.id),
						onPointerUp: () => pressedState[1](null),
						onPointerCancel: () => pressedState[1](null),
						onFocus: () => hoverState[1](x.id),
						onBlur: () => hoverState[1](null)
					};
					return h("div", {
						key: x.id,
						style: {
							...itemStyle,
							background: itemBg,
							outline: itemOutline,
							minWidth: 0
						},
						"data-dsh-prompt-id": x.id,
						"data-dsh-prompt-row-role": "insert",
						"data-dsh-prompt-row-name": displayLabelString(x, lang),
						"data-dsh-prompt-row-labels": templateLabels(x).join(","),
						"data-dsh-prompt-row-preview": intro,
						"data-dsh-prompt-chrome": "insertHint",
						"data-dsh-prompt-chrome-kind": "title",
						...rowInteract,
						onClick: () => handlePick(x),
						title: displayLabelString(x, lang) + " · " + t("insertHint")
					}, [
						h("button", {
							style: pinStyle(pinned),
							title: t("pin"),
							"data-dsh-prompt-pin": "1",
							onClick: (e) => handlePin(e, x)
						}, [h("svg", {
							width: 14,
							height: 14,
							viewBox: "0 0 24 24",
							fill: pinned ? "var(--dsw-specific-accent,#f0a45c)" : "none",
							stroke: pinned ? "var(--dsw-specific-accent,#f0a45c)" : dim,
							strokeWidth: 1.8,
							strokeLinecap: "round",
							strokeLinejoin: "round",
							style: { display: "block" }
						}, [h("path", { d: "M12 17v5" }), h("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1z" })])]),
						h("span", { style: {
							flex: 1,
							minWidth: 0,
							display: "flex",
							alignItems: "baseline",
							gap: 6,
							overflow: "hidden",
							...ink ? {
								paddingBlock: 2,
								marginBlock: -2,
								paddingInline: 2,
								marginInline: -2
							} : {}
						} }, [
							h("span", {
								style: {
									flex: "none",
									fontSize: "0.95em",
									color: ink || base,
									fontWeight: 600,
									whiteSpace: "nowrap"
								},
								...tint ? { [INK_TINT_ATTR]: "" } : {}
							}, x.name),
							h("span", {
								style: {
									flex: "0 1 auto",
									minWidth: 0,
									fontSize: "0.8em",
									color: muted,
									whiteSpace: "nowrap",
									overflow: "hidden",
									textOverflow: "ellipsis"
								},
								...templateLabels(x).indexOf("自定义") >= 0 ? { "data-dsh-prompt-chrome": "labelFallback" } : {}
							}, displayLabelString(x, lang)),
							h("span", { style: {
								flex: "1 1 auto",
								minWidth: 0,
								fontSize: "0.85em",
								color: dim,
								whiteSpace: "nowrap",
								overflow: "hidden",
								textOverflow: "ellipsis"
							} }, intro)
						]),
						h("span", { style: actStyle }, acts),
						h("span", {
							style: usageStyle,
							"data-dsh-prompt-chrome": "usageTitle",
							"data-dsh-prompt-chrome-kind": "title",
							title: usageTitle
						}, String(usageN))
					]);
				}
				return h("div", {
					key: x.id,
					style: {
						...itemStyle,
						cursor: "pointer",
						background: itemBg
					},
					"data-dsh-prompt-id": x.id,
					"data-dsh-prompt-row-role": "settings",
					"data-dsh-prompt-row-name": displayLabelString(x, lang),
					"data-dsh-prompt-row-labels": templateLabels(x).join(","),
					"data-dsh-prompt-row-preview": intro,
					"data-dsh-prompt-chrome": "rowExpandHint",
					"data-dsh-prompt-chrome-kind": "title",
					title: displayLabelString(x, lang) + " · " + t("rowExpandHint"),
					"aria-expanded": expanded.has(x.id) ? "true" : "false",
					onClick: () => toggleExpanded(x.id)
				}, [
					h("div", { style: {
						flex: "none",
						paddingTop: 2
					} }, [h("button", {
						style: pinStyle(pinned),
						title: t("pin"),
						"data-dsh-prompt-pin": "1",
						onClick: (e) => handlePin(e, x)
					}, [h("svg", {
						width: 14,
						height: 14,
						viewBox: "0 0 24 24",
						fill: pinned ? "var(--dsw-specific-accent,#f0a45c)" : "none",
						stroke: pinned ? "var(--dsw-specific-accent,#f0a45c)" : dim,
						strokeWidth: 1.8,
						strokeLinecap: "round",
						strokeLinejoin: "round",
						style: { display: "block" }
					}, [h("path", { d: "M12 17v5" }), h("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1z" })])])]),
					h("div", { style: {
						flex: 1,
						minWidth: 0,
						display: "flex",
						flexDirection: "column",
						gap: 1,
						overflow: "hidden"
					} }, [h("div", { style: {
						display: "flex",
						alignItems: "center",
						gap: 6,
						minWidth: 0,
						overflow: "hidden",
						...ink ? {
							paddingBlock: 2,
							marginBlock: -2,
							paddingInline: 2,
							marginInline: -2
						} : {}
					} }, [
						h("span", {
							style: {
								flex: "none",
								fontSize: "0.75em",
								color: dim,
								width: "1.2em",
								textAlign: "center",
								lineHeight: 1
							},
							"aria-hidden": "true"
						}, expanded.has(x.id) ? "▾" : "▸"),
						h("span", {
							style: ink ? {
								...nmStyle,
								color: ink,
								paddingBlock: 2,
								marginBlock: -2,
								paddingInline: 2,
								marginInline: -2
							} : nmStyle,
							...tint ? { [INK_TINT_ATTR]: "" } : {}
						}, x.name),
						h("span", {
							style: tagStyle,
							...templateLabels(x).indexOf("自定义") >= 0 ? { "data-dsh-prompt-chrome": "labelFallback" } : {}
						}, displayLabelString(x, lang))
					]), expanded.has(x.id) ? h("span", { style: subStyle }, oneLinePreview(x.body).slice(0, 44) + "…") : null]),
					h("div", { style: {
						flex: "none",
						display: "flex",
						alignItems: "center",
						gap: 4,
						paddingTop: 2
					} }, [acts]),
					h("span", {
						style: {
							...usageStyle,
							paddingTop: 2
						},
						"data-dsh-prompt-chrome": "usageTitle",
						"data-dsh-prompt-chrome-kind": "title",
						title: usageTitle
					}, String(usageN))
				]);
			});
			const listNode = rows.length > 0 ? h("div", {
				ref: compact ? listRef : null,
				"data-dsh-prompt-list": compact ? "1" : void 0,
				"data-dsh-prompt-panel-surface": "list",
				style: listStyle
			}, rows) : h("div", {
				"data-dsh-prompt-list": compact ? "1" : void 0,
				"data-dsh-prompt-panel-surface": "list",
				style: {
					...compact ? {} : { height: 360 },
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					color: dim,
					fontSize: "0.92em",
					padding: "2px 2px 8px"
				}
			}, t("noMatch"));
			const footer = null;
			const searchNode = showList ? h("input", {
				style: compact ? searchStyleCompact : searchStyle,
				placeholder: t("searchPh"),
				value: q,
				onChange: (e) => qState[1](e.target.value),
				"data-dsh-prompt-search": "1",
				onFocus: () => {
					focusState[1](true);
					if (compact) setHoverCloseSuppressed(true);
				},
				onBlur: () => {
					focusState[1](false);
					if (compact && !composing && !modal) setHoverCloseSuppressed(false);
					maybeCloseAfterSuppress(!!modal || composing || searchFocused || composing);
				},
				onCompositionStart: () => {
					compState[1](true);
					if (compact) setHoverCloseSuppressed(true);
				},
				onCompositionEnd: (e) => {
					compState[1](false);
					try {
						const v = e && e.target && typeof e.target.value === "string" ? e.target.value : null;
						if (v !== null) qState[1](v);
					} catch (err) {}
					if (compact && !modal && !searchFocused) setHoverCloseSuppressed(false);
					maybeCloseAfterSuppress(!!modal || searchFocused || searchFocused || composing);
				}
			}) : null;
			const countsText = t("presetCount") + " " + presetCount + " · " + t("customCount") + " " + customCount;
			const barNode = h("div", {
				key: "dsh-prompt-bar",
				"data-dsh-prompt-bar": "1",
				"data-dsh-prompt-panel-surface": "bar",
				style: {
					flex: "none",
					display: "flex",
					flexDirection: "column",
					borderTop: line
				}
			}, [cloudNodes, h("div", {
				key: "bar-row",
				"data-dsh-prompt-row": "1",
				style: {
					display: "flex",
					alignItems: "center",
					gap: 6,
					padding: "6px 8px 4px",
					flexWrap: "nowrap"
				}
			}, [
				searchNode,
				h("span", {
					key: "counts",
					"data-dsh-prompt-counts": "1",
					title: countsText,
					"aria-label": countsText,
					style: {
						fontSize: "0.85em",
						color: dim,
						whiteSpace: "nowrap",
						flex: "none"
					}
				}, String(rows.length)),
				h("button", {
					key: "add",
					"data-dsh-prompt-chrome": "plusGlyph",
					title: t("add"),
					style: {
						...addBtn,
						width: "auto",
						height: "auto",
						padding: "0.51em 0.93em",
						borderRadius: "0.54em",
						fontSize: "0.92em",
						whiteSpace: "nowrap",
						flex: "none"
					},
					onClick: () => modalState[1]({ kind: "add" })
				}, t("plusGlyph") + " " + t("addShort")),
				hideToggleNode("hide"),
				h(TriggerModeButton, {
					key: "trigger",
					hover: loadHoverTrigger(),
					lang
				}),
				h("button", {
					key: "go-settings",
					style: {
						...footLink,
						whiteSpace: "nowrap",
						textAlign: "right",
						flex: "none"
					},
					"data-dsh-prompt-chrome": "goSettings",
					"data-dsh-prompt-go-settings-state": goNav.phase,
					"data-dsh-prompt-go-settings-error": goNav.phase === "failed" ? goNav.error : void 0,
					title: goHint ? t("goSettingsFail") : t("goSettings"),
					"aria-label": goHint ? t("goSettingsFail") : t("goSettings"),
					onClick: () => {
						goNavState[1]({
							phase: "navigating",
							error: ""
						});
						emitGoSettings((ok, error) => {
							if (ok) {
								goNavState[1]({
									phase: "ok",
									error: ""
								});
								setPanelOpen(false);
								return;
							}
							goNavState[1]({
								phase: "failed",
								error: error || "unknown"
							});
							goHintState[1](true);
							try {
								setTimeout(() => goHintState[1](false), 4e3);
							} catch (e) {}
						});
					}
				}, goHint ? t("goSettingsFail") : t("goSettingsShort")),
				h("button", {
					key: "close",
					style: {
						...closeBtn,
						flex: "none"
					},
					title: t("close"),
					"aria-label": t("close"),
					"data-dsh-prompt-close": "1",
					onMouseDown: keepComposerFocus,
					onClick: () => setPanelOpen(false)
				}, "×")
			])]);
			const compactBar = compact ? barNode : null;
			return h("div", {
				ref: rootRef,
				style: panelStyle,
				...compact ? {
					onMouseEnter: () => cancelPanelClose(),
					onMouseLeave: () => {
						if (modal || searchFocused || composing) return;
						schedulePanelClose(150);
					}
				} : null
			}, compact ? [
				useInput ? h(DraftTap, {
					key: "dsh-prompt-draft-tap",
					useInput
				}) : null,
				showList ? listNode : null,
				compactBar,
				modalNode
			] : [
				useInput ? h(DraftTap, {
					key: "dsh-prompt-draft-tap",
					useInput
				}) : null,
				h("div", {
					style: collapsible ? {
						...headStyle,
						cursor: "pointer",
						borderBottom: showList ? line : "none"
					} : headStyle,
					...collapsible ? {
						role: "button",
						tabIndex: 0,
						"aria-expanded": showList ? "true" : "false",
						title: t("templatesToggleHint"),
						"data-dsh-prompt-templates-toggle": "",
						onClick: () => listOpenState[1](!listOpen),
						onKeyDown: (e) => {
							if (!e) return;
							if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
								if (typeof e.preventDefault === "function") e.preventDefault();
								listOpenState[1](!listOpen);
							}
						}
					} : null
				}, [
					h(PromptMark, { size: 15 }),
					h("span", { style: titleStyle }, t("panelTitle")),
					h("span", { style: {
						fontSize: "0.85em",
						color: dim,
						marginLeft: 6,
						whiteSpace: "nowrap",
						flex: "none"
					} }, t("presetCount") + " " + presetCount + " · " + t("customCount") + " " + customCount),
					h("div", { style: {
						flex: 1,
						minWidth: 0
					} }),
					h("button", {
						style: {
							...addBtn,
							width: "auto",
							height: "auto",
							padding: "0.51em 0.93em",
							borderRadius: "0.54em",
							fontSize: "0.92em",
							whiteSpace: "nowrap",
							flex: "none"
						},
						"data-dsh-prompt-chrome": "plusGlyph",
						title: t("add"),
						onClick: (e) => {
							if (e && typeof e.stopPropagation === "function") e.stopPropagation();
							modalState[1]({ kind: "add" });
						}
					}, t("plusGlyph") + " " + t("addShort")),
					collapsible ? h("span", {
						key: "caret",
						"aria-hidden": "true",
						style: {
							fontSize: "1em",
							color: dim,
							marginLeft: 8,
							flex: "none",
							display: "inline-block",
							transform: showList ? "rotate(90deg)" : "none"
						}
					}, "›") : null
				]),
				showList ? cloudNodes : null,
				searchNode,
				showList ? listNode : null,
				footer,
				modalNode
			]);
		}
		/** 面板 → 设置页跳转（宿主 settings 路由：由 index.ts 注册）。
		*  #149：跳转是异步 DOM 兜底，失败要能报出来 —— 可选 done(ok) 回调；
		*  旧调用方（remote.openRemoteSettings / globalThis.__dshPromptGoSettings）不传回调，行为不变。
		*  #190：done 追加第二个参数 error（失败原因码，供 data-dsh-prompt-go-settings-error）；旧回调
		*  `(ok) => …` 语法上完全兼容（多传一个实参不影响只声明一个形参的函数）。 */
		let goSettingsHandler = null;
		function setGoSettingsHandler(fn) {
			goSettingsHandler = fn;
		}
		function emitGoSettings(done) {
			const fn = goSettingsHandler;
			if (!fn) {
				if (done) try {
					done(false, "no-handler");
				} catch (e) {}
				return;
			}
			try {
				fn(done);
			} catch (e) {
				if (done) try {
					done(false, "exception");
				} catch (err) {}
			}
		}
		/** 点击瞬间现场探针（#61 真机仍覆盖：draftChars 全 0，字活在 textarea/store 之外）。
		* 只记 DOM 计数与桥形状，不记任何正文；位图顺序冻结（见 pick.probe 的 guard）。 */
		const PICK_ACT_NAMES = [
			"setDraft",
			"insert",
			"insertText",
			"appendText",
			"setValue",
			"setText",
			"focus",
			"clear"
		];
		function pickProbe(useInput, inputActions) {
			try {
				let textareas = -1;
				let activeKind = "none";
				let editables = -1;
				try {
					if (typeof document !== "undefined") {
						if (document.querySelectorAll) {
							textareas = document.querySelectorAll("textarea").length;
							editables = document.querySelectorAll("[contenteditable=\"true\"]").length;
						}
						const ae = document.activeElement;
						activeKind = ae && ae.tagName || "none";
					}
				} catch (e) {}
				let storeChars = tapSeen ? tapDraft.length : -1;
				let hasSub = 0;
				try {
					if (useInput && typeof useInput.subscribe === "function") hasSub = 1;
				} catch (e) {}
				let actMask = 0;
				try {
					if (inputActions) for (let i = 0; i < PICK_ACT_NAMES.length; i++) try {
						if (typeof inputActions[PICK_ACT_NAMES[i]] === "function") actMask |= 1 << i;
					} catch (e) {}
				} catch (e) {}
				logEvent$2("pick.probe", {
					textareas,
					activeKind,
					editables,
					storeChars,
					actMask,
					hasSub
				});
			} catch (e) {}
		}
		/** 记一条日志事件。出口只有一个：日志能力装进 globalThis.__dshPromptLog 的那个实例。
		*  走槽而不是 import 的原因：本仓既有回归脚本会把客户端模块逐个转译后单独 require
		*  （scripts/.rt-tmp/*.cjs），而单文件 bundle 里也没有可用的模块内 require——槽是两边都能用的唯一机制。
		*  能力缺席时是空操作，绝不因为记日志失败而影响功能。 */
		function logEvent$2(event, fields) {
			try {
				const log = globalThis.__dshPromptLog;
				if (log && typeof log.log === "function") log.log(event, fields);
			} catch (e) {}
		}
		//#endregion
		//#region src/client/style-ownership.ts
		/**
		* 宿主样式归属账本（infra）（#171 N6：可 import 者 —— entry-button、host-content-font、index）。
		* 跑浏览器 bundle 线；禁被 src/update/host 进口（DO-NOT-IMPORT），禁跨运行时进口。
		*/
		/**
		* dsh-prompt — 运行时 <style> 归属（#146）
		*
		* DSH 宿主用 `<style>` 上的 `data-plugin` 维护样式归属账本：插件物化时认领
		* 所有无归属的 `<style>`，插件重载/回收时删除自己名下的 `<style>`。
		* 自家 6 枚运行时样式（picker 动画 / entry 窄屏 / remote 反馈 / 宿主内容字 / rows / assistant）
		* 共 4 处注入点（hostfont 的三条桥自 #148 起共用本文件的 applyOwnedStyle，不再各写一份拷贝）；
		* 若只写私有标记 `data-dsh-prompt-style` 而不写 `data-plugin`，就会被随后物化的
		* 别的插件误认领、对方重载时被连带删除且不会恢复。
		*
		* 约定（对抗审查补丁已认可）：
		* - 归属键恒为包名，唯一真相 = `package.json:name` = `cordis.patch.yml:id/name`
		*   （= `dsh-prompt`），收敛在此单常量，不在各注入点散写字面量；
		* - 私有标记 `data-dsh-prompt-style` 保留（幂等/排查用），查询键
		*   `style[data-dsh-prompt-style="..."]` 保持不变（现有 test-issue-66/112 mock
		*   靠它精确匹配）；
		* - 只给自家样式打标，禁止触碰非自家 `<style>`；
		* - 全程 fail-soft：无 DOM / 方法缺席 / 异常一律静默，不影响调用方渲染，
		*   不记新日志、不进持久化。
		*/
		const STYLE_OWNER_ID = "dsh-prompt";
		const STYLE_OWNER_ATTR = "data-plugin";
		const STYLE_MARKER_ATTR = "data-dsh-prompt-style";
		/** 查询键（与历史字面量逐字一致）：style[data-dsh-prompt-style="<marker>"] */
		function selectorForMarker(markerId) {
			return "style[data-dsh-prompt-style=\"" + markerId + "\"]";
		}
		function readOwner(el) {
			try {
				if (!el) return null;
				if (typeof el.getAttribute === "function") {
					const v = el.getAttribute(STYLE_OWNER_ATTR);
					return typeof v === "string" ? v : v == null ? null : String(v);
				}
				if (el.attrs && typeof el.attrs === "object") {
					const v = el.attrs[STYLE_OWNER_ATTR];
					return typeof v === "string" ? v : v == null ? null : String(v);
				}
				if (el.dataset && typeof el.dataset === "object") {
					const v = el.dataset.plugin;
					return typeof v === "string" ? v : v == null ? null : String(v);
				}
			} catch (e) {}
			return null;
		}
		/** 是否已正确归属（值全等于归属键） */
		function isOwnedStyleTag(el) {
			try {
				return readOwner(el) === STYLE_OWNER_ID;
			} catch (e) {
				return false;
			}
		}
		/**
		* 打上归属（新建边用；幂等，可重复调用）。
		* 先写 `data-plugin` 再写私有标记是调用方的顺序，本函数只保证归属位正确。
		*/
		function markOwnedStyleTag(el) {
			try {
				const tag = el;
				if (!tag) return;
				if (typeof tag.setAttribute === "function") {
					try {
						tag.setAttribute(STYLE_OWNER_ATTR, STYLE_OWNER_ID);
					} catch (e) {}
					return;
				}
				try {
					if (tag.attrs && typeof tag.attrs === "object") tag.attrs[STYLE_OWNER_ATTR] = STYLE_OWNER_ID;
				} catch (e) {}
			} catch (e) {}
		}
		/**
		* 保证归属正确（收养边 / 更新边 / 闩命中边用）：
		* 已正确归属则 no-op，否则补上。永不抛。
		*/
		function ensureOwnedStyleTag(el) {
			try {
				if (isOwnedStyleTag(el)) return;
				markOwnedStyleTag(el);
			} catch (e) {}
		}
		/** DOM 句柄（无 DOM / 无 head → null）；调用方拿到 null 即静默 no-op */
		function styleDocument() {
			try {
				const g = globalThis;
				const doc = g && g.document;
				if (!doc || typeof doc.createElement !== "function" || !doc.head) return null;
				return doc;
			} catch (e) {}
			return null;
		}
		/** 读元素私有标记（有 getAttribute 走属性，极简 mock 的 attrs 字典兜底） */
		function readMarker(el) {
			try {
				if (!el) return null;
				if (typeof el.getAttribute === "function") {
					const v = el.getAttribute(STYLE_MARKER_ATTR);
					return typeof v === "string" ? v : null;
				}
				const v = el.attrs && el.attrs["data-dsh-prompt-style"];
				return typeof v === "string" ? v : null;
			} catch (e) {}
			return null;
		}
		/**
		* 查自家样式段：选择器命中后**复核私有标记逐字相等**。
		* 复核是必要的：选择器盲的假 DOM（老测试桩 `querySelector: () => head[0]`）会返回别家段，
		* 不核对就会改写/摘掉别家桥的样式；宁可当作没找到（新建一份），也绝不误伤非自家 <style>。
		*/
		function findOwnedStyle(doc, markerId) {
			try {
				if (typeof doc.querySelector !== "function") return null;
				const el = doc.querySelector(selectorForMarker(markerId));
				return readMarker(el) === markerId ? el : null;
			} catch (e) {}
			return null;
		}
		/** 同标记的其余副本（双份 bundle / 外部克隆会留下旧值副本；同权重时文档更后者胜 ⇒ 必须清掉） */
		function extraOwnedStyles(doc, markerId) {
			const out = [];
			try {
				if (typeof doc.querySelectorAll !== "function") return out;
				const all = doc.querySelectorAll(selectorForMarker(markerId));
				if (!all || typeof all.length !== "number") return out;
				for (let i = 0; i < all.length; i++) if (readMarker(all[i]) === markerId) out.push(all[i]);
			} catch (e) {}
			return out;
		}
		function removeTag(el) {
			try {
				if (!el) return;
				if (el.parentNode && typeof el.parentNode.removeChild === "function") el.parentNode.removeChild(el);
				else if (typeof el.remove === "function") el.remove();
			} catch (e) {}
		}
		/**
		* 写入/更新自家样式段（幂等）。同值短路：偏好变更（滑块每档一次）会反复调到，
		* 同 css 不重写 textContent，免掉无谓的样式重算。
		*/
		function applyOwnedStyle(doc, markerId, css) {
			try {
				const prev = findOwnedStyle(doc, markerId);
				if (prev) {
					ensureOwnedStyleTag(prev);
					if (prev.textContent !== css) try {
						prev.textContent = css;
					} catch (e) {}
					for (const dup of extraOwnedStyles(doc, markerId)) if (dup !== prev) removeTag(dup);
					return;
				}
			} catch (e) {}
			try {
				const tag = doc.createElement("style");
				if (!tag || typeof tag.setAttribute !== "function") return;
				markOwnedStyleTag(tag);
				tag.setAttribute(STYLE_MARKER_ATTR, markerId);
				try {
					tag.textContent = css;
				} catch (e) {}
				doc.head.appendChild(tag);
				for (const dup of extraOwnedStyles(doc, markerId)) if (dup !== tag) removeTag(dup);
			} catch (e) {}
		}
		//#endregion
		//#region src/client/entry-button.ts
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
		/**
		* 悬停/按下底色：内联 style 写不了伪类，必须一段自家样式表。
		* 只用宿主交互令牌（不写死色值、不加 !important），并交给归属缝登记，
		* 卸载/换页面时由宿主样式账本统一回收。
		*/
		const ENTRY_STYLE_ID = "dsh-prompt-entry";
		const ENTRY_CSS = ["[data-dsh-prompt-entry]:hover { background: var(--dsw-alias-interactive-bg-hover); }", "[data-dsh-prompt-entry]:active { background: var(--dsw-alias-interactive-bg-active); }"].join("\n");
		let entryStyleReady = false;
		/** 注入悬停样式（幂等；任何失败都不影响按钮本身可用） */
		function ensureEntryStyle() {
			if (entryStyleReady) return;
			try {
				applyOwnedStyle(styleDocument(), ENTRY_STYLE_ID, ENTRY_CSS);
				entryStyleReady = true;
			} catch (e) {}
		}
		/**
		* #112 同手势宽限：hover 开窗后多久内的跟进单击仍算"同一手势"（保持开）。
		* 鼠标 hover→click 同手势通常 <500ms，取 1000ms 宽容；超窗的单击视为稳态意图（取反，可手动关）。
		*/
		const HOVER_CLICK_GRACE_MS = 1e3;
		/**
		* 入口按钮本体。
		*
		* 交互三条（与远程模式退场前一致）：hover 开窗（可关）、点击开关、鼠标离开延迟关。
		* `title` 与 `aria-label` 都取词表里的 `entryBtn`：图标化后按钮没有可见文字，
		* 可访问名必须由 aria-label 顶上（WCAG 2.5.3 名称与可见标签一致）。
		*/
		function EntryButton(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const open = props.open ?? false;
			const langState = react.useState(resolveLocale());
			const lang = langState[0];
			const label = tr(lang, STR.entryBtn);
			react.useEffect(() => subscribeLocale((l) => {
				langState[1](l);
			}), []);
			ensureEntryStyle();
			return h("button", {
				key: "entry",
				style: {
					display: "inline-flex",
					alignItems: "center",
					justifyContent: "center",
					width: 28,
					height: 28,
					padding: 0,
					borderRadius: 24,
					background: "transparent",
					border: "none",
					color: "var(--dsw-alias-label-secondary)",
					cursor: "pointer",
					flex: "none"
				},
				title: label,
				"aria-label": label,
				"data-dsh-prompt-entry": "1",
				"data-dsh-prompt-panel-state": open ? "open" : "closed",
				onMouseDown: keepComposerFocus,
				onMouseEnter: () => {
					if (!isHoverTriggerEnabled()) return;
					cancelPanelClose();
					if (!isPanelOpen()) {
						setPanelOpen(true);
						noteHoverOpen();
					}
				},
				onMouseLeave: () => {
					if (!isHoverTriggerEnabled()) return;
					schedulePanelClose(150);
				},
				onClick: () => {
					cancelPanelClose();
					if (isPanelOpen() && takeHoverOpen(HOVER_CLICK_GRACE_MS)) return;
					setPanelOpen(!isPanelOpen());
				}
			}, [h("svg", {
				width: 14,
				height: 14,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				style: { flex: "none" },
				"aria-hidden": true
			}, [
				h("path", {
					key: "b1",
					d: "M15 14c.2-1 .7-1.7 1.5-2.5C17.5 10.6 18 9.3 18 8a6 6 0 1 0-12 0c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"
				}),
				h("path", {
					key: "b2",
					d: "M9 18h6"
				}),
				h("path", {
					key: "b3",
					d: "M10 22h4"
				}),
				h("path", {
					key: "b4",
					d: "M18.5 2.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z"
				})
			])]);
		}
		//#endregion
		//#region src/client/prompt-trigger.ts
		const SOURCE_NAME = "prompt";
		/**
		* /prompt 过滤（#196：裸 `/` 不再列出模板）。
		*  - 空 query（宿主触发组刚打开、用户只敲了 `/`）→ []：宿主对空候选组整组不渲染，
		*    命令/技能组不会再被 30 条模板挤到下面；要看模板必须显式敲源名。
		*  - `/prompt`（大小写不敏感）→ 全量；尾部空白不影响。
		*  - 精确 `/p` → 全量：README 两页一直把 `/p` 写成入口，这里补成精确别名（#196）。
		*    `/p<词>` 不在承诺内 —— 按普通检索词处理（不剥 p 前缀），不会静默变成全量。
		*  - `/prompt<词>`：剥掉源名前缀后按「标签 OR 全文检索」过滤（#23 规则；宿主 slash 会话
		*    遇空白即结束，无空格是唯一可达形态，带空格形式仅作宽容处理）。
		*/
		function filterPromptTemplates(query) {
			const trimmed = (query || "").trim();
			if (!trimmed) return [];
			const lower = trimmed.toLowerCase();
			const sourceLower = SOURCE_NAME.toLowerCase();
			let keyword = trimmed;
			if (lower.startsWith(sourceLower)) keyword = trimmed.slice(6).trim();
			else if (lower === "p") keyword = "";
			if (!keyword) return sortedTemplates(allTemplates());
			const needle = keyword.toLowerCase();
			return sortedTemplates(allTemplates().filter((x) => matchLabel(x, keyword) || templateHaystack(x).indexOf(needle) >= 0));
		}
		/** /prompt 触发源（inputTriggers source 契约：candidates → onPick → {text} span 替换） */
		function buildPromptSource() {
			return {
				trigger: "/",
				name: SOURCE_NAME,
				order: 5,
				candidates: async (_projection, req) => {
					try {
						await ensureLoaded();
					} catch (e) {}
					return filterPromptTemplates(req.query).slice(0, 30).map((t) => ({
						name: t.name,
						description: displayLabelString(t, resolveLocale()) + " — " + oneLinePreview(t.body).slice(0, 42),
						templateId: t.id
					}));
				},
				onPick: (pick) => {
					const tpl = getTemplate(pick.candidate.templateId);
					if (!tpl) return void 0;
					bumpUsage(tpl.id);
					return { text: stripCursorMarkers(tpl.body).text };
				}
			};
		}
		const SCOPE_SEL = "[data-dsh-prompt-bar],[data-dsh-prompt-list],[data-dsh-prompt-cloud],[data-dsh-prompt-id]";
		const TIP_CLASS = "dsh-prompt-hover-tip";
		const TIP_TEXT_CLASS = "dsh-prompt-hover-tip-text";
		const INSTALLED_FLAG = "__dshPromptHoverTipInstalled";
		const HOVER_TIP_CSS = (function() {
			return [
				".dsh-prompt-hover-tip{position:fixed;left:0;top:0;z-index:10000;pointer-events:none;max-width:min(420px,92vw);background:var(--dsw-alias-bg-layer-1,var(--dsw-specific-menu));color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;box-shadow:var(--dsw-shadow-lv3);font-family:var(--dsw-font-family);font-size:12px;line-height:1.5;padding:5px 10px;opacity:0;transition:opacity .15s ease;overflow:visible;white-space:nowrap;}",
				".dsh-prompt-hover-tip.show{opacity:1;}",
				".dsh-prompt-hover-tip .dsh-prompt-hover-tip-text{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:min(400px,90vw);}",
				".dsh-prompt-hover-tip::after{content:\"\";position:absolute;left:var(--ax,50%);width:8px;height:8px;transform:translateX(-50%) rotate(45deg);background:inherit;}",
				".dsh-prompt-hover-tip[data-pos=\"above\"]::after{bottom:-5px;border-right:1px solid var(--dsw-alias-border-l1);border-bottom:1px solid var(--dsw-alias-border-l1);}",
				".dsh-prompt-hover-tip[data-pos=\"below\"]::after{top:-5px;border-left:1px solid var(--dsw-alias-border-l1);border-top:1px solid var(--dsw-alias-border-l1);}"
			].join("");
		})();
		/** 在该文档上装一次悬停接管（幂等，页面级；回收由页面生命周期负责）。 */
		function installHoverTip(doc) {
			let d = doc;
			if (!d) try {
				d = globalThis.document;
			} catch (e) {
				d = null;
			}
			if (!d || typeof d.addEventListener !== "function" || typeof d.createElement !== "function") return;
			try {
				if (d[INSTALLED_FLAG]) return;
				d[INSTALLED_FLAG] = true;
			} catch (e) {}
			let bubble = null;
			let label = null;
			const cur = {
				el: null,
				saved: "",
				timer: null,
				visible: false
			};
			function ensureBubble() {
				if (bubble && bubble.isConnected) return bubble;
				try {
					bubble = d.createElement("div");
					bubble.className = TIP_CLASS;
					try {
						bubble.setAttribute("aria-hidden", "true");
					} catch (e) {}
					label = d.createElement("span");
					label.className = TIP_TEXT_CLASS;
					bubble.appendChild(label);
					const body = d.body || d.documentElement;
					if (body && typeof body.appendChild === "function") body.appendChild(bubble);
					return bubble;
				} catch (e) {
					return null;
				}
			}
			function clearTimer() {
				if (cur.timer !== null) {
					try {
						clearTimeout(cur.timer);
					} catch (e) {}
					cur.timer = null;
				}
			}
			function restore() {
				clearTimer();
				const el = cur.el;
				cur.el = null;
				cur.visible = false;
				try {
					if (bubble) bubble.className = TIP_CLASS;
				} catch (e) {}
				if (el) try {
					if (el.isConnected !== false && !el.getAttribute("title") && cur.saved) el.setAttribute("title", cur.saved);
				} catch (e) {}
				cur.saved = "";
			}
			function inScope(el) {
				try {
					if (!el || typeof el.closest !== "function") return false;
					return !!el.closest(SCOPE_SEL);
				} catch (e) {
					return false;
				}
			}
			function pickCandidate(t) {
				try {
					if (cur.el && typeof cur.el.contains === "function") try {
						if (cur.el === t || cur.el.contains(t)) return cur.el;
					} catch (e) {}
				} catch (e) {}
				try {
					const el = t && t.nodeType === 1 ? t : t && t.parentElement || null;
					if (!el || typeof el.closest !== "function") return null;
					const cand = el.closest("[title]");
					if (!cand) return null;
					if (!inScope(cand)) return null;
					const s = cand.getAttribute("title");
					if (typeof s !== "string" || !s.trim()) return null;
					return cand;
				} catch (e) {
					return null;
				}
			}
			function showNow() {
				const el = cur.el;
				if (!el) return;
				let rect = null;
				try {
					rect = el.getBoundingClientRect();
				} catch (e) {
					rect = null;
				}
				if (!rect || rect.width <= 0 && rect.height <= 0) {
					restore();
					return;
				}
				const b = ensureBubble();
				if (!b || !label) {
					restore();
					return;
				}
				try {
					label.textContent = cur.saved;
					const w = b.offsetWidth || 0;
					const h = b.offsetHeight || 0;
					let vw = 800;
					let vh = 600;
					try {
						vw = d.documentElement && d.documentElement.clientWidth || vw;
						vh = d.documentElement && d.documentElement.clientHeight || vh;
					} catch (e) {}
					const cx = rect.left + rect.width / 2;
					const above = rect.top >= h + 14;
					const top = above ? rect.top - h - 8 : rect.bottom + 8;
					let left = cx - w / 2;
					if (left < 8) left = 8;
					if (left + w > vw - 8) left = Math.max(8, vw - w - 8);
					let ax = cx - left;
					if (ax < 14) ax = 14;
					if (w > 0 && ax > w - 14) ax = w - 14;
					b.style.left = left + "px";
					b.style.top = Math.max(4, Math.min(top, vh - h - 4)) + "px";
					try {
						b.style.setProperty("--ax", ax + "px");
					} catch (e) {}
					try {
						b.setAttribute("data-pos", above ? "above" : "below");
					} catch (e) {}
					try {
						b.classList.add("show");
					} catch (e) {}
					cur.visible = true;
				} catch (e) {
					restore();
				}
			}
			function arm(el, delay) {
				if (cur.el === el) return;
				restore();
				let s = "";
				try {
					s = el.getAttribute("title") || "";
				} catch (e) {
					s = "";
				}
				if (!s.trim()) return;
				cur.el = el;
				cur.saved = s;
				try {
					el.removeAttribute("title");
				} catch (e) {}
				clearTimer();
				try {
					cur.timer = setTimeout(() => {
						cur.timer = null;
						showNow();
					}, delay);
				} catch (e) {
					cur.timer = null;
				}
			}
			function onOver(e) {
				try {
					const cand = pickCandidate(e && e.target);
					if (!cand) {
						restore();
						return;
					}
					arm(cand, 280);
				} catch (err) {}
			}
			function onOut(e) {
				try {
					if (!cur.el) return;
					const to = e && e.relatedTarget || null;
					try {
						if (to && typeof to.closest === "function" && cur.el.contains(to)) return;
					} catch (err) {}
					restore();
				} catch (err) {}
			}
			function onFocusIn(e) {
				try {
					const cand = pickCandidate(e && e.target);
					if (!cand) return;
					arm(cand, 80);
				} catch (err) {}
			}
			function onFocusOut() {
				try {
					restore();
				} catch (e) {}
			}
			function onHide() {
				try {
					restore();
				} catch (e) {}
			}
			try {
				d.addEventListener("mouseover", onOver);
			} catch (e) {}
			try {
				d.addEventListener("mouseout", onOut);
			} catch (e) {}
			try {
				d.addEventListener("focusin", onFocusIn);
			} catch (e) {}
			try {
				d.addEventListener("focusout", onFocusOut);
			} catch (e) {}
			try {
				d.addEventListener("click", onHide);
			} catch (e) {}
			try {
				d.addEventListener("keydown", (e) => {
					if (e && e.key === "Escape") onHide();
				});
			} catch (e) {}
			try {
				d.addEventListener("scroll", onHide, true);
			} catch (e) {}
			try {
				const win = d.defaultView;
				if (win && typeof win.addEventListener === "function") win.addEventListener("resize", onHide);
			} catch (e) {}
		}
		//#endregion
		//#region event-list.dsh-prompt.json
		var event_list_dsh_prompt_default = {
			version: 1,
			pluginId: "dsh-prompt",
			valueDomain: {
				"enumPattern": "^[A-Za-z0-9._:\\/-]{0,32}$",
				"enumMaxLength": 32,
				"note": "ENUM 事件字符串值域基线（闸门权威，lib/log/gate.js 执行）。不把取值列全：host.call 等字段值来自更新包自身代码，列全会腐烂且必然误拦真实取值，故只约束标识符形状。桥侧语义白名单（src/update/host/safe-values.ts、lib/index.js）更严，不在表里的值先换成 8 位指纹；指纹仍符合本形状，故两层不漂移。长度 32 与闸门 MAX_FIELD_CHARS 对齐；桥侧旧形状 64 仅为发射点兜底历史值，权威以此 32 为准。形状挡不住纯 ASCII 标识符形状的用户数据（如 my-template-v3），该形状的完全保证只在桥侧四事件的语义表里，其余 ENUM 事件靠固定字面量发射点与调用点扫描兜住（见 test:log 第 11 节）。"
			},
			events: {
				"app.boot": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"hasReact",
						"lang",
						"entryCount"
					],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"store.snapshot.ok": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"customs",
						"pinned",
						"latencyMs"
					],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"store.snapshot.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": ["reason", "latencyMs"],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"store.persist.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": ["route", "errorHash"],
					"codes": ["ENUM", "H_ERR"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"pick.insert": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"source",
						"templateKind",
						"idHash",
						"draftChars",
						"caret",
						"caretSrc",
						"draftLines"
					],
					"codes": ["ENUM", "H_ID"],
					"guard": "#76 追加落点诊断：caret=实际插入点下标、draftLines=插入前草稿行数、caretSrc=落点来源。全都不是正文（数字与短枚举），真机再报错位时一眼看出是活读(live)、编辑期采样(sample)、兜底末尾(end/none)还是史前 textarea(legacy)",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"panel.position.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": ["attempts"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"remote.direct.open": {
					"level": "info",
					"kind": "resident",
					"fields": ["method", "ok"],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"settings.log.switch": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"on",
						"ok",
						"reason"
					],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"settings.log.export": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"ok",
						"bytes",
						"fallback"
					],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"settings.log.export.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": ["reason", "errorHash"],
					"codes": ["ENUM", "H_ERR"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"settings.log.clear": {
					"level": "info",
					"kind": "resident",
					"fields": ["ok", "removed"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"settings.log.reconcile": {
					"level": "info",
					"kind": "resident",
					"fields": ["ok", "on"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"bridge.call.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": ["phone", "kind"],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.route.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": [
						"route",
						"method",
						"status",
						"errorHash"
					],
					"codes": ["ENUM", "H_ERR"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.store.degraded": {
					"level": "error",
					"kind": "resident",
					"fields": ["reason", "errorHash"],
					"codes": ["ENUM", "H_ERR"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.bridge.reject": {
					"level": "warn",
					"kind": "resident",
					"fields": ["reason"],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.log.export": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"ok",
						"bytes",
						"fallback",
						"date"
					],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.log.clear": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"ok",
						"removed",
						"scope"
					],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.log.switch.set": {
					"level": "info",
					"kind": "resident",
					"fields": ["enabled"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.log.manifest.fail": {
					"level": "warn",
					"kind": "resident",
					"fields": ["reason", "errorHash"],
					"codes": ["ENUM", "H_ERR"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.start": {
					"level": "info",
					"kind": "resident",
					"fields": [
						"pid",
						"startedAt",
						"dir"
					],
					"guard": "日志包内部启动头（包语义冻结）；dir 为包内原文目录，不参与本仓字段白名单过滤",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"panel.open": {
					"level": "info",
					"kind": "resident",
					"fields": ["mode", "rows"],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"panel.host.mount": {
					"level": "debug",
					"kind": "ondemand",
					"fields": [
						"propCount",
						"hasUseInput",
						"hasInputActions"
					],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"pick.probe": {
					"level": "debug",
					"kind": "ondemand",
					"fields": [
						"textareas",
						"activeKind",
						"editables",
						"storeChars",
						"actMask",
						"hasSub"
					],
					"codes": ["ENUM"],
					"guard": "#61 真机仍覆盖的诊断探针：点击瞬间只记 DOM 计数与桥形状，不记任何正文。textareas=0 且 editables>0 → 宿主输入框不是 textarea；storeChars=0 而用户框里有字 → 桥在点击时滞后；actMask=写 API 位图（位0=setDraft，1=insert，2=insertText，3=appendText，4=setValue，5=setText，6=focus，7=clear）",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"settings.log.broadcast": {
					"level": "debug",
					"kind": "ondemand",
					"fields": ["on"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.log.batch": {
					"level": "info",
					"kind": "ondemand",
					"fields": [
						"entries",
						"accepted",
						"dropped"
					],
					"guard": "每 20 批记一次（宿主侧计数器节流）",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.log.switch.get": {
					"level": "debug",
					"kind": "ondemand",
					"fields": ["enabled"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.call.fail": {
					"level": "warn",
					"kind": "selfmon",
					"fields": [
						"method",
						"kind",
						"errorHash",
						"pluginId"
					],
					"guard": "电话调用失败：日志包内部自监控（包语义冻结）与更新包 dist/host.js:207 共用同一形状；pluginId 由更新包与本仓宿主半填，日志包不填。**本仓的桥按 (method, kind) 只在状态首次出现时落一条**（该电话成功一次即清账，恢复后再失败重新落）—— 否则电话持续失败时是每请求一行 warn、绕过日志开关、用户关不掉（#39 复审 D 实测 62 次请求里 host.call.fail 62 行；三轮整改 H2），首条一定落。字段值另过一层值域安全网：不匹配安全字符集（标识符向字符以外，例如正文里的 CJK / 空格 / 标点）就落 8 位指纹，不落原文（#39 三轮整改 H1）",
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"log.persist.fail": {
					"level": "warn",
					"kind": "selfmon",
					"fields": [
						"op",
						"reason",
						"dirHash"
					],
					"guard": "日志包内部自监控（包语义冻结）",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"log.export.fail": {
					"level": "warn",
					"kind": "selfmon",
					"fields": [
						"op",
						"reason",
						"errorHash"
					],
					"guard": "日志包内部自监控（包语义冻结）",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"log.forward.summary": {
					"level": "warn",
					"kind": "selfmon",
					"fields": [
						"droppedDelta",
						"totalDropped",
						"reason",
						"windowMs"
					],
					"guard": "日志包内部自监控（包语义冻结）",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"log.switch.watchdog": {
					"level": "warn",
					"kind": "selfmon",
					"fields": [
						"op",
						"timeoutMs",
						"stage"
					],
					"guard": "日志包内部自监控（包语义冻结）",
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				},
				"host.batch.refuse": {
					"level": "warn",
					"kind": "resident",
					"fields": ["entries", "refused"],
					"codes": ["ENUM"],
					"rules": [
						"R_TOKEN",
						"R_WIN_ABS",
						"R_HOME_PATH",
						"R_URL",
						"R_EMAIL"
					]
				}
			}
		};
		//#endregion
		//#region ../../node_modules/dsh-log/dist/core/level.js
		const LOG_LEVEL_ORDER = [
			"error",
			"warn",
			"info",
			"debug"
		];
		const LEVEL_SEVERITY = {
			error: 0,
			warn: 1,
			info: 2,
			debug: 3
		};
		function isKnownLevel(level) {
			return typeof level === "string" && Object.prototype.hasOwnProperty.call(LEVEL_SEVERITY, level);
		}
		function isUrgentLevel(level) {
			return level === "error" || level === "warn";
		}
		function isErrorLevel(level) {
			return level === "error";
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/config/constants.js
		const CLIENT_BATCH_INTERVAL_MS = 1e3;
		const CLIENT_PACKET_BYTES = 131072;
		const PHONE_ACTIONS = [
			"logBatch",
			"logExport",
			"logClear",
			"logGetSwitch",
			"logSetSwitch"
		];
		const EVENT_LEVELS = LOG_LEVEL_ORDER;
		const EVENT_KINDS = [
			"resident",
			"ondemand",
			"selfmon"
		];
		//#endregion
		//#region ../../node_modules/dsh-log/dist/config/validate.js
		const ID_PATTERN = /^[a-z0-9-]{1,32}$/;
		function assertPluginId(value, role) {
			if (typeof value !== "string" || !ID_PATTERN.test(value)) throw new Error("[dsh-log] " + role + " 非法：只能用小写英文字母、数字、中横线，长度 1 到 32（收到 " + JSON.stringify(value) + "）");
			return value;
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/config/event-list.js
		function isNonEmptyString(value) {
			return typeof value === "string" && value.length > 0;
		}
		function assertStringArray(value, what) {
			if (!Array.isArray(value)) throw new Error("[dsh-log] 事件清单 eventList 非法：" + what + " 必须是字符串数组");
			const seen = [];
			for (const item of value) {
				if (!isNonEmptyString(item)) throw new Error("[dsh-log] 事件清单 eventList 非法：" + what + " 里有空字段名");
				if (seen.indexOf(item) >= 0) throw new Error("[dsh-log] 事件清单 eventList 非法：" + what + " 里字段名重复：" + item);
				seen.push(item);
			}
			return seen;
		}
		function parseEventListManifest(value) {
			if (typeof value === "string") throw new Error("[dsh-log] 事件清单 eventList 非法：路径形式请调用方自己读成对象再传入，日志包不读盘");
			if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("[dsh-log] 事件清单 eventList 非法：只收对象形式（空模板见包内的 event-list.template.json）");
			const input = value;
			if (input["version"] !== 1) throw new Error("[dsh-log] 事件清单 eventList 非法：version 现在只认 1（收到 " + JSON.stringify(input["version"]) + "）");
			const pluginId = assertPluginId(input["pluginId"], "事件清单 pluginId");
			const eventsRaw = input["events"];
			if (!eventsRaw || typeof eventsRaw !== "object" || Array.isArray(eventsRaw)) throw new Error("[dsh-log] 事件清单 eventList 非法：events 必须是事件名到条目的对象");
			const events = {};
			for (const name of Object.keys(eventsRaw)) events[name] = parseEventEntry(name, eventsRaw[name]);
			return {
				version: 1,
				pluginId,
				counts: computeEventCounts({
					version: 1,
					pluginId,
					counts: {
						resident: 0,
						ondemand: 0,
						selfmon: 0
					},
					events
				}),
				events
			};
		}
		function parseEventEntry(name, value) {
			if (!isNonEmptyString(name)) throw new Error("[dsh-log] 事件清单 eventList 非法：事件名不能为空");
			if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("[dsh-log] 事件清单 eventList 非法：事件 " + name + " 必须是对象");
			const input = value;
			if (EVENT_LEVELS.indexOf(input["level"]) < 0) throw new Error("[dsh-log] 事件清单 eventList 非法：事件 " + name + " 的 level 只许 error、warn、info、debug");
			if (EVENT_KINDS.indexOf(input["kind"]) < 0) throw new Error("[dsh-log] 事件清单 eventList 非法：事件 " + name + " 的 kind 只许 resident、ondemand、selfmon");
			for (const key of Object.keys(input)) if ([
				"level",
				"kind",
				"fields",
				"codes",
				"rules",
				"guard"
			].indexOf(key) < 0) throw new Error("[dsh-log] 事件清单 eventList 非法：事件 " + name + " 有不认识的键 " + key);
			const entry = {
				level: input["level"],
				kind: input["kind"],
				fields: assertStringArray(input["fields"], "事件 " + name + " 的 fields")
			};
			if (input["codes"] !== void 0) entry.codes = assertStringArray(input["codes"], "事件 " + name + " 的 codes");
			if (input["rules"] !== void 0) entry.rules = assertStringArray(input["rules"], "事件 " + name + " 的 rules");
			if (input["guard"] !== void 0) {
				if (typeof input["guard"] !== "string") throw new Error("[dsh-log] 事件清单 eventList 非法：事件 " + name + " 的 guard 必须是字符串");
				entry.guard = input["guard"];
			}
			return entry;
		}
		function computeEventCounts(manifest) {
			const actual = {
				resident: 0,
				ondemand: 0,
				selfmon: 0
			};
			for (const name of Object.keys(manifest.events)) actual[manifest.events[name].kind] += 1;
			return actual;
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/config/phones.js
		function buildPhoneNames(prefix) {
			const checked = assertPluginId(prefix, "电话名前缀 prefix");
			const names = {};
			for (const action of PHONE_ACTIONS) names[action] = checked + "." + action;
			return names;
		}
		function buildLogQueryPhoneName(prefix) {
			return assertPluginId(prefix, "电话名前缀 prefix") + ".logQuery";
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/core/ids.js
		/**
		* 短指纹：djb2 → 8 位十六进制小写。
		*
		* 目录、字段、导出内容都只记它，不记原文（脱敏）。**不抛错**：调用方多在写盘/回包路径上，
		* 不能因为一次散列失败把整批行带下水；出错回 `'00000000'`（与旧实现同形，历史散列值不变）。
		*/
		function hash8$1(value) {
			try {
				const t = String(value || "");
				let h = 5381;
				for (let i = 0; i < t.length; i++) h = (h << 5) + h + t.charCodeAt(i) >>> 0;
				return ("0000000" + h.toString(16)).slice(-8);
			} catch (e) {
				return "00000000";
			}
		}
		/**
		* 短 id：`len` 位十六进制（traceId 16 位、spanId 8 位）。
		*
		* 用 Math.random 而不是 crypto：宿主与浏览器闭包两边都要跑，本包不引入任何运行环境专属能力
		* （tsconfig 的 types 为空）。**它不是安全标识**——只用来把同一件事的多行串成一条链，
		* 不承担防伪职责；要防伪的场合调用方自己注入。
		*/
		function genHex(len) {
			try {
				const digits = "0123456789abcdef";
				let out = "";
				for (let i = 0; i < len; i++) out += digits[Math.floor(Math.random() * 16)];
				return out || "0".repeat(len);
			} catch (e) {
				return "0".repeat(len > 0 ? len : 8);
			}
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/core/resident.js
		const BUILTIN_RESIDENT_EVENTS = [
			"snapshot.request",
			"snapshot.cache.miss",
			"repo.resolve.tier",
			"gh.exec",
			"gh.timeout",
			"gh.resolve.fail",
			"graphql.fallback",
			"issues.fallback",
			"snapshot.built",
			"panelSync.dirty",
			"registry.select",
			"detection.detect",
			"skill.probe",
			"skill.pending.cap",
			"host.call",
			"host.call.fail",
			"snapshot.hydrate",
			"backend.switch",
			"naming.guard",
			"naming.lock",
			"panel.open",
			"statusbar.fallback",
			"dock.rehydrate",
			"storage.fail",
			"chain.derive.error",
			"fallback.chain",
			"client.snapshot.miss",
			"host.start",
			"update.install.exec",
			"labelColors.write",
			"guide.inject",
			"healthCheck.inject",
			"choiceStore.file.bad",
			"choiceStore.write.fail",
			"issues.page",
			"sessionTickets.chain",
			"chain.backoff",
			"host.dispatch.empty",
			"naming.summary",
			"cwd.persisted",
			"update.install.manifestSync",
			"git.exec",
			"git.exec.fail"
		];
		function declaredResidentEvents(manifest) {
			if (manifest === null || typeof manifest !== "object" || Array.isArray(manifest)) return [];
			const events = manifest.events;
			if (events === null || typeof events !== "object" || Array.isArray(events)) return [];
			const names = [];
			for (const name of Object.keys(events)) {
				const entry = events[name];
				if (entry !== null && typeof entry === "object" && entry.kind === "resident") names.push(name);
			}
			return names;
		}
		function residentEventSet(manifest) {
			const set = new Set(BUILTIN_RESIDENT_EVENTS);
			for (const name of declaredResidentEvents(manifest)) set.add(name);
			return set;
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client/switch-cache.js
		function createSwitchCache(input) {
			const storage = input.storage;
			const debugKey = input.debugKey;
			const LOG_REV = input.rev;
			function readLocalDebugSwitch() {
				const fallback = {
					enabled: false,
					rev: LOG_REV
				};
				try {
					if (!storage || typeof storage.getItem !== "function") return fallback;
					const raw = storage.getItem(debugKey);
					if (!raw) return fallback;
					const saved = JSON.parse(raw);
					if (!saved || typeof saved !== "object") return fallback;
					return {
						enabled: saved.enabled === true,
						rev: typeof saved.rev === "number" && isFinite(saved.rev) ? saved.rev : LOG_REV
					};
				} catch (e) {
					return fallback;
				}
			}
			function persistLocalDebugSwitch(state) {
				try {
					if (!storage || typeof storage.setItem !== "function") return false;
					storage.setItem(debugKey, JSON.stringify({
						enabled: !!(state && state.enabled),
						rev: state && typeof state.rev === "number" && isFinite(state.rev) ? state.rev : LOG_REV
					}));
					return true;
				} catch (e) {
					return false;
				}
			}
			return {
				read: readLocalDebugSwitch,
				persist: persistLocalDebugSwitch
			};
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client/trace.js
		function createTraceStage(input) {
			const traceState = input.state;
			function ensureSpanId() {
				if (!traceState.spanId) {
					traceState.spanId = genHex(8);
					if (traceState.spanSource === "none") traceState.spanSource = "auto";
				}
				return traceState.spanId;
			}
			function ensureTraceForLevel(level) {
				if (traceState.traceId) return traceState.traceId;
				if (isKnownLevel(level)) {
					traceState.traceId = genHex(16);
					traceState.traceSource = "auto";
					ensureSpanId();
					return traceState.traceId;
				}
				return traceState.traceId;
			}
			return {
				ensureSpanId,
				ensureForLevel: ensureTraceForLevel
			};
		}
		function estimateBatchBytes(entries) {
			try {
				const text = JSON.stringify(entries);
				const g = globalThis;
				if (typeof g.TextEncoder !== "undefined") return new g.TextEncoder().encode(text).length;
				return String(text).length;
			} catch (e) {
				return 131073;
			}
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client/switch-ops.js
		function createSwitchOps(input) {
			const host = input.host;
			const phoneNames = input.phoneNames;
			const timer = input.timer;
			const LOG_WATCHDOG_MS = input.watchdogMs;
			const logSwitch = input.state;
			const setLogSwitchGen = input.gen;
			const persistLocalDebugSwitch = input.cache.persist;
			const broadcast = input.broadcast;
			const log = input.log;
			const watchSwitchOp = input.watch;
			function reconcileLogSwitch() {
				if (!host || typeof host.call !== "function") return Promise.resolve({
					ok: false,
					enabled: logSwitch.enabled
				});
				try {
					const pendingGet = host.call(phoneNames.logGetSwitch, {});
					watchSwitchOp("reconcile", pendingGet);
					return pendingGet.then(function(res) {
						const body = res && typeof res === "object" ? res : null;
						if (!body || body.ok !== true) return {
							ok: false,
							enabled: logSwitch.enabled
						};
						logSwitch.enabled = body.enabled === true;
						persistLocalDebugSwitch(logSwitch);
						try {
							if (broadcast) broadcast();
						} catch (e) {}
						return {
							ok: true,
							enabled: logSwitch.enabled
						};
					}).catch(function() {
						return {
							ok: false,
							enabled: logSwitch.enabled
						};
					});
				} catch (e) {
					return Promise.resolve({
						ok: false,
						enabled: logSwitch.enabled
					});
				}
			}
			const logSwitchSetFail = function(kind, hint) {
				try {
					log("warn", "host.call.fail", {
						method: phoneNames.logSetSwitch,
						kind: "set-switch-" + kind,
						errorHash: hash8$1(String(hint === void 0 || hint === null ? kind : hint).slice(0, 120))
					});
				} catch (e) {}
			};
			const switchThrowKind = function(e) {
				const msg = String((e && typeof e === "object" && ("code" in e || "message" in e) ? e.code || e.message : e) || "");
				if (/unknown endpoint/i.test(msg)) return "throw-unknown-endpoint";
				if (/connection|host\.call 不可用|unavailable/i.test(msg)) return "throw-connection";
				return "throw";
			};
			const failByThrow = function(e) {
				const kind = switchThrowKind(e);
				logSwitchSetFail(kind, (e && typeof e === "object" && "message" in e ? e.message : void 0) || e);
				return kind;
			};
			function setLogSwitch(enabled) {
				const next = { enabled: enabled === true };
				if (!host || typeof host.call !== "function") {
					logSwitchSetFail("host-unavailable", "host-unavailable");
					return Promise.resolve({
						ok: false,
						enabled: logSwitch.enabled,
						error: "host-unavailable"
					});
				}
				try {
					const pendingSet = host.call(phoneNames.logSetSwitch, next);
					watchSwitchOp("set", pendingSet);
					const myGen = setLogSwitchGen.n += 1;
					const timeoutAt = new Promise(function(resolve) {
						const fire = function() {
							resolve({ switchTimedOut: true });
						};
						try {
							if (timer !== null && timer !== void 0 && typeof timer.timeout === "function") {
								timer.timeout(fire, LOG_WATCHDOG_MS);
								return;
							}
						} catch (e) {}
						try {
							setTimeout(fire, LOG_WATCHDOG_MS);
						} catch (e2) {}
					});
					return Promise.race([pendingSet, timeoutAt]).then(function(res) {
						const body = res && typeof res === "object" ? res : null;
						if (body && body["switchTimedOut"] === true) {
							logSwitchSetFail("timeout", "timeout-" + LOG_WATCHDOG_MS);
							return {
								ok: false,
								enabled: logSwitch.enabled,
								error: "switch-timeout"
							};
						}
						if (myGen !== setLogSwitchGen.n) return {
							ok: false,
							enabled: logSwitch.enabled,
							error: "stale"
						};
						if (!body || body["ok"] !== true) {
							logSwitchSetFail("host-rejected", "host-rejected");
							return {
								ok: false,
								enabled: logSwitch.enabled,
								error: "host-rejected"
							};
						}
						logSwitch.enabled = body["enabled"] === true;
						persistLocalDebugSwitch(logSwitch);
						try {
							if (broadcast) broadcast();
						} catch (e) {}
						return {
							ok: true,
							enabled: logSwitch.enabled
						};
					}).catch(function(e) {
						if (myGen !== setLogSwitchGen.n) return {
							ok: false,
							enabled: logSwitch.enabled,
							error: "stale"
						};
						return {
							ok: false,
							enabled: logSwitch.enabled,
							error: failByThrow(e)
						};
					});
				} catch (e) {
					return Promise.resolve({
						ok: false,
						enabled: logSwitch.enabled,
						error: failByThrow(e)
					});
				}
			}
			return {
				reconcile: reconcileLogSwitch,
				set: setLogSwitch
			};
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client/forward.js
		function createForwardStage(input) {
			const logDiagnostic = input.logDiagnostic;
			const logDroppedState = input.dropped;
			const logForwardState = input.forward;
			const timer = input.timer;
			const LOG_WATCHDOG_MS = input.watchdogMs;
			const hashFn = input.hashFn;
			function maybeForwardSummary() {
				const delta = logDroppedState.count - logForwardState.lastSummaryDropped;
				if (delta <= 0) return;
				logForwardState.lastSummaryDropped = logDroppedState.count;
				const now = Date.now();
				const windowMs = now - logForwardState.lastSummaryAt;
				logForwardState.lastSummaryAt = now;
				const fields = {
					droppedDelta: delta,
					totalDropped: logDroppedState.count,
					reason: logForwardState.lastReason || "send-fail",
					windowMs
				};
				if (logForwardState.lastAccepted >= 0) fields.accepted = logForwardState.lastAccepted;
				if (logForwardState.lastSkipped >= 0) fields.skipped = logForwardState.lastSkipped;
				if (logForwardState.lastRejected >= 0) fields.rejected = logForwardState.lastRejected;
				try {
					logDiagnostic("warn", "log.forward.summary", fields);
				} catch (e) {}
			}
			function logExportFail(op, reason, err) {
				try {
					const hash = hashFn && typeof hashFn === "function" ? hashFn : hash8$1;
					const raw = err && typeof err === "object" && "message" in err ? String(err.message) : String(err || reason);
					const sliced = String(raw || "").slice(0, 120);
					let hashed = "";
					try {
						hashed = hash(sliced);
					} catch (eH) {
						hashed = hash8$1(sliced);
					}
					logDiagnostic("warn", "log.export.fail", {
						op,
						reason,
						errorHash: hashed
					});
				} catch (e) {}
			}
			function watchSwitchOp(op, pending) {
				let settled = false;
				try {
					if (pending && typeof pending.then === "function") pending.then(function() {
						settled = true;
					}, function() {
						settled = true;
					});
				} catch (e) {}
				const fire = function() {
					if (!settled) {
						settled = true;
						try {
							logDiagnostic("warn", "log.switch.watchdog", {
								op,
								timeoutMs: LOG_WATCHDOG_MS,
								stage: "waiting-host"
							});
						} catch (e) {}
					}
				};
				try {
					if (timer !== null && timer !== void 0 && typeof timer.timeout === "function") {
						timer.timeout(fire, LOG_WATCHDOG_MS);
						return;
					}
				} catch (e) {}
				try {
					setTimeout(fire, LOG_WATCHDOG_MS);
				} catch (e2) {}
			}
			return {
				maybeForwardSummary,
				logExportFail,
				watchSwitchOp
			};
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/core/admission.js
		function findEvictableIndex(rows) {
			for (let i = 0; i < rows.length; i += 1) if (!isUrgentLevel(rows[i].level)) return i;
			return -1;
		}
		function findTrimmableIndex(rows, direction) {
			if (direction === "newest-first") {
				for (let i = rows.length - 1; i >= 0; i -= 1) if (!isErrorLevel(rows[i].level)) return i;
				return -1;
			}
			for (let i = 0; i < rows.length; i += 1) if (!isErrorLevel(rows[i].level)) return i;
			return -1;
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client/send.js
		const LOG_BATCH_MAX = 50;
		const LOG_PACKET_BYTES = CLIENT_PACKET_BYTES;
		const LOG_QUEUE_MAX$1 = 100;
		function createSendStage(input) {
			const host = input.host;
			const phoneNames = input.phoneNames;
			const logQueue = input.queue;
			const logRetryState = input.retry;
			const logDroppedState = input.dropped;
			const logForwardState = input.forward;
			const logFlushTimer = input.flushTimer;
			input.timer;
			const laterRun = input.laterRun;
			const maybeForwardSummary = input.maybeForwardSummary;
			input.scheduleLogFlush;
			function userRowCount(rows) {
				let n = 0;
				for (let i = 0; i < rows.length; i += 1) if (rows[i].isDiagnostic !== true) n += 1;
				return n;
			}
			function settleSendFailure(reason, entries, onlySummary) {
				logForwardState.lastReason = reason;
				if (logRetryState.attempts < 3) {
					logRetryState.rows = entries.slice();
					logRetryState.attempts += 1;
					if (logRetryState.timer === null) {
						const wait = 500 * logRetryState.attempts;
						logRetryState.timer = laterRun(function() {
							logRetryState.timer = null;
							try {
								sendLogBatch();
							} catch (e) {}
						}, wait);
					}
				} else {
					const rc = logRetryState.rejectCount;
					const countable = userRowCount(entries);
					logDroppedState.count += rc >= 0 ? Math.min(rc, countable) : countable;
					logRetryState.rows = [];
					logRetryState.rejectCount = -1;
					logRetryState.attempts = 0;
				}
				if (!onlySummary) maybeForwardSummary();
				return {
					ok: false,
					sent: 0
				};
			}
			function sendLogBatch() {
				let entries;
				if (logRetryState.rows.length > 0) entries = logRetryState.rows.splice(0, LOG_BATCH_MAX);
				else {
					if (logQueue.length === 0) return Promise.resolve({
						ok: true,
						sent: 0
					});
					entries = logQueue.splice(0, LOG_BATCH_MAX);
				}
				let trimmed = 0;
				while (entries.length > 1 && estimateBatchBytes(entries) > LOG_PACKET_BYTES) {
					const victim = findTrimmableIndex(entries, "newest-first");
					if (victim < 0) break;
					if (entries[victim].isDiagnostic !== true) trimmed += 1;
					entries.splice(victim, 1);
				}
				while (logQueue.length > LOG_QUEUE_MAX$1) {
					const victim = findTrimmableIndex(logQueue, "oldest-first");
					if (victim < 0) break;
					if (logQueue[victim].isDiagnostic !== true) trimmed += 1;
					logQueue.splice(victim, 1);
				}
				if (trimmed > 0) {
					logDroppedState.count += trimmed;
					logForwardState.lastReason = "packet-trim";
					try {
						entries[entries.length - 1].truncated = true;
					} catch (e) {}
				}
				const args = {
					entries,
					droppedCount: logDroppedState.count
				};
				const onlySummary = entries.length === 1 && entries[0] && entries[0].event === "log.forward.summary";
				if (!host || typeof host.call !== "function") {
					logDroppedState.count += userRowCount(entries);
					logForwardState.lastReason = "send-fail";
					if (!onlySummary) maybeForwardSummary();
					return Promise.resolve({
						ok: false,
						sent: 0
					});
				}
				try {
					return host.call(phoneNames.logBatch, args).then(function(res) {
						const obj = res && typeof res === "object" ? res : null;
						const ok = !!obj && obj.ok === true;
						const countOf = (v) => typeof v === "number" && isFinite(v) && v >= 0 ? Math.floor(v) : -1;
						const acceptedRaw = countOf(obj ? obj.accepted : void 0);
						const skippedRaw = countOf(obj ? obj.skipped : void 0);
						const rejectedRaw = countOf(obj ? obj.rejected : void 0);
						logForwardState.lastAccepted = acceptedRaw;
						logForwardState.lastSkipped = skippedRaw;
						let rejected = rejectedRaw > 0 ? Math.min(rejectedRaw, entries.length) : 0;
						if (!ok && rejected === 0) rejected = acceptedRaw >= 0 ? Math.max(0, Math.min(entries.length - acceptedRaw, entries.length)) : entries.length;
						logForwardState.lastRejected = rejected;
						if (ok && rejected === 0) {
							logRetryState.attempts = 0;
							logRetryState.rejectCount = -1;
							maybeForwardSummary();
							return {
								ok: true,
								sent: entries.length
							};
						}
						logRetryState.rejectCount = rejected;
						return settleSendFailure("host-reject", entries, onlySummary);
					}).catch(function() {
						return settleSendFailure("send-fail", entries, onlySummary);
					});
				} catch (e) {
					return Promise.resolve(settleSendFailure("send-fail", entries, onlySummary));
				}
			}
			function flush() {
				if (logFlushTimer.id !== null) {
					try {
						clearTimeout(logFlushTimer.id);
					} catch (e) {}
					logFlushTimer.id = null;
				}
				try {
					sendLogBatch();
				} catch (e) {}
				return { ok: true };
			}
			function getDroppedCount() {
				return logDroppedState.count;
			}
			return {
				sendLogBatch,
				flush,
				getDroppedCount
			};
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/core/trace.js
		const SHADOW_FIELD = "_shadow";
		function isReservedTraceField(key) {
			return key === "traceId" || key === "spanId" || key === "seq";
		}
		function relocateReservedFields(userFields) {
			const fields = {};
			let shadow = null;
			let reservedMoved = false;
			try {
				for (const k of Object.keys(userFields)) if (isReservedTraceField(k)) {
					if (!shadow) shadow = {};
					shadow[k] = userFields[k];
					reservedMoved = true;
				} else if (k === "_shadow") continue;
				else fields[k] = userFields[k];
				const userShadow = userFields[SHADOW_FIELD];
				if (userShadow !== void 0) {
					if (userShadow && typeof userShadow === "object" && !Array.isArray(userShadow)) {
						if (!shadow) shadow = {};
						const src = userShadow;
						const target = shadow;
						for (const sk of Object.keys(src)) if (target[sk] === void 0) target[sk] = src[sk];
					} else if (!shadow) fields[SHADOW_FIELD] = userShadow;
				}
			} catch (e) {}
			return {
				fields,
				shadow,
				reservedMoved
			};
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client/write.js
		const LOG_FLUSH_MS = CLIENT_BATCH_INTERVAL_MS;
		const LOG_QUEUE_MAX = 100;
		function createWriteStage(input) {
			const getSwitchEnabled = input.getSwitchEnabled;
			const logQueue = input.queue;
			const logDroppedState = input.dropped;
			const logForwardState = input.forward;
			const logFlushTimer = input.flushTimer;
			const traceState = input.traceState;
			const ensureSpanId = input.ensureSpanId;
			const ensureTraceForLevel = input.ensureTraceForLevel;
			const sendLogBatch = input.sendLogBatch;
			const timer = input.timer;
			const residentEvents = input.residentEvents;
			function isEnabled(level, event) {
				if (isUrgentLevel(level)) return true;
				try {
					if (typeof event === "string" && residentEvents.has(event)) return true;
					return getSwitchEnabled() === true;
				} catch (e) {
					return false;
				}
			}
			function dropForRoom(level) {
				if (isUrgentLevel(level)) {
					const victim = findEvictableIndex(logQueue);
					if (victim >= 0) {
						logQueue.splice(victim, 1);
						logDroppedState.count += 1;
						logForwardState.lastReason = "queue-full";
						return;
					}
					if (logQueue.length > 0) {
						logQueue.splice(0, 1);
						logDroppedState.count += 1;
						logForwardState.lastReason = "queue-full";
						return;
					}
				}
				logDroppedState.count += 1;
				logForwardState.lastReason = "queue-full";
			}
			function log(level, event, fields, isDiagnostic) {
				if (!isEnabled(level, event)) return "skipped";
				if (logQueue.length >= LOG_QUEUE_MAX) {
					dropForRoom(level);
					if (logQueue.length >= LOG_QUEUE_MAX) return "dropped";
				}
				const relocated = relocateReservedFields(fields && typeof fields === "object" ? fields : {});
				const out = relocated.fields;
				const shadow = relocated.shadow;
				if (shadow) out[SHADOW_FIELD] = shadow;
				if (shadow && relocated.reservedMoved) {
					traceState.shadowWarns += 1;
					try {
						if (logQueue.length + 1 < LOG_QUEUE_MAX) logQueue.push({
							v: 3,
							ts: Date.now(),
							level: "warn",
							event: "log.trace.shadow",
							fields: {
								event: String(event || ""),
								shadowed: Object.keys(shadow)
							},
							isDiagnostic: true
						});
					} catch (e2) {}
				}
				try {
					ensureTraceForLevel(level);
				} catch (e3) {}
				if (traceState.traceId) {
					try {
						ensureSpanId();
					} catch (e4) {}
					out.traceId = traceState.traceId;
					out.spanId = traceState.spanId;
				}
				try {
					out.seq = traceState.seq;
					traceState.seq += 1;
				} catch (e5) {}
				if (logQueue.length >= LOG_QUEUE_MAX) {
					dropForRoom(level);
					if (logQueue.length >= LOG_QUEUE_MAX) return "dropped";
				}
				logQueue.push({
					v: 3,
					ts: Date.now(),
					level,
					event: String(event || ""),
					fields: out,
					isDiagnostic: isDiagnostic === true
				});
				if (isUrgentLevel(level)) scheduleLogFlush(true);
				else scheduleLogFlush(false);
				return "queued";
			}
			function logDiagnostic(level, event, fields) {
				return log(level, event, fields, true);
			}
			function scheduleLogFlush(immediate) {
				const later = function(fn, ms) {
					try {
						if (timer !== null && timer !== void 0 && typeof timer.timeout === "function") return timer.timeout(fn, ms);
					} catch (e) {}
					return setTimeout(fn, ms);
				};
				if (immediate) {
					if (logFlushTimer.id !== null) {
						try {
							clearTimeout(logFlushTimer.id);
						} catch (e) {}
						logFlushTimer.id = null;
					}
					later(sendLogBatch, 0);
					return;
				}
				if (logFlushTimer.id !== null) return;
				logFlushTimer.id = later(function() {
					logFlushTimer.id = null;
					sendLogBatch();
				}, LOG_FLUSH_MS);
			}
			return {
				log,
				logDiagnostic,
				isEnabled,
				dropForRoom,
				scheduleLogFlush
			};
		}
		//#endregion
		//#region ../../node_modules/dsh-log/dist/client.js
		function buildClientPhoneNames(prefix) {
			return buildPhoneNames(prefix);
		}
		function resolveClientLogConfig(input) {
			const raw = input === void 0 || input === null ? {} : input;
			const pluginId = raw.pluginId !== void 0 && raw.pluginId !== null ? assertPluginId(raw.pluginId, "插件标识 pluginId") : (function() {
				throw new Error("[dsh-log] 建客户端日志库缺少配置：插件标识 pluginId 必填（须显式传入，不再回退）");
			})();
			const prefix = raw.prefix !== void 0 && raw.prefix !== null ? assertPluginId(raw.prefix, "电话名前缀 prefix") : (function() {
				throw new Error("[dsh-log] 建客户端日志库缺少配置：电话名前缀 prefix 必填（须显式传入，不再回退到 pluginId）");
			})();
			const eventList = raw.eventList === void 0 ? null : raw.eventList;
			if (eventList !== null && typeof eventList === "object") parseEventListManifest(eventList);
			return {
				pluginId,
				prefix,
				eventList
			};
		}
		function debugStorageKey(pluginId) {
			return "dsws.debug." + pluginId;
		}
		const LOG_WATCHDOG_MS = 5e3;
		function createClientLog(deps, configInput) {
			const input = deps || {};
			const host = input.host === void 0 ? null : input.host;
			const timer = input.timer === void 0 ? null : input.timer;
			const storage = input.storage !== void 0 && input.storage !== null ? input.storage : input.localStorage === void 0 ? null : input.localStorage;
			const broadcast = typeof input.broadcastLogSwitch === "function" ? input.broadcastLogSwitch : null;
			const config = resolveClientLogConfig(configInput);
			const phoneNames = buildClientPhoneNames(config.prefix);
			const switchCache = createSwitchCache({
				storage,
				debugKey: debugStorageKey(config.pluginId),
				rev: 1
			});
			const readLocalDebugSwitch = () => switchCache.read();
			const persistLocalDebugSwitch = (state) => switchCache.persist(state);
			const logSwitch = readLocalDebugSwitch();
			const logQueue = [];
			const logDroppedState = { count: 0 };
			const logForwardState = {
				lastSummaryAt: Date.now(),
				lastSummaryDropped: 0,
				lastReason: "",
				lastAccepted: -1,
				lastSkipped: -1,
				lastRejected: -1
			};
			const logRetryState = {
				rows: [],
				rejectCount: -1,
				attempts: 0,
				timer: null
			};
			function laterRun(fn, ms) {
				try {
					if (timer !== null && timer !== void 0 && typeof timer.timeout === "function") return timer.timeout(fn, ms);
				} catch (e) {}
				return setTimeout(fn, ms);
			}
			const logFlushTimer = { id: null };
			const setLogSwitchGen = { n: 0 };
			const traceState = {
				traceId: null,
				spanId: null,
				seq: 0,
				traceSource: "none",
				spanSource: "none",
				shadowWarns: 0
			};
			const trace = createTraceStage({ state: traceState });
			const ensureSpanId = () => trace.ensureSpanId();
			const ensureTraceForLevel = (level) => trace.ensureForLevel(level);
			let sendBatchRef = () => Promise.resolve({
				ok: false,
				sent: 0
			});
			const write = createWriteStage({
				getSwitchEnabled: () => logSwitch.enabled,
				residentEvents: residentEventSet(config.eventList),
				queue: logQueue,
				dropped: logDroppedState,
				forward: logForwardState,
				flushTimer: logFlushTimer,
				traceState,
				ensureSpanId,
				ensureTraceForLevel,
				sendLogBatch: () => sendBatchRef(),
				timer
			});
			const log = (level, event, fields) => write.log(level, event, fields);
			const isEnabled = (level, event) => write.isEnabled(level, event);
			const scheduleLogFlush = (immediate) => write.scheduleLogFlush(immediate);
			const forward = createForwardStage({
				logDiagnostic: write.logDiagnostic,
				dropped: logDroppedState,
				forward: logForwardState,
				timer,
				watchdogMs: LOG_WATCHDOG_MS,
				hashFn: input && typeof input.hashFn === "function" ? input.hashFn : null
			});
			const maybeForwardSummary = () => forward.maybeForwardSummary();
			const logExportFail = (op, reason, err) => forward.logExportFail(op, reason, err);
			const watchSwitchOp = (op, pending) => forward.watchSwitchOp(op, pending);
			const send = createSendStage({
				host,
				phoneNames,
				queue: logQueue,
				retry: logRetryState,
				dropped: logDroppedState,
				forward: logForwardState,
				flushTimer: logFlushTimer,
				timer,
				laterRun,
				maybeForwardSummary,
				scheduleLogFlush
			});
			const sendLogBatch = () => send.sendLogBatch();
			const flush = () => send.flush();
			const getDroppedCount = () => send.getDroppedCount();
			sendBatchRef = sendLogBatch;
			const switchOps = createSwitchOps({
				host,
				phoneNames,
				timer,
				watchdogMs: LOG_WATCHDOG_MS,
				state: logSwitch,
				gen: setLogSwitchGen,
				cache: switchCache,
				broadcast,
				log,
				watch: watchSwitchOp
			});
			const reconcileLogSwitch = () => switchOps.reconcile();
			const setLogSwitch = (enabled) => switchOps.set(enabled);
			function child(ctx) {
				const next = createClientLog(input, {
					pluginId: config.pluginId,
					prefix: config.prefix,
					eventList: config.eventList
				});
				try {
					let tid = null;
					let tsrc = "none";
					const c = ctx;
					if (c && typeof c === "object" && typeof c.traceId === "string" && c.traceId) {
						tid = c.traceId;
						tsrc = "explicit";
					} else if (traceState.traceId) {
						tid = traceState.traceId;
						tsrc = "inherited";
					}
					next.traceState.traceId = tid;
					next.traceState.traceSource = tsrc;
					next.traceState.spanId = genHex(8);
					next.traceState.spanSource = "refreshed";
					next.traceState.seq = 0;
				} catch (e) {}
				return next;
			}
			function why() {
				const detail = "traceId 来源=" + traceState.traceSource + "（explicit=child(ctx)显式传入，inherited=从父实例继承，auto=缺链自动建链仅info以上+采样后debug，none=尚未建链）；spanId 来源=" + traceState.spanSource + "（child 每次刷新，首链自动生成）；seq=" + String(traceState.seq) + "（本实例内单调，子实例从0，按(seq,ts)排链）；保留字冲突_shadow 计" + String(traceState.shadowWarns) + "次（traceId/spanId/seq 永不拒收，error 照落）；旧行 v!=" + String(3) + " 跳过计数不抛（读侧 handleLogQuery）";
				return {
					traceId: traceState.traceId,
					spanId: traceState.spanId,
					seq: traceState.seq,
					sources: {
						traceId: traceState.traceSource,
						spanId: traceState.spanSource,
						seq: "per-instance"
					},
					shadowWarns: traceState.shadowWarns,
					detail
				};
			}
			function queryLogs(args) {
				const name = buildLogQueryPhoneName(config.prefix);
				if (!host || typeof host.call !== "function") return Promise.resolve({
					ok: false,
					entries: [],
					error: "host-unavailable"
				});
				try {
					return host.call(name, args || {}).catch(function(e) {
						return {
							ok: false,
							entries: []
						};
					});
				} catch (e) {
					return Promise.resolve({
						ok: false,
						entries: []
					});
				}
			}
			const logFn = log;
			try {
				logFn.child = child;
				logFn.why = why;
			} catch (e) {}
			return {
				config,
				phoneNames,
				logSwitch,
				logQueue,
				logDroppedState,
				logForwardState,
				logFlushTimer,
				traceState,
				isEnabled,
				log: logFn,
				child,
				why,
				queryLogs,
				scheduleLogFlush,
				estimateBatchBytes,
				maybeForwardSummary,
				hash8: hash8$1,
				logExportFail,
				watchSwitchOp,
				sendLogBatch,
				flush,
				getDroppedCount,
				readLocalDebugSwitch,
				persistLocalDebugSwitch,
				reconcileLogSwitch,
				setLogSwitch
			};
		}
		const HASH_RE = /^[0-9a-f]{8}$/;
		/** ENUM 值域默认（与清单顶层 valueDomain 同值；清单缺失或非法时回退到此，仍保持防护）。 */
		const ENUM_VALUE_PATTERN_SRC = "^[A-Za-z0-9._:\\/-]{0,32}$";
		const ENUM_VALUE_RE = /^[A-Za-z0-9._:\/-]{0,32}$/;
		/** 清单不可用时仍然放行的唯一事件（自报故障，字段硬编码），否则失败关闭会把告警本身吞掉。 */
		const MANIFEST_FAIL_EVENT = "host.log.manifest.fail";
		const MANIFEST_FAIL_FIELDS = ["reason", "errorHash"];
		/** 第二道网：具名规则命中就把该字段值换成规则名，不记原文。白名单是主防线，这里只兜已知高危形状。 */
		const RULE_TABLE = [
			["R_TOKEN", /(ghp_|gho_|github_pat_|bearer\s|sk-)[A-Za-z0-9_-]{8,}/i],
			["R_WIN_ABS", /(^|[^A-Za-z0-9])[A-Za-z]:[\\/]/],
			["R_HOME_PATH", /(users|home)[\\/][^\\/\s]+/i],
			["R_URL", /https?:\/\//i],
			["R_EMAIL", /[\w.+-]+@[\w-]+\.[A-Za-z]{2,}/]
		];
		/** 与包内 `hash8` 同形（把没散列、或形状不对的值就地散列，只用来判断同一性）。 */
		function hash8(value) {
			try {
				const text = String(value ?? "");
				let h = 5381;
				for (let i = 0; i < text.length; i++) h = (h << 5) + h + text.charCodeAt(i) >>> 0;
				return ("0000000" + h.toString(16)).slice(-8);
			} catch (e) {
				return "00000000";
			}
		}
		/** 清单最小形状自检：version 1、pluginId 是 dsh-prompt、events 里每条都有 fields 数组。 */
		function summarizeManifest(raw, pluginId = "dsh-prompt") {
			try {
				if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {
					ok: false,
					reason: "shape-fail",
					table: null
				};
				if (raw.version !== 1 || raw.pluginId !== pluginId) return {
					ok: false,
					reason: "shape-fail",
					table: null
				};
				if (!raw.events || typeof raw.events !== "object" || Array.isArray(raw.events)) return {
					ok: false,
					reason: "shape-fail",
					table: null
				};
				let enumPattern = ENUM_VALUE_PATTERN_SRC;
				let enumMaxLength = 32;
				try {
					const vd = raw.valueDomain;
					if (vd && typeof vd === "object" && !Array.isArray(vd)) {
						if (typeof vd.enumPattern === "string" && vd.enumPattern.length > 0) {
							new RegExp(vd.enumPattern);
							enumPattern = vd.enumPattern;
						}
						if (typeof vd.enumMaxLength === "number" && Number.isFinite(vd.enumMaxLength) && vd.enumMaxLength >= 0) enumMaxLength = Math.floor(vd.enumMaxLength);
					}
				} catch (e) {}
				const table = /* @__PURE__ */ new Map();
				for (const [name, entry] of Object.entries(raw.events)) {
					if (!entry || typeof entry !== "object" || !Array.isArray(entry.fields)) return {
						ok: false,
						reason: "shape-fail",
						table: null
					};
					const hasEnum = Array.isArray(entry.codes) && entry.codes.indexOf("ENUM") >= 0;
					table.set(name, {
						level: entry.level,
						kind: entry.kind,
						fields: entry.fields,
						hasEnum
					});
				}
				return {
					ok: true,
					reason: "ok",
					table,
					enumPattern,
					enumMaxLength
				};
			} catch (e) {
				return {
					ok: false,
					reason: "shape-fail",
					table: null
				};
			}
		}
		/**
		* 建闸门。`raw` 是清单原对象（不合规即失败关闭）；返回的 `filter` 是唯一写入前关口。
		* `onWarn` 可选，用于把"清单不可用"这件事通知给调用方（宿主往 stderr 说一次，客户端不吭声）。
		*/
		function createEventGate(raw, options = {}) {
			const summary = summarizeManifest(raw, options.pluginId ?? "dsh-prompt");
			const table = summary.table ?? /* @__PURE__ */ new Map();
			const stats = {
				undeclared: 0,
				droppedFields: 0,
				oversize: 0,
				scrubbed: 0
			};
			let warned = false;
			let enumRe = ENUM_VALUE_RE;
			try {
				enumRe = new RegExp(summary.enumPattern ?? "^[A-Za-z0-9._:\\/-]{0,32}$");
			} catch (e) {
				enumRe = ENUM_VALUE_RE;
			}
			const enumMax = typeof summary.enumMaxLength === "number" ? summary.enumMaxLength : 32;
			function coerce(hasEnum, field, value) {
				if (value === void 0 || value === null) return { skip: true };
				if (/Hash$/.test(field)) {
					const text = String(value);
					return { value: HASH_RE.test(text) ? text : hash8(text) };
				}
				if (typeof value === "boolean") return { value };
				if (typeof value === "number") {
					if (!Number.isFinite(value)) return { skip: true };
					return { value: Number.isInteger(value) ? value : Math.round(value) };
				}
				let text = String(value);
				for (const [ruleName, re] of RULE_TABLE) if (re.test(text)) {
					text = ruleName;
					stats.scrubbed += 1;
					break;
				}
				if (hasEnum) {
					if (text.length > enumMax || !enumRe.test(text)) {
						stats.droppedFields += 1;
						return { skip: true };
					}
				}
				return { value: text.length > 32 ? text.slice(0, 32) : text };
			}
			function filter(event, fields) {
				const name = String(event || "");
				const entry = table.get(name);
				const isManifestFail = name === MANIFEST_FAIL_EVENT;
				if (!entry && !isManifestFail) {
					if (table.size > 0) {
						stats.undeclared += 1;
						return {
							ok: false,
							reason: "undeclared-event",
							level: "info",
							fields: {}
						};
					}
					if (!warned) {
						warned = true;
						try {
							options.onWarn?.("事件清单不可用，日志字段已按失败关闭处理（只记事件名与级别）。");
						} catch (e) {}
					}
					stats.undeclared += 1;
					return {
						ok: true,
						reason: "no-manifest",
						level: "info",
						fields: {}
					};
				}
				const declared = entry ? entry.fields : MANIFEST_FAIL_FIELDS;
				const level = entry ? entry.level : "warn";
				const hasEnum = entry ? !!entry.hasEnum : isManifestFail;
				const input = fields && typeof fields === "object" ? fields : {};
				const safe = {};
				for (const [key, value] of Object.entries(input)) {
					if (declared.indexOf(key) < 0) {
						stats.droppedFields += 1;
						continue;
					}
					const out = coerce(hasEnum, key, value);
					if (!out.skip) safe[key] = out.value;
				}
				let line = "";
				try {
					line = JSON.stringify({
						ts: 0,
						level,
						event: name,
						fields: safe
					});
				} catch (e) {
					return {
						ok: false,
						reason: "unserializable",
						level,
						fields: {}
					};
				}
				if (line.length > 1024) {
					stats.oversize += 1;
					return {
						ok: false,
						reason: "oversize",
						level,
						fields: {}
					};
				}
				return {
					ok: true,
					reason: "ok",
					level,
					fields: safe
				};
			}
			return {
				filter,
				stats,
				manifestOk: table.size > 0,
				isDeclared: (event) => table.has(String(event)),
				levelOf: (event) => table.get(String(event))?.level ?? null,
				eventNames: () => [...table.keys()]
			};
		}
		Object.keys(event_list_dsh_prompt_default.events);
		const ENDPOINT_DEFAULT = "/_dsh/dsh-prompt/log";
		let current = null;
		const subscribers = /* @__PURE__ */ new Set();
		/**
		* 默认存储的安全求值（#59）：`typeof localStorage` 在「属性访问就抛」的环境下
		* （隐私模式 / 企业策略拦截）一样会抛 —— `typeof` 只对「未声明变量」安全，
		* 对「getter 一碰就抛」不安全。所以整段求值必须包在 `try` 里，失败回 `null`
		* （日志能力降级，整壳继续起；包内 `dsh-log` 对 `null` 本来就是无存储语义）。
		*
		* 落点取舍（#59 分诊口径 + #53 约束）：只住本文件内部，不新建 `src/client/storage.ts`
		* —— 本仓每个回归脚本都在 `scripts` 下的 `.rt-tmp` 系列目录里手写要转译的模块清单，往被普遍加载的
		* 路径上加一条 import 边会让既有脚本整批红（#53 实测 15 条里红 9 条）。同类访问一律就地包 `try`，
		* 降级值 `false` / `null` / `''` 保持不变；为避免两套写法漂移刻意不收拢到一处共享封装 —— 本函数只保
		* 这一处爆点。
		*/
		function resolveDefaultStorage() {
			try {
				const s = globalThis.localStorage;
				if (typeof s === "undefined" || s === null) return null;
				return s;
			} catch (e) {
				return null;
			}
		}
		function notify() {
			subscribers.forEach((fn) => {
				try {
					fn();
				} catch (e) {}
			});
		}
		/** 建日志能力并登记为当前实例（热重载重跑 apply 时以最后一次为准）。 */
		function startLog(deps = {}) {
			const endpoint = deps.endpoint ?? ENDPOINT_DEFAULT;
			const gate = createEventGate(event_list_dsh_prompt_default);
			let channel = null;
			try {
				if (typeof BroadcastChannel !== "undefined") channel = new BroadcastChannel(deps.channelName ?? "dsh-prompt-log");
			} catch (e) {}
			let clientLog;
			const host = deps.host ?? { async call(name, args) {
				try {
					if (typeof fetch === "undefined") throw new Error("fetch-unavailable");
					const res = await fetch(endpoint, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({
							name,
							args
						})
					});
					if (!res.ok) throw new Error("http-" + res.status);
					const data = await res.json();
					if (!data || data.ok !== true) return {
						ok: false,
						error: data?.error ?? { code: "bridge-rejected" }
					};
					return data.value;
				} catch (e) {
					facade.log("bridge.call.fail", {
						phone: name,
						kind: typeof e === "object" && e && "message" in e ? String(e.message).slice(0, 32) : "bridge-error"
					});
					throw e;
				}
			} };
			clientLog = createClientLog({
				host,
				timer: deps.timer ?? null,
				storage: deps.storage ?? resolveDefaultStorage(),
				broadcastLogSwitch: channel ? () => {
					try {
						channel.postMessage({ on: clientLog.logSwitch.enabled });
					} catch (e) {}
				} : null
			}, {
				pluginId: "dsh-prompt",
				prefix: "dsh-prompt",
				eventList: event_list_dsh_prompt_default
			});
			if (channel) try {
				channel.addEventListener("message", (ev) => {
					const on = !!(ev && ev.data && ev.data.on);
					clientLog.logSwitch.enabled = on;
					facade.log("settings.log.broadcast", { on });
					notify();
				});
			} catch (e) {}
			const facade = {
				log(event, fields) {
					const res = gate.filter(String(event), fields);
					if (!res.ok) return false;
					try {
						clientLog.log(res.level, String(event), res.fields);
						return true;
					} catch (e) {
						return false;
					}
				},
				isEnabled(event) {
					if (gate.manifestOk && !gate.isDeclared(String(event))) return false;
					try {
						return clientLog.isEnabled(gate.levelOf(String(event)) ?? "info");
					} catch (e) {
						return false;
					}
				},
				status: () => ({
					dropped: clientLog.getDroppedCount(),
					undeclared: gate.stats.undeclared,
					droppedFields: gate.stats.droppedFields,
					oversize: gate.stats.oversize,
					scrubbed: gate.stats.scrubbed,
					manifestOk: gate.manifestOk
				}),
				getSwitch: () => ({ enabled: clientLog.logSwitch.enabled }),
				async setSwitch(enabled) {
					const res = await clientLog.setLogSwitch(enabled);
					notify();
					return {
						ok: !!res?.ok,
						enabled: !!(res?.enabled ?? clientLog.logSwitch.enabled),
						error: res?.error
					};
				},
				async reconcile() {
					const res = await clientLog.reconcileLogSwitch();
					facade.log("settings.log.reconcile", {
						ok: !!res?.ok,
						on: !!res?.enabled
					});
					notify();
					return {
						ok: !!res?.ok,
						enabled: !!res?.enabled
					};
				},
				async exportLog(date) {
					try {
						const res = await host.call(clientLog.phoneNames.logExport, date ? { date } : {});
						const out = {
							ok: !!res?.ok,
							fileName: res?.fileName,
							bytes: res?.bytes,
							fallback: res?.fallback,
							text: res?.text,
							dir: res?.dir,
							path: res?.path
						};
						if (out.ok) facade.log("settings.log.export", {
							ok: true,
							bytes: out.bytes ?? 0,
							fallback: !!out.fallback
						});
						else {
							out.reason = res?.error?.code ?? "export-failed";
							facade.log("settings.log.export.fail", {
								reason: out.reason,
								errorHash: hash8(out.reason)
							});
						}
						return out;
					} catch (e) {
						const reason = "host-unreachable";
						facade.log("settings.log.export.fail", {
							reason,
							errorHash: hash8(String(e?.message ?? e))
						});
						return {
							ok: false,
							reason
						};
					}
				},
				async clearLog() {
					try {
						const res = await host.call(clientLog.phoneNames.logClear, { date: "all" });
						const out = {
							ok: !!res?.ok,
							removed: Number(res?.removed ?? 0)
						};
						facade.log("settings.log.clear", out);
						return out;
					} catch (e) {
						facade.log("settings.log.clear", {
							ok: false,
							removed: 0
						});
						return {
							ok: false,
							removed: 0
						};
					}
				},
				flush() {
					try {
						clientLog.flush();
					} catch (e) {}
				},
				subscribe(fn) {
					subscribers.add(fn);
					return () => {
						subscribers.delete(fn);
					};
				},
				raw: () => clientLog
			};
			current = facade;
			try {
				globalThis.__dshPromptLog = facade;
			} catch (e) {}
			return facade;
		}
		/** 取当前实例；没建过就返回空操作实例，调用点不必判空。 */
		function getLog() {
			if (current) return current;
			return {
				log: () => false,
				isEnabled: () => false,
				status: () => ({
					dropped: 0,
					undeclared: 0,
					droppedFields: 0,
					oversize: 0,
					scrubbed: 0,
					manifestOk: false
				}),
				getSwitch: () => ({ enabled: false }),
				setSwitch: async (enabled) => ({
					ok: false,
					enabled,
					error: "log-not-started"
				}),
				reconcile: async () => ({
					ok: false,
					enabled: false
				}),
				exportLog: async () => ({
					ok: false,
					reason: "log-not-started"
				}),
				clearLog: async () => ({
					ok: false,
					removed: 0
				}),
				flush: () => void 0,
				subscribe: () => () => void 0,
				raw: () => null
			};
		}
		//#endregion
		//#region src/client/settings-page.ts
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
		/** 取日志能力（装在槽里的那个实例）；能力缺席时返回 null，界面据此走「不可用」分支，不静默。 */
		function logCap() {
			try {
				const log = globalThis.__dshPromptLog;
				return log && typeof log.log === "function" ? log : null;
			} catch (e) {
				return null;
			}
		}
		const TOK = {
			labelPrimary: "var(--dsw-alias-label-primary)",
			labelSecondary: "var(--dsw-alias-label-secondary)",
			labelTertiary: "var(--dsw-alias-label-tertiary)",
			bgLayer: "var(--dsw-alias-bg-layer-3)",
			bgHover: "var(--dsw-alias-bg-layer-2,rgba(255,255,255,.06))",
			border: "var(--dsw-alias-border-l1)",
			accent: "var(--dsw-specific-accent,#f0a45c)",
			danger: "var(--dsw-specific-danger,#e06c75)",
			font: "var(--dsw-font-family)"
		};
		/** 一行：标签在左、控件在右，说明占满行宽正常流排（此前 maxWidth:520 在宽弹窗里半屏换行）。
		*  #179：可选 `icon` —— 行首图标（与本插件底栏按钮同一份 SVG），标签仍是纯文本节点，便于 i18n 门禁扫文案。
		*  #190：与 Btn / Check 同口径透传 data-* / aria-*（`data-dsh-prompt-setting` 等契约钩子要落到 DOM 上，
		*  不透传会被 React 丢掉；只放行这两类，不扩散其它属性）。 */
		function SettingRow(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const extra = {};
			try {
				for (const k of Object.keys(props || {})) if (k.indexOf("data-") === 0 || k.indexOf("aria-") === 0) extra[k] = props[k];
			} catch (e) {}
			const kids = [h("div", {
				key: "head",
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					gap: 12
				}
			}, [h("span", {
				key: "label",
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: 7,
					minWidth: 0,
					fontFamily: TOK.font,
					fontSize: "0.93em",
					color: TOK.labelPrimary
				}
			}, [props.icon ? h("span", {
				key: "icon",
				style: {
					display: "inline-flex",
					alignItems: "center",
					flex: "none"
				}
			}, props.icon) : null, h("span", { key: "text" }, props.label)]), props.control ? h("span", {
				key: "control",
				style: {
					display: "inline-flex",
					alignItems: "center"
				}
			}, props.control) : null])];
			if (props.description) kids.push(h("div", {
				key: "desc",
				style: {
					fontFamily: TOK.font,
					fontSize: "0.86em",
					lineHeight: 1.65,
					color: TOK.labelTertiary
				}
			}, props.description));
			return h("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					gap: 6,
					padding: "10px 0"
				},
				...extra
			}, kids);
		}
		/**
		* 组卡片外壳：边框 + 圆角 + 组外边距。**一处定义**，SettingGroup 与「模板列表」那张卡共用
		* （#77 收尾：模板区此前是一条裸行，夹在两张有壳的卡片之间显得格格不入 —— 现在它也是卡片）。
		* `pad` 可覆盖内边距：内嵌自带 padding 的组件时用更小的值把内容左轨配平到 14px。
		*/
		const cardStyle = (pad) => ({
			border: "1px solid " + TOK.border,
			borderRadius: 12,
			padding: pad,
			margin: "14px 0 4px",
			display: "flex",
			flexDirection: "column",
			fontFamily: TOK.font
		});
		/** 一组：卡片 + 组标题，组内元素由调用方给，间距由这里统一。 */
		function SettingGroup(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			return h("section", { style: cardStyle(props.pad || "2px 14px 12px") }, [props.title ? h("div", {
				key: "title",
				style: {
					fontSize: "0.86em",
					fontWeight: 600,
					color: TOK.labelSecondary,
					padding: "12px 0 0",
					letterSpacing: .2
				}
			}, props.title) : null, ...props.children || []]);
		}
		/** 按钮：三种权重（常规 / 次级 / 危险）。内联样式没有 hover，用一个极小的悬停态实现。 */
		function Btn(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const tone = props.tone || "normal";
			const hoverState = react.useState(false);
			const hover = hoverState[0];
			const base = {
				fontFamily: TOK.font,
				fontSize: "0.89em",
				padding: "6px 12px",
				borderRadius: 8,
				cursor: "pointer",
				transition: "background-color .12s ease, color .12s ease, border-color .12s ease"
			};
			const style = tone === "ghost" ? {
				...base,
				border: "1px solid transparent",
				background: hover ? TOK.bgLayer : "transparent",
				color: hover ? TOK.labelPrimary : TOK.labelSecondary
			} : tone === "danger" ? {
				...base,
				border: "1px solid " + (hover ? TOK.danger : TOK.border),
				background: "transparent",
				color: hover ? TOK.danger : TOK.labelSecondary
			} : {
				...base,
				border: "1px solid " + TOK.border,
				background: hover ? TOK.bgHover : TOK.bgLayer,
				color: TOK.labelPrimary
			};
			const extra = {};
			try {
				if (props.title !== void 0) extra.title = props.title;
				if (props.disabled !== void 0) extra.disabled = props.disabled;
				for (const k of Object.keys(props || {})) if (k.indexOf("data-") === 0 || k.indexOf("aria-") === 0) extra[k] = props[k];
			} catch (e) {}
			return h("button", {
				type: "button",
				style: props.disabled ? {
					...style,
					cursor: "not-allowed",
					opacity: .6
				} : style,
				onMouseEnter: () => hoverState[1](true),
				onMouseLeave: () => hoverState[1](false),
				onClick: props.onClick,
				...extra
			}, props.children);
		}
		/** 复选框：宿主风格的圆角小方框（accent-color 跟随主题），不再是自己画一个控件。
		* 尺寸走 em 吃设置页根 scale（远程开大档一起变大）；flex:none 保命中区不小于框体。
		* 原生 input 不继承 font-size（UA 样式自带字号），em 会锚死在默认字号上跟档无感，
		* 故显式 fontSize:inherit 把父级（已随档缩放的根）字号接进来；关=根回基准，原样。
		* #182：与 Btn 一样透传 data-* / aria-*——BAR_UI_CSS 按 data-dsh-prompt-*-toggle 钩子补原生控件没有的
		* 悬浮/焦点反馈；不透传会被 React 丢掉，钩子永远落不到 DOM 上。 */
		function Check(props) {
			const react = getReact();
			if (!react) return null;
			const extra = {};
			try {
				for (const k of Object.keys(props || {})) if (k.indexOf("data-") === 0 || k.indexOf("aria-") === 0) extra[k] = props[k];
			} catch (e) {}
			return react.createElement("input", {
				type: "checkbox",
				checked: props.checked,
				disabled: props.disabled,
				style: {
					width: "1.15em",
					height: "1.15em",
					flex: "none",
					fontSize: "inherit",
					accentColor: TOK.accent,
					cursor: props.disabled ? "not-allowed" : "pointer",
					margin: 0
				},
				onChange: props.onChange,
				...extra
			});
		}
		/** 下载文本为文件。返回是否成功（失败时调用方改走复制路径）。 */
		function downloadText(text, fileName) {
			try {
				if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") return false;
				if (typeof URL.createObjectURL !== "function") return false;
				const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = fileName;
				document.body.appendChild(a);
				a.click();
				a.remove();
				setTimeout(() => {
					try {
						URL.revokeObjectURL(url);
					} catch (e) {}
				}, 1e3);
				return true;
			} catch (e) {
				return false;
			}
		}
		/** 复制到剪贴板（异步 API 不可用时退回临时 textarea）。返回是否成功。 */
		async function copyText(text) {
			try {
				if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
					await navigator.clipboard.writeText(text);
					return true;
				}
			} catch (e) {}
			try {
				if (typeof document === "undefined") return false;
				const ta = document.createElement("textarea");
				ta.value = text;
				ta.style.position = "fixed";
				ta.style.opacity = "0";
				document.body.appendChild(ta);
				ta.select();
				const done = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
				ta.remove();
				return !!done;
			} catch (e) {
				return false;
			}
		}
		function SettingsPage(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const log = logCap();
			const logOnState = react.useState(log ? !!log.getSwitch().enabled : false);
			const logOn = logOnState[0];
			const noteState = react.useState("");
			const note = noteState[0];
			const confirmState = react.useState(false);
			const confirming = confirmState[0];
			const langState = react.useState(resolveLocale());
			const lang = langState[0];
			const t = (k) => tr(lang, STR[k]);
			const hideState = react.useState(loadHidePreset());
			const hideOn = hideState[0];
			const triggerState = react.useState(loadHoverTrigger());
			const hoverTriggerOn = triggerState[0];
			const reasonText = (code) => {
				return t(code === "host-unavailable" || code === "host-unreachable" ? "logReasonHost" : code === "host-rejected" ? "logReasonRejected" : code === "switch-timeout" ? "logReasonTimeout" : code === "stale" ? "logReasonStale" : "logReasonOther");
			};
			react.useEffect(() => subscribeLocale((l) => {
				langState[1](l);
			}), []);
			react.useEffect(() => subscribeStore(() => {
				try {
					hideState[1](loadHidePreset());
				} catch (e) {}
				try {
					triggerState[1](loadHoverTrigger());
				} catch (e) {}
			}), []);
			react.useEffect(() => {
				const cap = logCap();
				if (!cap || typeof cap.subscribe !== "function") return void 0;
				return cap.subscribe(() => {
					try {
						logOnState[1](!!cap.getSwitch().enabled);
					} catch (e) {}
				});
			}, []);
			const onToggleLog = async (next) => {
				const cap = logCap();
				if (!cap) {
					noteState[1](t("logUnavailable"));
					return;
				}
				const res = await cap.setSwitch(next);
				logEvent$1("settings.log.switch", {
					on: !!res.enabled,
					ok: !!res.ok,
					reason: res.error ?? ""
				});
				if (!res.ok) {
					noteState[1](t("logSwitchFail") + reasonText(res.error));
					try {
						logOnState[1](!!cap.getSwitch().enabled);
					} catch (e) {}
					return;
				}
				logOnState[1](!!res.enabled);
				noteState[1](res.enabled ? t("logSwitchOn") : t("logSwitchOff"));
			};
			const onExport = async () => {
				const cap = logCap();
				if (!cap) {
					noteState[1](t("logUnavailable"));
					return;
				}
				noteState[1](t("logWorking"));
				const res = await cap.exportLog();
				if (!res.ok) {
					noteState[1](t("logExportFail") + reasonText(res.reason));
					return;
				}
				const text = res.text ?? "";
				if (!text) {
					noteState[1](t("logExportEmpty"));
					return;
				}
				const name = res.fileName || "dsh-prompt.log";
				const saved = downloadText(text, name);
				const where = res.path || res.dir || "";
				noteState[1]((saved ? t("logExportSaved") : t("logExportDownloadBlocked")) + " " + name + t("bytesParen").replace("{v}", (res.bytes ?? text.length) + " " + t("logBytes")) + (where ? " · " + where : ""));
			};
			const onCopyPath = async () => {
				const cap = logCap();
				if (!cap) {
					noteState[1](t("logUnavailable"));
					return;
				}
				noteState[1](t("logWorking"));
				const res = await cap.exportLog();
				if (!res.ok) {
					noteState[1](t("logExportFail") + reasonText(res.reason));
					return;
				}
				let target = String(res.path || "").trim();
				if (!target && res.dir) {
					const sep = String(res.dir).indexOf("\\") >= 0 ? "\\" : "/";
					target = String(res.dir).replace(/[\\/]+$/, "") + sep + String(res.fileName || "");
				}
				if (!target) {
					noteState[1](t("logPathFail"));
					return;
				}
				const ok = await copyText(target);
				noteState[1](ok ? t("logPathCopied") + " " + target : t("logPathFail"));
			};
			const onClear = async () => {
				const cap = logCap();
				if (!cap) {
					noteState[1](t("logUnavailable"));
					return;
				}
				if (!confirming) {
					confirmState[1](true);
					noteState[1](t("logClearAsk"));
					return;
				}
				confirmState[1](false);
				const res = await cap.clearLog();
				noteState[1](res.ok ? res.removed > 0 ? t("logClearOk") + " " + res.removed + " " + t("logFiles") : t("logClearNone") : t("logClearFail"));
			};
			const dropped = (() => {
				try {
					const st = log && typeof log.status === "function" ? log.status() : null;
					return st ? st.dropped : 0;
				} catch (e) {
					return 0;
				}
			})();
			const noteStyle = {
				fontFamily: TOK.font,
				fontSize: "0.86em",
				lineHeight: 1.65,
				color: TOK.labelTertiary,
				paddingTop: 8
			};
			const hairline = (key) => h("div", {
				key,
				style: { borderTop: "1px solid " + TOK.border }
			});
			const logGroup = h(SettingGroup, {
				key: "log",
				title: t("logGroup")
			}, [
				h(SettingRow, {
					key: "log-switch",
					label: t("logToggle"),
					description: t("logToggleHint"),
					control: h(Check, {
						checked: logOn,
						disabled: !log,
						onChange: (e) => {
							onToggleLog(!!e.target.checked).catch(() => void 0);
						}
					})
				}),
				h("div", {
					key: "log-where",
					style: {
						fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
						fontSize: "0.82em",
						color: TOK.labelTertiary,
						padding: "0 0 10px",
						wordBreak: "break-all",
						userSelect: "text"
					}
				}, t("logWhere")),
				h("div", {
					key: "log-actions",
					style: {
						display: "flex",
						gap: 8,
						paddingBottom: 2
					}
				}, [h(Btn, {
					key: "export",
					onClick: () => {
						onExport().catch(() => void 0);
					}
				}, t("logExport")), h(Btn, {
					key: "copy",
					tone: "ghost",
					onClick: () => {
						onCopyPath().catch(() => void 0);
					}
				}, t("logCopyPath"))]),
				h("div", {
					key: "log-danger",
					style: {
						display: "flex",
						alignItems: "center",
						gap: 10,
						marginTop: 10,
						paddingTop: 10,
						borderTop: "1px solid " + TOK.border
					}
				}, [h(Btn, {
					key: "clear",
					tone: "danger",
					onClick: () => {
						onClear().catch(() => void 0);
					}
				}, confirming ? t("logClearConfirm") : t("logClear")), dropped > 0 ? h("span", {
					key: "dropped",
					style: {
						fontFamily: TOK.font,
						fontSize: "0.82em",
						color: TOK.labelTertiary
					}
				}, t("logDropped") + " " + dropped) : null])
			]);
			if (note) logGroup.props.children.push(h("div", {
				key: "log-note",
				style: noteStyle
			}, note));
			return h("div", {
				style: {
					padding: 4,
					display: "flex",
					flexDirection: "column",
					fontSize: "var(--dsh-content-font-size, 14px)"
				},
				"data-dsh-prompt-settings-root": "1"
			}, [h(SettingGroup, {
				key: "list",
				pad: "4px 6px 8px"
			}, [
				h(SettingRow, {
					key: "hide-preset",
					"data-dsh-prompt-setting": "hidePreset",
					icon: h(PresetEyeIcon, { open: hideOn }),
					label: t("hidePresetToggle"),
					description: t("hidePresetHint"),
					control: h(Check, {
						checked: hideOn,
						"data-dsh-prompt-hide-toggle": "1",
						onChange: (e) => {
							saveHidePreset(!!e.target.checked);
							hideState[1](loadHidePreset());
						}
					})
				}),
				h(SettingRow, {
					key: "trigger-mode",
					"data-dsh-prompt-setting": "triggerMode",
					icon: h(TriggerPointerIcon, { clickOnly: !hoverTriggerOn }),
					label: t("triggerRowLabel"),
					description: t("triggerHint"),
					control: h(TriggerModeButton, {
						hover: hoverTriggerOn,
						lang
					})
				}),
				hairline("sep-hide-browser"),
				h(TemplateBrowser, {
					key: "browser",
					compact: false,
					collapsible: true
				})
			]), logGroup]);
		}
		/** 记一条日志事件。出口只有一个：日志能力装进 globalThis.__dshPromptLog 的那个实例。
		*  走槽而不是 import 的原因：本仓既有回归脚本会把客户端模块逐个转译后单独 require
		*  （scripts/.rt-tmp/*.cjs），而单文件 bundle 里也没有可用的模块内 require——槽是两边都能用的唯一机制。
		*  能力缺席时是空操作，绝不因为记日志失败而影响功能。 */
		function logEvent$1(event, fields) {
			try {
				const log = globalThis.__dshPromptLog;
				if (log && typeof log.log === "function") log.log(event, fields);
			} catch (e) {}
		}
		//#endregion
		//#region src/client/index.ts
		/**
		* 装配器（非 barrel，不扩转口）（#171 N6：可 import 者 —— 无（构建入口，不被源码进口））。
		* 跑浏览器 bundle 线；禁被 src/update/host 进口（DO-NOT-IMPORT），禁跨运行时进口。
		*/
		/**
		* dsh-prompt — client 入口
		* 装配：input.right 入口按钮 / input.overlay 面板浮层 / settings.section 配置页（直属设置面板）/ inputTriggers /prompt 触发源（#9）
		*/
		/** 记一条调试级事件（先问开关再组装字段：关着开关时连字符串都不拼，包内兜底拦不住调用前的求值）。 */
		function logDebug(event, fields) {
			try {
				const log = getLog();
				if (!log.isEnabled(event)) return;
				log.log(event, fields);
			} catch (e) {}
		}
		/**
		* 为什么要有：真机/用户现场「面板没开 / 设置跳不过去 / 远程空白」时，观察者只能看 DOM 猜；
		* 一个按需开启的结构化快照能把「面板开合、触发方式、行数、设置项、远程/弹层/日志状态」一次说清。
		*
		* 为什么不走常规日志：日志清单（src/client/log/manifest 与 scripts/check-log-shape.mjs 的
		* EVENT_FIELDS）是冻结契约，里面没有这类瞬时快照字段；硬塞会让每次常规运行都多一条事件，
		* 还可能把模板名/正文带进日志。诊断是排障时才开的东西 ⇒ 默认零成本。
		*
		* 怎么开（三选一，默认全关）：
		*   ① URL 参数 `?dsh-prompt-diag=1`（只影响本页、不落盘；`=0` 显式关，优先级高于 localStorage）；
		*   ② localStorage 键 `dsh-prompt-diag` 值为 `1`（跨刷新常开）；
		*   ③ 已开启后控制台：`__dshPromptDiag.snapshot()` 取快照 / `.dump()` 打印 /
		*      `.disable()` / `.enable()` 反复开关（幂等；对象留在原地只为再次 enable）。
		*
		* 为什么这样设计：不新增任何 UI 入口（AC 要求不污染产品界面），开关都属于用户/排障者的主动动作；
		* 默认关时**不挂 window 对象、不注册监听、不打一行 console**，常规用户零感知；快照是只读聚合，
		* 不读模板正文/输入草稿，也不写常规日志（无隐私外溢、无噪声）；URL 只读不写回，localStorage
		* 只在用户自己写时参与，刷新后完全按配置重新决定（可重复、不残留上次会话状态）。
		*
		* 与门禁的关系：`scripts/check-real-hooks.mjs` 断言构建产物里含 `__dshPromptDiag`、
		* `dsh-prompt-diag`、`[dsh-prompt:diag]` 三个标记；`scripts/check-log-shape.mjs` 的诚实白名单
		* 允许且只允许本文件这一处 `console.debug`（诊断输出，默认关闭时永不执行）；改任一标记或挪这处调用
		* 必须同步门禁与 `docs/real/hooks.md`。
		*/
		const DIAG_CONTRACT_VERSION = 1;
		const DIAG_KEY = "dsh-prompt-diag";
		/**
		* 输出一行诊断信息。
		* 门禁白名单允许且只允许这一处 `console.debug`（见 `scripts/check-log-shape.mjs` 的
		* `checkConsoleAllowlist`）：常规输出必须走日志能力，诊断是不走日志能力的按需输出，
		* 所以在这里直白地调用 debug 通道一次；默认关闭时这段永远不会执行。
		*/
		function diagPrint(msg, payload) {
			try {
				if (typeof console === "undefined" || typeof console.debug !== "function") return;
				console.debug(msg, ...payload === void 0 ? [] : [payload]);
			} catch (e) {}
		}
		/** 把配置值归一成布尔；不认识的值返回 null（= 没配，继续看下一级来源）。 */
		function diagFlag(raw) {
			if (typeof raw !== "string" || raw === "") return null;
			const v = raw.trim().toLowerCase();
			if (v === "1" || v === "true" || v === "on" || v === "yes") return true;
			if (v === "0" || v === "false" || v === "off" || v === "no") return false;
			return null;
		}
		/** 优先级：URL 查询参数 > localStorage > 默认关。 */
		function readDiagConfig() {
			try {
				if (typeof window !== "undefined") {
					const search = window.location && window.location.search || "";
					const q = diagFlag(new URLSearchParams(search).get(DIAG_KEY));
					if (q !== null) return {
						on: q,
						source: "url"
					};
				}
			} catch (e) {}
			try {
				if (typeof window !== "undefined" && window.localStorage) {
					const s = diagFlag(window.localStorage.getItem(DIAG_KEY));
					if (s !== null) return {
						on: s,
						source: "localStorage"
					};
				}
			} catch (e) {}
			return {
				on: false,
				source: "default"
			};
		}
		/** 安全查一个元素（无 document / SSR / 选择器异常一律 null）。 */
		function diagEl(sel) {
			try {
				return typeof document !== "undefined" && document ? document.querySelector(sel) : null;
			} catch (e) {
				return null;
			}
		}
		function diagAttr(sel, name) {
			const el = diagEl(sel);
			try {
				return el && typeof el.getAttribute === "function" ? el.getAttribute(name) : null;
			} catch (e) {
				return null;
			}
		}
		/** 只读聚合：不读正文、不触发任何渲染，缺失/异常一律降级成 null。 */
		function diagSnapshot() {
			let hidePreset = null;
			try {
				const el = diagEl("[data-dsh-prompt-hide-toggle]");
				hidePreset = el ? !!el.checked : null;
			} catch (e) {}
			const surface = [];
			try {
				if (typeof document !== "undefined" && document) {
					const list = document.querySelectorAll("[data-dsh-prompt-panel-surface]");
					for (let i = 0; i < list.length; i++) {
						const el = list[i];
						const v = el && typeof el.getAttribute === "function" ? el.getAttribute("data-dsh-prompt-panel-surface") : null;
						if (v && surface.indexOf(v) < 0) surface.push(v);
					}
				}
			} catch (e) {}
			const rows = {
				total: 0,
				insert: 0,
				settings: 0,
				names: []
			};
			try {
				if (typeof document !== "undefined" && document) {
					const list = document.querySelectorAll("[data-dsh-prompt-row-role]");
					rows.total = list.length;
					for (let i = 0; i < list.length; i++) {
						const el = list[i];
						try {
							const role = el.getAttribute("data-dsh-prompt-row-role");
							if (role === "insert") rows.insert += 1;
							else if (role === "settings") rows.settings += 1;
							const name = el.getAttribute("data-dsh-prompt-row-name");
							if (name && rows.names.length < 20) rows.names.push(name);
						} catch (e) {}
					}
				}
			} catch (e) {}
			let logOn = null;
			try {
				logOn = !!getLog().getSwitch().enabled;
			} catch (e) {}
			let panelOpen = null;
			try {
				panelOpen = isPanelOpen();
			} catch (e) {}
			let triggerMode = null;
			try {
				triggerMode = isHoverTriggerEnabled() ? "hover" : "click";
			} catch (e) {}
			let at = "";
			try {
				at = (/* @__PURE__ */ new Date()).toISOString();
			} catch (e) {}
			return {
				contract: DIAG_CONTRACT_VERSION,
				at,
				panel: {
					open: panelOpen,
					state: diagAttr("[data-dsh-prompt-entry]", "data-dsh-prompt-panel-state"),
					surface
				},
				trigger: { mode: triggerMode },
				rows,
				settings: {
					hidePreset,
					triggerMode: diagAttr("[data-dsh-prompt-trigger]", "data-dsh-prompt-trigger-mode")
				},
				modal: {
					kind: diagAttr("[data-dsh-prompt-modal-kind]", "data-dsh-prompt-modal-kind"),
					open: !!diagEl("[data-dsh-prompt-modal]")
				},
				log: { enabled: logOn }
			};
		}
		/**
		* 安装 `window.__dshPromptDiag`；已存在则复用（幂等）。
		* disable 只把 `enabled` 置 false、不删对象 —— 这是「可反复开关」的落点：控制台还能再 enable。
		*/
		function publishDiag() {
			try {
				const g = typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : null;
				if (!g) return null;
				if (g.__dshPromptDiag && typeof g.__dshPromptDiag === "object") {
					try {
						g.__dshPromptDiag.enabled = true;
					} catch (e) {}
					return g.__dshPromptDiag;
				}
				const api = {
					contract: DIAG_CONTRACT_VERSION,
					enabled: true,
					snapshot: () => {
						try {
							return diagSnapshot();
						} catch (e) {
							return {
								contract: DIAG_CONTRACT_VERSION,
								error: String(e && e.message || e)
							};
						}
					},
					dump: () => {
						const snap = api.snapshot();
						diagPrint("[dsh-prompt:diag] snapshot", snap);
						return snap;
					},
					enable: () => {
						try {
							publishDiag();
							return true;
						} catch (e) {
							return false;
						}
					},
					disable: () => {
						try {
							api.enabled = false;
							return false;
						} catch (e) {
							return false;
						}
					}
				};
				g.__dshPromptDiag = api;
				return api;
			} catch (e) {
				return null;
			}
		}
		/** apply() 调用的页面级安装：配置为开才发布对象并打一行固定前缀的提示。 */
		function installDiag() {
			let cfg = {
				on: false,
				source: "default"
			};
			try {
				cfg = readDiagConfig();
			} catch (e) {}
			if (!cfg.on) return;
			if (!publishDiag()) return;
			diagPrint("[dsh-prompt:diag] enabled (source: " + cfg.source + "); snapshot: __dshPromptDiag.snapshot()");
		}
		const inject = ["slots", "inputTriggers"];
		/** 面板浮层（conversation.input.overlay，session 作用域 → 有 useInput/inputActions） */
		function PanelHost(props) {
			const react = getReact();
			if (!react) return null;
			const h = react.createElement;
			const openState = react.useState(isPanelOpen());
			const open = openState[0];
			react.useEffect(() => {
				onPanelOpen((v) => openState[1](v));
				logDebug("panel.host.mount", {
					propCount: Object.keys(props || {}).length,
					hasUseInput: !!props.useInput,
					hasInputActions: !!props.inputActions
				});
			}, []);
			if (!open) return null;
			return h(PanelPortal, null, h(TemplateBrowser, {
				compact: true,
				useInput: props.useInput,
				inputActions: props.inputActions
			}));
		}
		/**
		* 注入染色描边样式段（CSS 本体在 `template-browser.ts` 的 `INK_TINT_CSS`，与钩子属性同一处；这里只做注入机制）。
		* 三条「不这么写」的原因：① 内联 textShadow 优先级高于注入规则，会把方案焊死；② `@media
		* (prefers-color-scheme)` 在纯浏览器里反映的是 OS 而不是手动选的主题（桌面端被 nativeTheme 同步、
		* 浏览器端不会）⇒ 一律用令牌；③ 不用 `-webkit-text-stroke`：外露环只有半像素、DPR 1.25 时实心环
		* 掉 77%，且不带 `paint-order` 会把字心填色吃光（研究 152 §1/§3/§4）。
		* 为什么注入点在这里而不是 template-browser.ts：`template-browser.ts:47-52` 记着「往该文件加 import 边会让既有回归脚本
		* 全部找不到模块」的代价（`./style-ownership` 是 10+ 张手抄表的共同依赖）；index.ts 没有回归脚本把它
		* 当手抄根，这条边零外溢。归属走 style-ownership 的共用注入缝（`data-plugin='dsh-prompt'` + 私有标记，
		* 幂等、同值不重写）；页面级只注一次，回收交给宿主样式账本，不随会话拆装。
		*/
		const INK_STYLE_MARKER = "ink-tint";
		function applyInkTintStyle() {
			try {
				const doc = styleDocument();
				if (!doc) return;
				applyOwnedStyle(doc, INK_STYLE_MARKER, INK_TINT_CSS);
			} catch (e) {}
		}
		/**
		* 取色浮层的交互反馈样式段（CSS 本体在 `template-browser.ts` 的 `INK_UI_CSS`）：可点控件的 hover / active /
		* focus 反馈，同样走归属缝注入（另一条私有标记，互不覆盖），页面级只注一次。
		*/
		const INK_UI_STYLE_MARKER = "ink-ui";
		function applyInkUiStyle() {
			try {
				const doc = styleDocument();
				if (!doc) return;
				applyOwnedStyle(doc, INK_UI_STYLE_MARKER, INK_UI_CSS);
			} catch (e) {}
		}
		/**
		* 小列表的交互反馈样式段（CSS 本体在 `template-browser.ts` 的 `BAR_UI_CSS`，#165 需求 1/3）：
		* 底栏/云/搜索/行内动作/图钉/屏蔽钮/关闭的 hover / active / focus 反馈，
		* 同样走归属缝注入（第三条私有标记，互不覆盖），页面级只注一次。
		*/
		const BAR_UI_STYLE_MARKER = "bar-ui";
		function applyBarUiStyle() {
			try {
				const doc = styleDocument();
				if (!doc) return;
				applyOwnedStyle(doc, BAR_UI_STYLE_MARKER, BAR_UI_CSS);
			} catch (e) {}
		}
		/**
		* 悬停提示 portal 的样式段 + 事件接管（CSS 本体在 `./hover-tip` 的 `HOVER_TIP_CSS`）：
		* 整面 title 原生提示 → 按钮上方单行 popover。同样走归属缝注入（第四条私有标记，
		* 互不覆盖），页面级只注/只装一次；监听挂在样式文档上，随页面走。
		*/
		const HOVER_TIP_STYLE_MARKER = "hover-tip";
		function applyHoverTipStyle() {
			try {
				const doc = styleDocument();
				if (!doc) return;
				applyOwnedStyle(doc, HOVER_TIP_STYLE_MARKER, HOVER_TIP_CSS);
				installHoverTip(doc);
			} catch (e) {}
		}
		function apply(ctx) {
			const log = startLog();
			log.reconcile().catch(() => void 0);
			log.log("app.boot", {
				hasReact: !!getReact(),
				lang: getLang(),
				entryCount: 7
			});
			ctx.effect(() => {
				let localeSvc = void 0;
				try {
					localeSvc = ctx.get ? ctx.get("locale") : void 0;
				} catch (e) {
					localeSvc = void 0;
				}
				let adapter = void 0;
				if (localeSvc && typeof localeSvc.getSnapshot === "function") adapter = {
					getActive: () => {
						try {
							return (localeSvc.getSnapshot() || {}).active || "";
						} catch (e) {
							return "";
						}
					},
					subscribe: (fn) => {
						try {
							return typeof localeSvc.subscribe === "function" ? localeSvc.subscribe(fn) : void 0;
						} catch (e) {
							return;
						}
					}
				};
				const uninstall = installLocaleService(adapter);
				return () => {
					uninstall();
				};
			}, "dsh-prompt: locale");
			ctx.effect(() => {
				ensureLoaded().catch(() => void 0);
			}, "dsh-prompt: store load");
			ctx.effect(() => {
				const sync = () => {
					try {
						setHoverTriggerEnabled(loadHoverTrigger());
					} catch (e) {}
				};
				sync();
				let off;
				try {
					off = subscribeStore(sync);
				} catch (e) {
					off = void 0;
				}
				return () => {
					try {
						if (typeof off === "function") off();
					} catch (e) {}
				};
			}, "dsh-prompt: trigger mode");
			armInputFocusTrack();
			applyInkTintStyle();
			applyInkUiStyle();
			applyBarUiStyle();
			applyHoverTipStyle();
			installDiag();
			ctx.effect(() => ctx.slots.inject("conversation.input.right", () => ctx.slots.register({
				name: "conversation.input.right",
				id: "dsh-prompt-entry",
				order: 8,
				label: () => "dsh-prompt"
			}, (props) => {
				const react = getReact();
				if (!react) return null;
				const h = react.createElement;
				const openState = react.useState(isPanelOpen());
				react.useEffect(() => onPanelOpen((v) => openState[1](v)), []);
				let sidebarCtl = void 0;
				let sidebarLeftCtl = void 0;
				let workspaceSessions = void 0;
				let workspaceList = void 0;
				let workspaceUI = void 0;
				try {
					sidebarCtl = ctx.get ? ctx.get("sidebarRight") : void 0;
				} catch (e) {
					sidebarCtl = void 0;
				}
				try {
					sidebarLeftCtl = ctx.get ? ctx.get("sidebarLeft") : void 0;
				} catch (e) {
					sidebarLeftCtl = void 0;
				}
				try {
					workspaceSessions = ctx.get ? ctx.get("sessions") : void 0;
				} catch (e) {
					workspaceSessions = void 0;
				}
				try {
					workspaceList = ctx.get ? ctx.get("workspaces") : void 0;
				} catch (e) {
					workspaceList = void 0;
				}
				try {
					workspaceUI = ctx.get ? ctx.get("uiWorkspace") : void 0;
				} catch (e) {
					workspaceUI = void 0;
				}
				return h(EntryButton, {
					open: openState[0],
					sidebarCtl,
					sidebarLeftCtl,
					workspaceSessions,
					workspaceList,
					workspaceUI,
					sessionId: props.sessionId
				});
			})), "dsh-prompt: entry");
			ctx.effect(() => ctx.slots.inject("conversation.input.overlay", () => ctx.slots.register({
				name: "conversation.input.overlay",
				id: "dsh-prompt-panel",
				order: 2,
				label: () => "dsh-prompt panel"
			}, PanelHost)), "dsh-prompt: panel");
			const SETTINGS_TRIGGER_LABEL_RE = /设置|Settings/i;
			const goSettings = (done) => {
				const finish = (ok, error) => {
					if (!ok) logEvent("remote.direct.open", {
						method: "dom",
						ok: false
					});
					if (done) try {
						done(ok, error);
					} catch (e) {}
				};
				try {
					if (typeof document === "undefined") {
						finish(false, "no-document");
						return;
					}
					const label = tr(getLang(), STR.sectionName);
					const isOwnChrome = (b) => {
						try {
							if (b.hasAttribute && b.hasAttribute("data-dsh-prompt-chrome")) return true;
							return !!(b.closest && b.closest("[data-dsh-prompt-bar]"));
						} catch (e) {
							return false;
						}
					};
					const allButtons = () => {
						try {
							return Array.prototype.slice.call(document.querySelectorAll("button")).filter((b) => !isOwnChrome(b));
						} catch (e) {
							return [];
						}
					};
					const clickCell = () => {
						try {
							const cell = allButtons().find((b) => (b.textContent || "").trim() === label);
							if (!cell) return false;
							cell.click();
							return true;
						} catch (e) {}
						return false;
					};
					if (clickCell()) {
						finish(true);
						return;
					}
					const hostOpenSettings = () => {
						try {
							const sc = ctx.shortcuts;
							const reg = sc && sc.registry;
							if (!reg || typeof reg.invoke !== "function") return false;
							reg.invoke("settings.open", { modal: null });
							return true;
						} catch (e) {
							return false;
						}
					};
					const launcherAnchor = () => {
						try {
							const row = document.querySelector("[class*=\"triggerRow\"]");
							const btn = row ? row.querySelector("button[aria-haspopup]") || row.querySelector("button") : null;
							return btn && !isOwnChrome(btn) ? btn : null;
						} catch (e) {
							return null;
						}
					};
					const settingsMenuItem = () => {
						try {
							const items = Array.prototype.slice.call(document.querySelectorAll("button[role=\"menuitem\"]")).filter((b) => !isOwnChrome(b));
							return items.find((b) => SETTINGS_TRIGGER_LABEL_RE.test((b.textContent || "").trim())) || items.find((b) => !!b.getAttribute("aria-keyshortcuts")) || null;
						} catch (e) {
							return null;
						}
					};
					const named = (b) => {
						const hay = [
							b.getAttribute("aria-label"),
							b.getAttribute("title"),
							(b.textContent || "").trim()
						].filter((s) => !!s).join(" ");
						return SETTINGS_TRIGGER_LABEL_RE.test(hay);
					};
					const dialogTriggers = () => {
						try {
							return Array.prototype.slice.call(document.querySelectorAll("button[aria-haspopup=\"dialog\"]")).filter((b) => !isOwnChrome(b));
						} catch (e) {
							return [];
						}
					};
					const trig = dialogTriggers().find(named) || dialogTriggers().find((b) => /trigger/i.test(String(b.className || ""))) || dialogTriggers().find((b) => !!b.getAttribute("aria-keyshortcuts")) || allButtons().find(named);
					const commandSent = hostOpenSettings();
					const anchor = launcherAnchor();
					if (!commandSent && !anchor && !trig) {
						finish(false, "no-trigger");
						return;
					}
					const clickDomEntries = () => {
						if (anchor) try {
							anchor.click();
						} catch (e) {}
						if (trig) try {
							trig.click();
						} catch (e) {}
					};
					if (!commandSent) clickDomEntries();
					let n = 0;
					const tid = setInterval(() => {
						try {
							if (clickCell()) {
								clearInterval(tid);
								finish(true);
								return;
							}
							n += 1;
							const item = settingsMenuItem();
							if (item) try {
								item.click();
							} catch (e) {}
							if (n === 6) {
								hostOpenSettings();
								if (!item) clickDomEntries();
							}
							if (n > 18) {
								clearInterval(tid);
								finish(false, "timeout");
							}
						} catch (e) {
							try {
								clearInterval(tid);
							} catch (err) {}
							finish(false, "exception");
						}
					}, 200);
				} catch (e) {
					finish(false, "exception");
				}
			};
			setGoSettingsHandler(goSettings);
			try {
				globalThis.__dshPromptGoSettings = goSettings;
			} catch (e) {}
			if (ctx.inputTriggers && typeof ctx.inputTriggers.registerSource === "function") ctx.effect(() => ctx.inputTriggers.registerSource(buildPromptSource()), "dsh-prompt: /prompt source");
		}
		/** 记一条日志事件（槽机制与 template-browser.ts 同构：#149 起「设置→模板管理」失败不再静默）。 */
		function logEvent(event, fields) {
			try {
				const log = globalThis.__dshPromptLog;
				if (log && typeof log.log === "function") log.log(event, fields);
			} catch (e) {}
		}
		//#endregion
		exports.SettingsPage = SettingsPage;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map