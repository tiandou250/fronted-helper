export interface CompItem {
  id: string;
  name: string;
  en: string;
  cat: CompCat;
  /** 一句话说明它解决什么问题 */
  note: string;
  /** 可直接抄的代码片段 */
  code: string;
}

export type CompCat =
  | "input"
  | "display"
  | "feedback"
  | "nav"
  | "overlay"
  | "data";

export const COMP_CATS: { id: CompCat; name: string; en: string }[] = [
  { id: "input", name: "输入与表单", en: "Input" },
  { id: "display", name: "展示", en: "Display" },
  { id: "feedback", name: "反馈与状态", en: "Feedback" },
  { id: "nav", name: "导航", en: "Navigation" },
  { id: "overlay", name: "浮层", en: "Overlay" },
  { id: "data", name: "数据", en: "Data" },
];

/**
 * 常用部件库
 *
 * 来源：参考 easyui.site 的组件目录，从 141 个里挑出真正高频的 30 个。
 * 挑选标准只有一条——「一个正常的网站会不会用到它」。
 * 花哨但用不上的（gooey-menu、evil-eye、butterfly 这类）一律不收。
 */
export const COMPONENTS: CompItem[] = [
  // ================= 输入与表单 =================
  {
    id: "button",
    name: "按钮",
    en: "Button",
    cat: "input",
    note: "主按钮、次按钮、幽灵按钮三档。永远只需要这三档，第四档开始用户就分不清主次了。",
    code: `.btn {\n  padding: 12px 26px;\n  border-radius: 999px;\n  font-weight: 600;\n  transition: transform .15s, box-shadow .15s;\n}\n.btn--primary { background: #111; color: #fff; }\n.btn--ghost { background: transparent; border: 1.5px solid currentColor; }\n.btn:active { transform: scale(.96); }`,
  },
  {
    id: "toggle",
    name: "开关",
    en: "Switch",
    cat: "input",
    note: "二选一且立即生效用它，不要用复选框。轨道宽度必须是拇指宽度的两倍以上，否则滑动时会显得挤。",
    code: `.switch {\n  width: 52px; height: 30px;\n  border-radius: 999px;\n  background: #ccc;\n  transition: background .22s;\n}\n.switch::after {\n  width: 24px; height: 24px;\n  border-radius: 50%;\n  background: #fff;\n  transition: transform .22s cubic-bezier(.16,1,.3,1);\n}\n.switch[aria-checked="true"] { background: #111; }\n.switch[aria-checked="true"]::after { transform: translateX(22px); }`,
  },
  {
    id: "checkbox",
    name: "复选框",
    en: "Checkbox",
    cat: "input",
    note: "多选、且需要提交才生效时用它。勾选动画不要用 scale 缩放——用 SVG 路径描边，勾是「画」出来的。",
    code: `.check {\n  width: 22px; height: 22px;\n  border: 2px solid #111;\n  border-radius: 6px;\n}\n.check path {\n  stroke-dasharray: 1;\n  stroke-dashoffset: 1;\n  transition: stroke-dashoffset .25s;\n}\n.check[aria-checked="true"] path { stroke-dashoffset: 0; }`,
  },
  {
    id: "input-field",
    name: "输入框",
    en: "Input",
    cat: "input",
    note: "移动端字号必须 ≥16px，否则 iOS 聚焦时会自动放大整页。错误态用边框颜色 + 下方一行文字，不要只靠颜色。",
    code: `.field {\n  height: 48px;\n  padding: 0 16px;\n  font-size: 16px;\n  border: 1.5px solid #d4d4d4;\n  border-radius: 12px;\n  transition: border-color .2s, box-shadow .2s;\n}\n.field:focus {\n  outline: none;\n  border-color: #111;\n  box-shadow: 0 0 0 4px rgba(0,0,0,.08);\n}\n.field[aria-invalid="true"] { border-color: #dc2626; }`,
  },
  {
    id: "search",
    name: "搜索框",
    en: "Search",
    cat: "input",
    note: "展开式搜索能省一整行导航空间。图标跟着输入框走，不要单独占位——用户视线不用跳。",
    code: `.search {\n  display: flex; align-items: center; gap: 10px;\n  height: 46px; padding: 0 18px;\n  border-radius: 999px;\n  background: #efefef;\n  transition: width .3s var(--ease);\n}\n.search:focus-within {\n  width: 320px;\n  background: #fff;\n  box-shadow: 0 0 0 4px rgba(0,0,0,.06);\n}`,
  },
  {
    id: "select",
    name: "下拉选择",
    en: "Select",
    cat: "input",
    note: "选项少于 5 个时直接用单选按钮，展开面板反而多一次点击。超过 5 个才需要下拉。",
    code: `.select__menu {\n  opacity: 0;\n  transform: translateY(-8px) scale(.97);\n  transform-origin: top;\n  transition: opacity .18s, transform .18s var(--ease);\n  pointer-events: none;\n}\n.select__menu.open {\n  opacity: 1;\n  transform: none;\n  pointer-events: auto;\n}`,
  },
  {
    id: "otp",
    name: "验证码输入",
    en: "OTP Input",
    cat: "input",
    note: "每格一个数字，自动跳到下一格。回退时跳回上一格并清空——这个细节不做，用户会觉得难用。",
    code: `.otp { display: flex; gap: 10px; }\n.otp input {\n  width: 46px; height: 56px;\n  text-align: center;\n  font-size: 22px; font-weight: 700;\n  border-radius: 12px;\n  border: 1.5px solid #d4d4d4;\n}\n.otp input:focus { border-color: #111; transform: scale(1.06); }`,
  },
  {
    id: "slider",
    name: "滑块",
    en: "Slider",
    cat: "input",
    note: "连续数值用它。轨道已填充部分和未填充部分要有明确对比，否则看不出当前值在哪。",
    code: `.slider__fill {\n  height: 6px; border-radius: 3px;\n  background: #111;\n  transform-origin: left;\n  transform: scaleX(var(--p));\n}\n.slider__thumb {\n  width: 22px; height: 22px; border-radius: 50%;\n  background: #fff; border: 2px solid #111;\n  transition: transform .15s;\n}\n.slider__thumb:active { transform: scale(1.25); }`,
  },

  // ================= 展示 =================
  {
    id: "badge",
    name: "徽章",
    en: "Badge",
    cat: "display",
    note: "状态标记。带数字的徽章要设最小宽度，否则数字从 9 变 10 时圆会突然变椭圆。",
    code: `.badge {\n  min-width: 22px; height: 22px;\n  padding: 0 7px;\n  border-radius: 999px;\n  font-size: 12px; font-weight: 700;\n  display: inline-flex;\n  align-items: center; justify-content: center;\n}`,
  },
  {
    id: "avatar",
    name: "头像组",
    en: "Avatar Stack",
    cat: "display",
    note: "多人协作时显示参与者。重叠间距取头像宽度的 1/4 左右，太多人时折叠成「+N」。",
    code: `.avatars { display: flex; }\n.avatars img {\n  width: 40px; height: 40px;\n  border-radius: 50%;\n  border: 3px solid var(--bg);\n  margin-left: -12px;\n  transition: transform .2s var(--ease);\n}\n.avatars img:hover {\n  transform: translateY(-6px) scale(1.1);\n  z-index: 2;\n}`,
  },
  {
    id: "card",
    name: "卡片",
    en: "Card",
    cat: "display",
    note: "内容容器。整卡可点时，卡内不能再有独立链接——两个可点区域嵌套是常见的可用性陷阱。",
    code: `.card {\n  border-radius: 20px;\n  background: #fff;\n  overflow: hidden;\n  transition: transform .25s var(--ease), box-shadow .25s;\n}\n.card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 18px 40px rgba(0,0,0,.12);\n}`,
  },
  {
    id: "stat",
    name: "数据卡",
    en: "Stat Card",
    cat: "display",
    note: "一个数字 + 一个变化趋势。数字用等宽字体，否则刷新时整行会左右抖。",
    code: `.stat__num {\n  font-size: 34px; font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -.02em;\n}\n.stat__delta { font-size: 13px; font-weight: 600; }\n.stat__delta.up { color: #16a34a; }\n.stat__delta.down { color: #dc2626; }`,
  },
  {
    id: "tabs",
    name: "标签页",
    en: "Tabs",
    cat: "display",
    note: "切换内容用。指示条要跟着动，不要瞬间跳过去——滑动能告诉用户「它们是同一组」。",
    code: `.tab__bar {\n  position: absolute; bottom: 0; left: 0;\n  height: 3px; border-radius: 2px;\n  background: #111;\n  transition: transform .3s var(--ease), width .3s var(--ease);\n}\n/* JS 里改 transform: translateX(目标 left) 和 width */`,
  },
  {
    id: "accordion",
    name: "手风琴",
    en: "Accordion",
    cat: "display",
    note: "折叠内容。高度过渡用 grid-template-rows 从 0fr 到 1fr，不要用 max-height——后者要么卡要么跳。",
    code: `.acc__body {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows .34s var(--ease);\n}\n.acc__body.open { grid-template-rows: 1fr; }\n.acc__inner { overflow: hidden; }\n.acc__icon { transition: transform .3s var(--ease); }\n.acc.open .acc__icon { transform: rotate(180deg); }`,
  },
  {
    id: "skeleton",
    name: "骨架屏",
    en: "Skeleton",
    cat: "display",
    note: "加载时占位。骨架的形状必须和真实内容一致，否则内容出现时页面会跳一下，反而更糟。",
    code: `.skel {\n  border-radius: 6px;\n  background: linear-gradient(90deg,\n    #e8e8e8 25%, #f2f2f2 50%, #e8e8e8 75%);\n  background-size: 200% 100%;\n  animation: skel 1.6s linear infinite;\n}\n@keyframes skel { to { background-position: -200% 0; } }`,
  },
  {
    id: "table",
    name: "数据表格",
    en: "Data Table",
    cat: "display",
    note: "窄屏不要横向滚动，把每一行改成一张堆叠卡片。表头用 sticky 吸顶，长表格滚动时不会丢失列名。",
    code: `.tbl th {\n  position: sticky; top: 0;\n  background: var(--bg);\n  font-size: 12px; letter-spacing: .08em;\n  text-transform: uppercase;\n}\n@media (max-width: 768px) {\n  .tbl tr { display: block; margin-bottom: 12px; }\n  .tbl td { display: flex; justify-content: space-between; }\n  .tbl td::before { content: attr(data-label); }\n}`,
  },

  // ================= 反馈与状态 =================
  {
    id: "alert",
    name: "警告提示",
    en: "Alert",
    cat: "feedback",
    note: "四种语义：信息、成功、警告、错误。左侧色条 + 图标 + 文字三重编码，色盲用户也能分辨。",
    code: `.alert {\n  display: flex; gap: 12px;\n  padding: 14px 18px;\n  border-radius: 12px;\n  border-left: 4px solid;\n}\n.alert--info { border-color: #3b82f6; background: #eff6ff; }\n.alert--ok { border-color: #16a34a; background: #f0fdf4; }\n.alert--warn { border-color: #f59e0b; background: #fffbeb; }\n.alert--err { border-color: #dc2626; background: #fef2f2; }`,
  },
  {
    id: "toast",
    name: "轻提示",
    en: "Toast",
    cat: "feedback",
    note: "操作后的短暂反馈，3 秒自动消失。不要用它承载需要用户决策的信息——用户来不及读就消失了。",
    code: `.toast {\n  position: fixed; bottom: 24px; left: 50%;\n  transform: translate(-50%, 120%);\n  opacity: 0;\n  transition: transform .34s var(--ease), opacity .34s;\n}\n.toast.show {\n  transform: translate(-50%, 0);\n  opacity: 1;\n}`,
  },
  {
    id: "progress",
    name: "进度条",
    en: "Progress",
    cat: "feedback",
    note: "有明确百分比时用确定进度条，没有时用不定进度条。永远不要让确定进度条卡在 99% 不动。",
    code: `.prog {\n  height: 6px; border-radius: 3px;\n  background: #e0e0e0; overflow: hidden;\n}\n.prog__fill {\n  height: 100%; border-radius: 3px;\n  background: #111;\n  transform-origin: left;\n  transform: scaleX(var(--p));\n  transition: transform .4s var(--ease);\n}\n.prog--indeterminate .prog__fill {\n  width: 40%;\n  animation: progSlide 1.4s ease-in-out infinite;\n}`,
  },
  {
    id: "spinner",
    name: "加载指示",
    en: "Spinner",
    cat: "feedback",
    note: "预计等待超过 1 秒才显示转圈。立刻显示转圈会让用户觉得「点了没反应」——闪一下反而更像故障。",
    code: `.spin {\n  width: 28px; height: 28px;\n  border-radius: 50%;\n  border: 3px solid #e0e0e0;\n  border-top-color: #111;\n  animation: spin .8s linear infinite;\n}\n@keyframes spin { to { transform: rotate(360deg); } }`,
  },
  {
    id: "empty",
    name: "空状态",
    en: "Empty State",
    cat: "feedback",
    note: "没有数据时的页面。必须给一个明确的下一步动作，只画个插图写「暂无数据」等于把用户扔在原地。",
    code: `.empty {\n  display: grid; place-items: center;\n  gap: 14px; padding: 64px 24px;\n  text-align: center;\n}\n.empty__title { font-size: 20px; font-weight: 700; }\n.empty__desc { color: #666; max-width: 34ch; }`,
  },

  // ================= 导航 =================
  {
    id: "breadcrumb",
    name: "面包屑",
    en: "Breadcrumb",
    cat: "nav",
    note: "层级超过两层才需要。分隔符用 / 或 ›，最后一项是当前页，不加链接。",
    code: `.crumb { display: flex; gap: 8px; font-size: 14px; }\n.crumb li + li::before {\n  content: '/';\n  margin-right: 8px;\n  color: #aaa;\n}\n.crumb [aria-current] { font-weight: 700; }`,
  },
  {
    id: "stepper",
    name: "步骤条",
    en: "Stepper",
    cat: "nav",
    note: "多步流程。已完成、进行中、未开始三态要有明确区分，不能只靠颜色。",
    code: `.step__dot {\n  width: 30px; height: 30px;\n  border-radius: 50%;\n  display: grid; place-items: center;\n  border: 2px solid #d4d4d4;\n  transition: all .3s var(--ease);\n}\n.step.done .step__dot { background: #111; border-color: #111; color: #fff; }\n.step.active .step__dot { border-color: #111; transform: scale(1.15); }\n.step__line { flex: 1; height: 2px; background: #d4d4d4; }\n.step.done + .step__line { background: #111; }`,
  },
  {
    id: "pagination",
    name: "分页",
    en: "Pagination",
    cat: "nav",
    note: "总页数超过 7 页时中间用省略号。当前页用实心黑底，一眼能定位。",
    code: `.page__btn {\n  min-width: 40px; height: 40px;\n  border-radius: 10px;\n  display: inline-grid; place-items: center;\n  transition: background .18s;\n}\n.page__btn[aria-current="page"] {\n  background: #111; color: #fff; font-weight: 700;\n}\n.page__btn:disabled { opacity: .35; }`,
  },
  {
    id: "nav-bar",
    name: "顶部导航",
    en: "Navbar",
    cat: "nav",
    note: "滚动时吸顶并收缩高度。当前页要有明确标记，不能只靠加粗。",
    code: `.nav {\n  position: sticky; top: 0; z-index: 10;\n  height: 76px;\n  display: flex; align-items: center;\n  background: rgba(255,255,255,.8);\n  backdrop-filter: blur(12px);\n  transition: height .3s var(--ease);\n}\n.nav.scrolled { height: 56px; }\n.nav a[aria-current="page"]::after {\n  content: ''; position: absolute; bottom: -6px;\n  left: 0; right: 0; height: 2px; background: #111;\n}`,
  },
  {
    id: "dock",
    name: "浮动操作栏",
    en: "Floating Dock",
    cat: "nav",
    note: "常驻的核心操作。移动端放底部拇指区，桌面端放右下角。图标要有文字标签或 tooltip。",
    code: `.dock {\n  position: fixed; bottom: 24px; left: 50%;\n  transform: translateX(-50%);\n  display: flex; gap: 6px; padding: 8px;\n  border-radius: 999px;\n  background: rgba(255,255,255,.9);\n  backdrop-filter: blur(12px);\n  box-shadow: 0 12px 30px rgba(0,0,0,.14);\n}\n.dock button {\n  width: 48px; height: 48px; border-radius: 50%;\n  transition: transform .22s var(--ease);\n}\n.dock button:hover { transform: translateY(-8px) scale(1.12); }`,
  },

  // ================= 浮层 =================
  {
    id: "tooltip",
    name: "文字提示",
    en: "Tooltip",
    cat: "overlay",
    note: "悬停或聚焦时出现。必须用 aria-describedby 关联，否则读屏软件读不到。延迟 300ms 出现，避免鼠标划过时乱闪。",
    code: `.tip {\n  opacity: 0;\n  transform: translateY(6px) scale(.94);\n  transition: opacity .16s, transform .16s var(--ease);\n  transition-delay: .3s;\n  pointer-events: none;\n}\n:hover > .tip, :focus-visible > .tip {\n  opacity: 1;\n  transform: none;\n  transition-delay: 0s;\n}`,
  },
  {
    id: "modal",
    name: "对话框",
    en: "Dialog",
    cat: "overlay",
    note: "打开时背景压暗并轻微缩小，这个「后退」动作能告诉用户层级关系。必须能用 Esc 关闭、焦点锁定在弹窗内。",
    code: `.modal {\n  opacity: 0; transform: scale(.94);\n  transition: opacity .22s, transform .26s var(--ease);\n}\n.modal.open { opacity: 1; transform: none; }\n.backdrop {\n  background: rgba(0,0,0,.4);\n  backdrop-filter: blur(4px);\n}\nbody.modal-open > *:not(.modal) {\n  transform: scale(.97);\n  filter: brightness(.9);\n}`,
  },
  {
    id: "sheet",
    name: "侧边抽屉",
    en: "Sheet",
    cat: "overlay",
    note: "移动端用它代替弹窗——从底部滑上来符合手机操作习惯。桌面端则从右侧滑入。",
    code: `.sheet {\n  position: fixed; bottom: 0; left: 0; right: 0;\n  transform: translateY(100%);\n  border-radius: 24px 24px 0 0;\n  transition: transform .38s var(--ease);\n}\n.sheet.open { transform: none; }\n.sheet__handle {\n  width: 40px; height: 4px;\n  border-radius: 2px; background: #ccc;\n  margin: 10px auto;\n}\n@media (min-width: 768px) {\n  .sheet { top: 0; left: auto; width: 420px;\n           transform: translateX(100%); }\n}`,
  },
  {
    id: "dropdown",
    name: "下拉菜单",
    en: "Dropdown",
    cat: "overlay",
    note: "菜单项之间要有分组间距。危险操作（删除）单独放底部并用红色，不要和普通项混在一起。",
    code: `.menu {\n  opacity: 0;\n  transform: translateY(-6px) scale(.97);\n  transform-origin: top right;\n  transition: opacity .16s, transform .18s var(--ease);\n  pointer-events: none;\n}\n.menu.open { opacity: 1; transform: none; pointer-events: auto; }\n.menu__item { padding: 10px 14px; border-radius: 8px; }\n.menu__item--danger { color: #dc2626; }`,
  },
  {
    id: "command",
    name: "命令面板",
    en: "Command Menu",
    cat: "overlay",
    note: "Cmd+K 全局搜索。键盘导航必须完整——上下选择、回车确认、Esc 关闭，缺一个就没法用。",
    code: `.cmd {\n  position: fixed; inset: 0;\n  display: grid; place-items: start center;\n  padding-top: 14vh;\n  background: rgba(0,0,0,.35);\n  backdrop-filter: blur(4px);\n}\n.cmd__box {\n  width: min(620px, 92vw);\n  border-radius: 18px;\n  background: #fff;\n  box-shadow: 0 30px 70px rgba(0,0,0,.25);\n  animation: cmdIn .24s var(--ease);\n}\n@keyframes cmdIn {\n  from { opacity: 0; transform: translateY(-14px) scale(.96); }\n}`,
  },

  // ================= 数据 =================
  {
    id: "chart-bar",
    name: "柱状图",
    en: "Bar Chart",
    cat: "data",
    note: "柱子从底部生长，不要从中间。逐根错开 60ms，否则观众来不及看清每根的高度。",
    code: `.bar {\n  transform-origin: bottom;\n  animation: barGrow .8s var(--ease) backwards;\n}\n@keyframes barGrow { from { transform: scaleY(0); } }\n.bar:nth-child(2) { animation-delay: .06s; }\n.bar:nth-child(3) { animation-delay: .12s; }`,
  },
  {
    id: "chart-line",
    name: "折线图",
    en: "Line Chart",
    cat: "data",
    note: "线画出来之后末端圆点再弹一下，数据点就自然出现了。不用 JS 也能做：pathLength 归一化。",
    code: `.line {\n  fill: none; stroke-width: 2.5;\n  stroke-linecap: round;\n  pathLength: 1;\n  stroke-dasharray: 1;\n  stroke-dashoffset: 1;\n  animation: lineDraw 1.4s var(--ease) forwards;\n}\n@keyframes lineDraw { to { stroke-dashoffset: 0; } }`,
  },
  {
    id: "chart-donut",
    name: "环形图",
    en: "Donut Chart",
    cat: "data",
    note: "占比展示。超过 5 个分类就换成条形图——环形图上太小的扇区根本看不清。",
    code: `.donut circle {\n  fill: none; stroke-width: 14;\n  stroke-dasharray: 251.3;\n  stroke-dashoffset: 251.3;\n  transition: stroke-dashoffset 1.1s var(--ease);\n}\n.donut circle.in { stroke-dashoffset: 62.8; }`,
  },
  {
    id: "counter",
    name: "数字滚动",
    en: "Animated Number",
    cat: "data",
    note: "用指数缓动（easeOutExpo），不要线性——线性到一半速度不变，感觉像跳表。必须配等宽字体。",
    code: `const ease = t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);\nlet v = 0;\nconst tick = () => {\n  v = Math.min(1, v + 0.016);\n  el.textContent = Math.round(target * ease(v)).toLocaleString();\n  if (v < 1) requestAnimationFrame(tick);\n};`,
  },
  {
    id: "heatmap",
    name: "热力图",
    en: "Heatmap",
    cat: "data",
    note: "按数值从大到小依次点亮，而不是按坐标顺序——先亮最热的格子，观众第一眼就看到峰值。",
    code: `cells.sort((a, b) => b.value - a.value)\n  .forEach((c, i) => {\n    c.style.animationDelay = i * 25 + 'ms';\n  });\n.cell { opacity: 0; animation: cellIn .4s var(--ease) forwards; }`,
  },
  {
    id: "timeline",
    name: "时间线",
    en: "Timeline",
    cat: "data",
    note: "事件序列。轴线要从上往下生长，圆点跟着轴线依次出现，不要一开始就全部显示。",
    code: `.tl__line {\n  transform-origin: top;\n  animation: tlGrow 1.2s var(--ease) forwards;\n}\n@keyframes tlGrow { from { transform: scaleY(0); } }\n.tl__dot {\n  animation: dotPop .4s var(--ease) backwards;\n}\n.tl__item:nth-child(2) .tl__dot { animation-delay: .3s; }`,
  },
];
