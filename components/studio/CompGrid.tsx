"use client";

import { useState } from "react";
import { COMPONENTS, COMP_CATS, type CompCat } from "@/content/components";

/* ============ 单个演示区 ============ */
function Stage({ id }: { id: string }) {
  const [on, setOn] = useState(false);
  const [val, setVal] = useState("");

  switch (id) {
    /* ---------- 输入与表单 ---------- */
    case "button":
      return (
        <div className="cp-btns">
          <button className="cp-btn cp-btn--primary">主按钮</button>
          <button className="cp-btn">次按钮</button>
          <button className="cp-btn cp-btn--ghost">幽灵</button>
        </div>
      );

    case "toggle":
      return (
        <button
          className="cp-switch"
          role="switch"
          aria-checked={on}
          onClick={() => setOn((v) => !v)}
        />
      );

    case "checkbox":
      return (
        <div className="cp-checks">
          {[true, false, false].map((init, i) => (
            <CheckBox key={i} init={init} />
          ))}
        </div>
      );

    case "input-field":
      return (
        <div className="cp-field">
          <input
            type="email"
            placeholder="name@example.com"
            className={val && !val.includes("@") ? "err" : ""}
            value={val}
            onChange={(e) => setVal(e.target.value)}
          />
          <p>{val && !val.includes("@") ? "请输入有效的邮箱地址" : ""}</p>
        </div>
      );

    case "search":
      return (
        <div className="cp-search">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input type="search" placeholder="搜索…" aria-label="搜索" />
        </div>
      );

    case "select":
      return <SelectDemo />;

    case "otp":
      return <OtpDemo />;

    case "slider":
      return <SliderDemo />;

    /* ---------- 展示 ---------- */
    case "badge":
      return (
        <div className="cp-badges">
          <span className="cp-badge">3</span>
          <span className="cp-badge">128</span>
          <span className="cp-badge cp-badge--dot" />
          <span className="cp-badge cp-badge--soft">新</span>
        </div>
      );

    case "avatar":
      return (
        <div className="cp-avatars">
          {["#6b7bff", "#16d9c4", "#ff7ac6", "#ffb86b"].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
          <i className="more">+8</i>
        </div>
      );

    case "card":
      return (
        <div className="cp-mini-card">
          <div className="cover" />
          <div className="txt">
            <b>卡片标题</b>
            <span>悬停试试</span>
          </div>
        </div>
      );

    case "stat":
      return (
        <div className="cp-stat">
          <div className="cp-stat__label">本周访问</div>
          <div className="cp-stat__num">12,480</div>
          <div className="cp-stat__delta up">▲ 16.0% 较上周</div>
        </div>
      );

    case "tabs":
      return <TabsDemo />;

    case "accordion":
      return <AccordionDemo />;

    case "skeleton":
      return (
        <div className="cp-skel">
          <span className="av" />
          <div style={{ flex: 1 }}>
            <div className="ln w1" />
            <div className="ln w2" />
          </div>
        </div>
      );

    case "table":
      return (
        <div className="cp-table">
          <div className="cp-table__row hd">
            <span>项目</span>
            <span>状态</span>
            <span>数量</span>
          </div>
          <div className="cp-table__row">
            <b>设计系统</b>
            <span className="ok">进行中</span>
            <span>12</span>
          </div>
          <div className="cp-table__row">
            <b>动效库</b>
            <span className="ok">已完成</span>
            <span>116</span>
          </div>
          <div className="cp-table__row">
            <b>配色板</b>
            <span className="no">待处理</span>
            <span>242</span>
          </div>
        </div>
      );

    /* ---------- 反馈与状态 ---------- */
    case "alert":
      return (
        <div className="cp-alerts">
          <div className="cp-alert cp-alert--info">
            <i>ⓘ</i> 这是一条信息
          </div>
          <div className="cp-alert cp-alert--ok">
            <i>✓</i> 保存成功
          </div>
          <div className="cp-alert cp-alert--warn">
            <i>⚠</i> 存储空间不足
          </div>
          <div className="cp-alert cp-alert--err">
            <i>✕</i> 网络连接失败
          </div>
        </div>
      );

    case "toast":
      return <ToastDemo />;

    case "progress":
      return <ProgressDemo />;

    case "spinner":
      return (
        <div className="cp-spinners">
          <span className="cp-spin" />
          <span className="cp-spin cp-spin--dots">
            <i />
            <i />
            <i />
          </span>
        </div>
      );

    case "empty":
      return (
        <div className="cp-empty">
          <div className="cp-empty__ico">∅</div>
          <div className="cp-empty__title">还没有内容</div>
          <div className="cp-empty__desc">点击右上角新建第一个项目</div>
        </div>
      );

    /* ---------- 导航 ---------- */
    case "breadcrumb":
      return (
        <div className="cp-crumb">
          <span>首页</span>
          <span className="sep">/</span>
          <span>组件库</span>
          <span className="sep">/</span>
          <span className="cur">导航</span>
        </div>
      );

    case "stepper":
      return <StepperDemo />;

    case "pagination":
      return <PaginationDemo />;

    case "nav-bar":
      return <NavDemo />;

    case "dock":
      return (
        <div className="cp-dock">
          <button aria-label="首页">⌂</button>
          <button aria-label="搜索">⌕</button>
          <button aria-label="添加">＋</button>
          <button aria-label="设置">⚙</button>
        </div>
      );

    /* ---------- 浮层 ---------- */
    case "tooltip":
      return (
        <div className="cp-tip-wrap">
          <button className="cp-tip-btn">悬停看我</button>
          <span className="cp-tip" role="tooltip">
            这是提示文字
          </span>
        </div>
      );

    case "modal":
      return (
        <div
          className={`cp-modal-stage ${on ? "open" : ""}`}
          onClick={() => setOn((v) => !v)}
        >
          <span className="pg">点击打开对话框</span>
          <div className="cp-modal">
            <div className="cp-modal__box">确认删除？</div>
          </div>
        </div>
      );

    case "sheet":
      return (
        <div
          className={`cp-sheet-stage ${on ? "open" : ""}`}
          onClick={() => setOn((v) => !v)}
        >
          <div className="pg">点击打开抽屉</div>
          <div className="cp-sheet">
            <div className="cp-sheet__handle" />
            <b>筛选条件</b>
          </div>
        </div>
      );

    case "dropdown":
      return <DropdownDemo />;

    case "command":
      return (
        <div className="cp-cmd">
          <div className="cp-cmd__in">⌕ 输入命令或搜索…</div>
          <div className="cp-cmd__item on">
            <span>新建项目</span>
            <kbd>⌘N</kbd>
          </div>
          <div className="cp-cmd__item">
            <span>打开设置</span>
            <kbd>⌘,</kbd>
          </div>
          <div className="cp-cmd__item">
            <span>切换主题</span>
            <kbd>⌘T</kbd>
          </div>
        </div>
      );

    /* ---------- 数据 ---------- */
    case "chart-bar":
      return (
        <div className="cp-bars">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      );

    case "chart-line":
      return (
        <svg width="170" height="96" viewBox="0 0 170 96" className="cp-line">
          <path d="M8 80 L40 54 L68 64 L98 28 L128 42 L160 14" />
          <circle cx="160" cy="14" r="5" />
        </svg>
      );

    case "chart-donut":
      return (
        <div className="cp-donut">
          <svg width="84" height="84" viewBox="0 0 84 84">
            <circle className="bg" cx="42" cy="42" r="36" />
            <circle className="fg" cx="42" cy="42" r="36" />
          </svg>
          <span className="cp-donut__txt">70%</span>
        </div>
      );

    case "counter":
      return <CounterDemo />;

    case "heatmap":
      return (
        <div className="cp-heat">
          {Array.from({ length: 40 }, (_, i) => (
            <i
              key={i}
              style={{
                background: `rgba(107,123,255,${0.1 + ((i * 7) % 10) * 0.085})`,
                animationDelay: `${((39 - i) % 10) * 0.05 + Math.floor(i / 10) * 0.03}s`,
              }}
            />
          ))}
        </div>
      );

    case "timeline":
      return (
        <div className="cp-tl">
          <span className="cp-tl__line" />
          <div className="cp-tl__item">
            <span className="cp-tl__dot" />
            <b>提交需求</b>
            <span>11 月 1 日</span>
          </div>
          <div className="cp-tl__item">
            <span className="cp-tl__dot" />
            <b>设计评审</b>
            <span>11 月 8 日</span>
          </div>
          <div className="cp-tl__item">
            <span className="cp-tl__dot" />
            <b>开发联调</b>
            <span>11 月 15 日</span>
          </div>
        </div>
      );

    default:
      return <div className="cp-empty__desc">?</div>;
  }
}

/* ============ 带状态的子演示 ============ */

function CheckBox({ init }: { init: boolean }) {
  const [c, setC] = useState(init);
  return (
    <button
      className="cp-check"
      role="checkbox"
      aria-checked={c}
      onClick={() => setC((v) => !v)}
    >
      <svg width="14" height="14" viewBox="0 0 14 14">
        <path d="M2.5 7.5 L5.5 10.5 L11.5 3.5" />
      </svg>
    </button>
  );
}

function SelectDemo() {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState("选择一个选项");
  return (
    <div className={`cp-select ${open ? "open" : ""}`}>
      <button className="cp-select__trigger" onClick={() => setOpen((v) => !v)}>
        <span>{pick}</span>
        <span>▾</span>
      </button>
      <div className="cp-select__menu">
        {["极简主义", "新粗野主义", "玻璃拟态"].map((t) => (
          <span
            key={t}
            onClick={() => {
              setPick(t);
              setOpen(false);
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function OtpDemo() {
  const [digits, setDigits] = useState(["", "", "", ""]);
  return (
    <div className="cp-otp">
      {digits.map((d, i) => (
        <input
          key={i}
          inputMode="numeric"
          maxLength={1}
          value={d}
          aria-label={`第 ${i + 1} 位`}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "").slice(-1);
            const next = [...digits];
            next[i] = v;
            setDigits(next);
            if (v && i < 3) {
              const el = e.target.nextElementSibling as HTMLInputElement | null;
              el?.focus();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !digits[i] && i > 0) {
              const el = (e.target as HTMLElement)
                .previousElementSibling as HTMLInputElement | null;
              el?.focus();
            }
          }}
        />
      ))}
    </div>
  );
}

function SliderDemo() {
  const [p, setP] = useState(45);
  return (
    <div className="cp-slider">
      <div
        className="cp-slider__track"
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setP(Math.round(((e.clientX - r.left) / r.width) * 100));
        }}
      >
        <div className="cp-slider__fill" style={{ transform: `scaleX(${p / 100})` }} />
        <div className="cp-slider__thumb" style={{ left: `${p}%` }} />
      </div>
      <div className="cp-slider__val">{p}%</div>
    </div>
  );
}

function TabsDemo() {
  const [i, setI] = useState(0);
  const labels = ["全部", "进行中", "已完成"];
  return (
    <div className="cp-tabs">
      <div className="cp-tabs__row">
        {labels.map((t, k) => (
          <span key={t} className={k === i ? "on" : ""} onClick={() => setI(k)}>
            {t}
          </span>
        ))}
      </div>
      <div
        className="cp-tabs__bar"
        style={{ transform: `translateX(${i * 100}%)` }}
      />
    </div>
  );
}

function AccordionDemo() {
  const [open, setOpen] = useState(0);
  const items = ["为什么用 grid 过渡", "怎样避免高度跳变"];
  return (
    <div className="cp-acc">
      {items.map((t, k) => (
        <div className={`cp-acc__item ${open === k ? "open" : ""}`} key={t}>
          <button className="cp-acc__hd" onClick={() => setOpen(open === k ? -1 : k)}>
            <span>{t}</span>
            <i />
          </button>
          <div className="cp-acc__body">
            <div className="cp-acc__inner">
              <p>grid-template-rows 从 0fr 过渡到 1fr，高度由内容决定，不会跳。</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ToastDemo() {
  const [show, setShow] = useState(false);
  return (
    <div className="cp-toast-stage">
      <span className="cp-toast-hint">点击下方按钮</span>
      <button className="cp-toast" onClick={() => setShow(true)}>
        {show ? "已保存到本地" : "点我试试"}
      </button>
    </div>
  );
}

function ProgressDemo() {
  const [ind, setInd] = useState(false);
  return (
    <div className="cp-prog" onClick={() => setInd((v) => !v)}>
      <div className="cp-prog__bar">
        <div className={`cp-prog__fill ${ind ? "indeterminate" : ""}`} />
      </div>
      <div className="cp-prog__txt">{ind ? "不确定进度 · 点击切换" : "68% · 点击切换"}</div>
    </div>
  );
}

function StepperDemo() {
  const [cur, setCur] = useState(1);
  return (
    <div className="cp-steps" onClick={() => setCur((c) => (c + 1) % 4)}>
      {[1, 2, 3, 4].map((n, k) => (
        <span key={n} style={{ display: "contents" }}>
          <div
            className={`cp-step ${k < cur ? "done" : ""} ${k === cur ? "active" : ""}`}
          >
            {k < cur ? "✓" : n}
          </div>
          {k < 3 && <div className={`cp-steps__line ${k < cur ? "done" : ""}`} />}
        </span>
      ))}
    </div>
  );
}

function PaginationDemo() {
  const [p, setP] = useState(2);
  return (
    <div className="cp-page">
      <button disabled={p === 1} onClick={() => setP((v) => v - 1)} aria-label="上一页">
        ‹
      </button>
      {[1, 2, 3].map((n) => (
        <button
          key={n}
          aria-current={p === n ? "page" : undefined}
          onClick={() => setP(n)}
        >
          {n}
        </button>
      ))}
      <span className="gap">…</span>
      <button onClick={() => setP(12)}>12</button>
      <button onClick={() => setP((v) => Math.min(12, v + 1))} aria-label="下一页">
        ›
      </button>
    </div>
  );
}

function NavDemo() {
  const [small, setSmall] = useState(false);
  return (
    <div className="cp-nav">
      <div
        className={`cp-nav__bar ${small ? "small" : ""}`}
        onClick={() => setSmall((v) => !v)}
      >
        <span className="cp-nav__logo">NOVA</span>
        <div className="cp-nav__links">
          <span className="on">首页</span>
          <span>产品</span>
          <span>关于</span>
        </div>
      </div>
      <div className="cp-nav__hint">点击导航栏看收缩</div>
    </div>
  );
}

function DropdownDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`cp-dd ${open ? "open" : ""}`}>
      <button className="cp-dd__btn" onClick={() => setOpen((v) => !v)}>
        操作 ▾
      </button>
      <div className="cp-dd__menu">
        <span>编辑</span>
        <span>复制</span>
        <span>分享</span>
        <span className="divider" />
        <span className="danger">删除</span>
      </div>
    </div>
  );
}

function CounterDemo() {
  const [v, setV] = useState(12480);
  const [run, setRun] = useState(0);

  const go = () => {
    const target = 1000 + Math.floor(Math.random() * 9000);
    const from = v;
    const t0 = performance.now();
    const dur = 900;
    const ease = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      setV(Math.round(from + (target - from) * ease(p)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setRun((r) => r + 1);
  };

  return (
    <div className="cp-counter" onClick={go} key={run} title="点击重新滚动">
      {v.toLocaleString()}
      <small>点击重新滚动</small>
    </div>
  );
}

/* ============ 主体 ============ */
export function CompGrid() {
  const [cat, setCat] = useState<CompCat | "all">("all");
  const [toast, setToast] = useState("");

  const list =
    cat === "all"
      ? COMP_CATS.flatMap((c) => COMPONENTS.filter((x) => x.cat === c.id))
      : COMPONENTS.filter((x) => x.cat === cat);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setToast("已复制代码");
    window.clearTimeout((window as any).__cpT);
    (window as any).__cpT = window.setTimeout(() => setToast(""), 1300);
  };

  return (
    <>
      <div className="tool-row" style={{ marginTop: 30 }}>
        <button
          className={`pill pill-sm ${cat === "all" ? "is-on" : ""}`}
          onClick={() => setCat("all")}
        >
          全部
          <span style={{ fontSize: "0.72em", opacity: 0.5 }}>
            {COMPONENTS.length}
          </span>
        </button>
        {COMP_CATS.map((c) => (
          <button
            key={c.id}
            className={`pill pill-sm ${cat === c.id ? "is-on" : ""}`}
            onClick={() => setCat(c.id)}
          >
            {c.name}
            <span style={{ fontSize: "0.72em", opacity: 0.5 }}>
              {COMPONENTS.filter((x) => x.cat === c.id).length}
            </span>
          </button>
        ))}
      </div>

      <div className="cp-grid">
        {list.map((c) => (
          <div className="cp-card" key={c.id}>
            <h4>{c.name}</h4>
            <div className="cp-en">{c.en}</div>
            <div className="cp-stage">
              <Stage id={c.id} />
            </div>
            <p className="cp-note">{c.note}</p>
            <div className="cp-code">
              <button className="cp-copy" onClick={() => copy(c.code)}>
                复制
              </button>
              <code>{c.code}</code>
            </div>
          </div>
        ))}
      </div>

      <div className={`toast ${toast ? "is-on" : ""}`}>{toast}</div>
    </>
  );
}
