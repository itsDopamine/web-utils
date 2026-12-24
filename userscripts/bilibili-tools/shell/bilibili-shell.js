/* B站脚本 UI 组合层
 * 只负责浮球、面板、布局与导航，不包含任何业务逻辑。
 * 功能模块通过 globalThis.__BILI_APP__.registerFeature({ id, title, icon, mount, onActivate, onDeactivate }) 接入。
 * 布局由构建产物注入的 __BILI_SHELL_CONFIG__ 决定：sidebar（左侧导航）/ tabs（顶部标签）/ single（单模块）。
 */
(function (global) {
  "use strict";

  const cfg = global.__BILI_SHELL_CONFIG__ || {};
  const featureStyles = global.__BILI_STYLES__ || {};
  const avatar = global.__BILI_AVATAR__ || "";

  const UI_CSS = `
.bili-app-fab{position:fixed;width:48px;height:48px;border-radius:999px;border:none;outline:none;cursor:grab;
  background:linear-gradient(135deg,#00a1d6,#7c4dff);color:#fff;font-size:12px;font-weight:700;
  line-height:1.15;text-align:center;
  box-shadow:0 8px 24px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;
  user-select:none;z-index:2147483646;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}
.bili-app-fab:active{cursor:grabbing}
.bili-app-fab-avatar{background-size:cover;background-position:center;background-repeat:no-repeat}
.bili-app-panel{position:fixed;z-index:2147483645;display:none;flex-direction:column;overflow:hidden;
  background:var(--bili-bg);color:var(--bili-text);border:1px solid var(--bili-border);border-radius:14px;
  box-shadow:0 16px 44px rgba(0,0,0,.22);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}
.bili-app-panel.open{display:flex}
.bili-app-main{flex:1 1 auto;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.bili-app-pane{flex:1 1 auto;min-width:0;min-height:0;display:none;flex-direction:column;overflow:hidden}
.bili-app-pane.active{display:flex}
.bili-app-pane>*{flex:1 1 auto;min-width:0;min-height:0}
/* 左侧导航布局 */
.bili-app-panel[data-layout="sidebar"]{flex-direction:row}
.bili-app-rail{flex:0 0 104px;display:flex;flex-direction:column;gap:8px;padding:12px 8px;
  background:var(--bili-card);border-right:1px solid var(--bili-border);box-sizing:border-box}
.bili-app-rail-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:11px 4px}
.bili-app-rail-btn .bili-app-icon{font-size:18px;line-height:1}
.bili-app-rail-foot{margin-top:auto;display:flex}
.bili-app-rail-close{width:100%;padding:7px 0}
/* 顶部标签布局 */
.bili-app-tabs{flex:0 0 auto;display:flex;gap:6px;padding:10px 12px;
  border-bottom:1px solid var(--bili-border);background:var(--bili-card)}
.bili-app-tabs button{flex:1;min-width:0;padding:7px 0}
.bili-app-tabs button.bili-app-tabs-close{flex:0 0 auto;padding:7px 12px}
/* 多模块布局由外壳统一提供关闭入口，隐藏模块自带的重复关闭按钮 */
.bili-app-panel[data-layout="sidebar"] #blbd-close,
.bili-app-panel[data-layout="sidebar"] #bili-ai-close-btn,
.bili-app-panel[data-layout="tabs"] #blbd-close,
.bili-app-panel[data-layout="tabs"] #bili-ai-close-btn{display:none}
/* 面板调宽手柄 */
.bili-app-resize-handle{position:absolute;left:-22px;top:0;width:22px;height:100%;cursor:ew-resize;z-index:3;
  background:linear-gradient(to right,rgba(0,161,214,.05),rgba(0,161,214,.22))}
.bili-app-resize-handle::after{content:"";position:absolute;right:5px;top:16px;bottom:16px;width:3px;
  border-radius:99px;background:rgba(0,161,214,.85)}
`;

  const STORAGE = Object.assign({ fabPos: "bili_app_fab_pos", panelWidth: "bili_app_panel_width" }, cfg.storage || {});
  const DEFAULT_FAB_POS = Object.assign({ right: 24, top: 180 }, cfg.fabPos || {});
  const DEFAULT_WIDTH = cfg.defaultWidth || 420;
  const MIN_WIDTH = cfg.minWidth || 320;
  const MAX_WIDTH = cfg.maxWidth || 900;

  const features = [];
  let shell = null;
  let activeId = null;

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function gmGet(key, fallback) {
    try {
      const v = GM_getValue(key, fallback);
      return v === undefined ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }

  function gmSet(key, value) {
    try {
      GM_setValue(key, value);
    } catch (_) {}
  }

  function injectStyle(id, css) {
    if (!css || document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = css;
    document.head.appendChild(style);
  }

  function getFabPos() {
    try {
      const saved = gmGet(STORAGE.fabPos, null);
      if (saved && typeof saved === "object") {
        return {
          right: typeof saved.right === "number" ? saved.right : DEFAULT_FAB_POS.right,
          top: typeof saved.top === "number" ? saved.top : DEFAULT_FAB_POS.top,
        };
      }
    } catch (_) {}
    return { ...DEFAULT_FAB_POS };
  }

  function saveFabPos(pos) {
    gmSet(STORAGE.fabPos, pos);
  }

  function resetFabPos() {
    saveFabPos({ ...DEFAULT_FAB_POS });
    if (shell) {
      shell.fab.style.right = `${DEFAULT_FAB_POS.right}px`;
      shell.fab.style.top = `${DEFAULT_FAB_POS.top}px`;
      updatePlacement();
    }
  }

  function getPanelWidth() {
    const saved = Number(gmGet(STORAGE.panelWidth, DEFAULT_WIDTH));
    return clamp(saved || DEFAULT_WIDTH, MIN_WIDTH, MAX_WIDTH);
  }

  function resetPanelWidth() {
    gmSet(STORAGE.panelWidth, DEFAULT_WIDTH);
    updatePlacement();
  }

  function updatePlacement() {
    if (!shell) return;
    const fabRect = shell.fab.getBoundingClientRect();
    const width = getPanelWidth();
    const gap = 6;
    const margin = 8;

    const left = clamp(fabRect.right - width, margin, window.innerWidth - width - margin);
    const style = shell.panel.style;
    style.width = `${width}px`;
    style.left = `${left}px`;
    style.top = "";
    style.bottom = "";

    // 高度交给公共样式（height:auto + min/max），这里只注入可用高度上限与锚点位置
    const isUpperHalf = fabRect.top + fabRect.height / 2 < window.innerHeight / 2;
    const available = isUpperHalf
      ? window.innerHeight - (fabRect.bottom + gap) - margin
      : fabRect.top - gap - margin;
    shell.panel.style.setProperty("--bili-panel-available", `${Math.max(160, available)}px`);
    if (isUpperHalf) {
      style.top = `${fabRect.bottom + gap}px`;
    } else {
      style.bottom = `${window.innerHeight - fabRect.top + gap}px`;
    }
  }

  function bindFabDrag() {
    const fab = shell.fab;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startRight = 0;
    let startTop = 0;

    fab.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = fab.getBoundingClientRect();
      startRight = window.innerWidth - rect.right;
      startTop = rect.top;
      document.body.style.userSelect = "none";
      e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      const rect = fab.getBoundingClientRect();
      const right = clamp(startRight - dx, 8, window.innerWidth - (rect.width || 48) - 8);
      const top = clamp(startTop + dy, 8, window.innerHeight - (rect.height || 48) - 8);
      fab.style.right = `${right}px`;
      fab.style.top = `${top}px`;
      saveFabPos({ right, top });
      if (shell.panel.classList.contains("open")) updatePlacement();
    });

    document.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      document.body.style.userSelect = "";
      setTimeout(() => {
        moved = false;
      }, 0);
    });

    fab.addEventListener("click", (e) => {
      if (moved) return;
      if (shell.panel.classList.contains("open")) close();
      else activate(activeId || defaultFeatureId());
      e.preventDefault();
    });
  }

  function bindResizeHandle() {
    const handle = shell.resizeHandle;
    let resizing = false;
    let startX = 0;
    let startWidth = 0;
    let liveWidth = 0;

    handle.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      resizing = true;
      startX = e.clientX;
      startWidth = shell.panel.getBoundingClientRect().width;
      liveWidth = startWidth;
      document.body.style.userSelect = "none";
      document.body.style.cursor = "ew-resize";
      e.preventDefault();
      e.stopPropagation();
    });

    document.addEventListener("mousemove", (e) => {
      if (!resizing) return;
      liveWidth = clamp(startWidth - (e.clientX - startX), MIN_WIDTH, MAX_WIDTH);
      shell.panel.style.width = `${liveWidth}px`;
    });

    document.addEventListener("mouseup", () => {
      if (!resizing) return;
      resizing = false;
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      if (liveWidth) gmSet(STORAGE.panelWidth, liveWidth);
      liveWidth = 0;
      updatePlacement();
    });
  }

  function renderNav() {
    const layout = shell.layout;
    const nav = shell.nav;
    nav.innerHTML = "";
    if (layout === "single") return;

    const order = cfg.order || [];
    const sorted = [...features].sort((a, b) => {
      const ia = order.indexOf(a.id);
      const ib = order.indexOf(b.id);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });

    for (const f of sorted) {
      const btn = document.createElement("button");
      btn.className = layout === "sidebar" ? "bili-app-rail-btn" : "";
      btn.dataset.feature = f.id;
      btn.innerHTML = layout === "sidebar" ? `<span class="bili-app-icon">${f.icon || "•"}</span><span>${f.title || f.id}</span>` : f.title || f.id;
      btn.addEventListener("click", () => activate(f.id));
      nav.appendChild(btn);
    }

    if (layout === "sidebar") {
      const foot = document.createElement("div");
      foot.className = "bili-app-rail-foot";
      foot.innerHTML = '<button class="bili-app-rail-close" type="button">关闭</button>';
      foot.querySelector("button").addEventListener("click", close);
      nav.appendChild(foot);
    } else if (layout === "tabs") {
      const closeBtn = document.createElement("button");
      closeBtn.className = "bili-app-tabs-close";
      closeBtn.textContent = "✕";
      closeBtn.title = "关闭";
      closeBtn.addEventListener("click", close);
      nav.appendChild(closeBtn);
    }
  }

  function ensureShell() {
    if (shell) return shell;
    injectStyle("bili-app-shell-style", UI_CSS);
    Object.keys(featureStyles).forEach((id) => {
      injectStyle(`bili-app-feature-style-${id}`, featureStyles[id]);
    });
    // 公共样式最后注入，统一按钮、表单、滚动条与深色模式
    injectStyle("bili-app-common-style", global.__BILI_COMMON_CSS__);

    const layout = cfg.layout || (features.length > 1 ? "sidebar" : "single");
    const fab = document.createElement("button");
    fab.id = "bili-app-fab";
    fab.className = "bili-app-fab";
    fab.title = cfg.launcherTitle || "B站字幕工具";
    if (avatar) {
      fab.classList.add("bili-app-fab-avatar");
      fab.style.background = `center/cover no-repeat url("${avatar}")`;
      fab.setAttribute("aria-label", cfg.launcherText || fab.title);
    } else {
      fab.textContent = cfg.launcherText || "B站工具";
    }
    const pos = getFabPos();
    fab.style.right = `${pos.right}px`;
    fab.style.top = `${pos.top}px`;

    const panel = document.createElement("div");
    panel.id = "bili-app-panel";
    panel.className = "bili-app-panel";
    panel.dataset.layout = layout;

    const nav = document.createElement("div");
    nav.className = layout === "sidebar" ? "bili-app-rail" : "bili-app-tabs";
    const main = document.createElement("div");
    main.className = "bili-app-main";
    const resizeHandle = document.createElement("div");
    resizeHandle.className = "bili-app-resize-handle";

    panel.appendChild(resizeHandle);
    panel.appendChild(nav);
    panel.appendChild(main);

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    shell = { layout, fab, panel, nav, main, resizeHandle };
    bindFabDrag();
    bindResizeHandle();
    renderNav();

    window.addEventListener("resize", () => {
      if (panel.classList.contains("open")) updatePlacement();
    });
    return shell;
  }

  function getFeature(id) {
    return features.find((f) => f.id === id) || null;
  }

  function defaultFeatureId() {
    return (cfg.order || []).find((id) => getFeature(id)) || (features[0] && features[0].id);
  }

  function activate(id) {
    const feature = getFeature(id);
    if (!feature) return;
    const s = ensureShell();
    const previous = getFeature(activeId);
    if (previous && previous !== feature && typeof previous.onDeactivate === "function") {
      previous.onDeactivate();
    }
    activeId = id;
    s.panel.classList.add("open");
    s.nav.querySelectorAll("[data-feature]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.feature === id);
    });
    s.main.querySelectorAll(".bili-app-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.dataset.feature === id);
    });
    if (typeof feature.onActivate === "function") feature.onActivate();
    updatePlacement();
  }

  function close() {
    if (!shell) return;
    shell.panel.classList.remove("open");
    const current = getFeature(activeId);
    if (current && typeof current.onDeactivate === "function") current.onDeactivate();
  }

  function registerFeature(descriptor) {
    if (!descriptor || !descriptor.id || getFeature(descriptor.id)) return;
    const s = ensureShell();
    const feature = descriptor;
    features.push(feature);

    const pane = document.createElement("div");
    pane.className = "bili-app-pane";
    pane.dataset.feature = feature.id;
    s.main.appendChild(pane);
    if (typeof feature.mount === "function") feature.mount(pane);

    renderNav();
    // 页面加载时只注册模块，不自动展开面板；首次打开时按 shell.order 选默认标签
  }

  function registerMenus() {
    if (typeof GM_registerMenuCommand !== "function") return;
    GM_registerMenuCommand("打开 B站字幕工具面板", () => activate(activeId || defaultFeatureId()));
    GM_registerMenuCommand("重置浮球位置", () => {
      resetFabPos();
      toast("浮球位置已重置");
    });
    GM_registerMenuCommand("重置面板宽度", () => {
      resetPanelWidth();
      toast("面板宽度已重置");
    });
  }

  // 公共 toast：各模块统一调用 app.toast，避免重复实现
  function toast(message, duration = 2200) {
    const el = document.createElement("div");
    el.textContent = message;
    el.style.cssText =
      "position:fixed;z-index:2147483647;left:50%;top:24px;transform:translateX(-50%);" +
      "padding:9px 14px;border-radius:999px;background:rgba(0,0,0,.78);color:#fff;" +
      "font-size:13px;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.2);";
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity .25s";
      setTimeout(() => el.remove(), 300);
    }, duration);
  }

  // 公共未登录提示：批量下载时多个分P连续失败，节流避免重复弹窗
  let lastLoginToastAt = 0;
  function notifyNotLoggedIn() {
    const now = Date.now();
    if (now - lastLoginToastAt < 3000) return;
    lastLoginToastAt = now;
    toast("未登录 B站，无法读取字幕，请先登录 B站 后重试", 3000);
  }

  global.__BILI_APP__ = {
    registerFeature,
    activate,
    close,
    refreshLayout: updatePlacement,
    resetFabPos,
    resetPanelWidth,
    toast,
    notifyNotLoggedIn,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registerMenus);
  } else {
    registerMenus();
  }
})(globalThis);
