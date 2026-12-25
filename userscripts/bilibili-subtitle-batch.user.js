// ==UserScript==
// @name         B站合集/多P字幕批量下载
// @namespace    https://github.com/itsDopamine
// @homepage     https://github.com/itsDopamine/web-utils
// @supportURL   https://github.com/itsDopamine/web-utils/issues
// @version      1.2.0
// @description  批量下载 B站合集/多P视频各分P字幕（AI 字幕优先），支持 SRT / TXT / JSON 导出、合并输出与限流控制。
// @author       itsDopamine
// @icon         data:image/png;base64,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
// @match        https://www.bilibili.com/video/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      api.bilibili.com
// @connect      aisubtitle.hdslb.com
// @connect      *.hdslb.com
// @license      GPL-3.0
// @run-at       document-idle
// ==/UserScript==

globalThis.__BILI_SHELL_CONFIG__ = {"layout":"single","order":["batch"],"launcherText":"📥","launcherTitle":"字幕批量下载","defaultWidth":440,"minWidth":380,"maxWidth":760,"storage":{"fabPos":"bili_app_batch_fab_pos","panelWidth":"bili_app_batch_panel_width"}};
globalThis.__BILI_STYLES__ = {"batch":"#blbd-panel {\r\n  width: 100%;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  background: var(--bili-bg);\r\n  font-family: inherit;\r\n  color: var(--bili-text);\r\n}\r\n/* 标题栏 .bili-app-head 及其按钮、副标题由 styles/common.css 统一维护 */\r\n#blbd-body {\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  padding: 12px 14px;\r\n  overflow-y: auto;\r\n  font-size: 13px;\r\n  line-height: 1.6;\r\n}\r\n#blbd-list-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin-bottom: 6px;\r\n}\r\n.blbd-check-all {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 12px;\r\n  color: var(--bili-muted);\r\n  cursor: pointer;\r\n  user-select: none;\r\n}\r\n.blbd-check-all input {\r\n  width: 15px;\r\n  height: 15px;\r\n  margin: 0;\r\n  cursor: pointer;\r\n}\r\n#blbd-opts {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 8px;\r\n  margin-bottom: 10px;\r\n}\r\n#blbd-opts label {\r\n  display: block;\r\n  font-size: 11px;\r\n  color: var(--bili-muted);\r\n  margin-bottom: 2px;\r\n}\r\n#blbd-opts input,\r\n#blbd-opts select {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 5px 6px;\r\n  border: 1px solid var(--bili-border);\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  font-family: inherit;\r\n  background: var(--bili-bg);\r\n}\r\n#blbd-opts input:focus,\r\n#blbd-opts select:focus {\r\n  outline: none;\r\n  border-color: var(--bili-primary);\r\n}\r\n#blbd-list {\r\n  background: var(--bili-card);\r\n  border-radius: 6px;\r\n  padding: 8px;\r\n  margin-bottom: 10px;\r\n  max-height: 180px;\r\n  overflow-y: auto;\r\n  border: 1px solid var(--bili-border);\r\n}\r\n#blbd-list .blbd-item {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 3px 0;\r\n  font-size: 12px;\r\n}\r\n#blbd-list .blbd-item input {\r\n  margin: 0;\r\n}\r\n#blbd-list .blbd-item .t {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  flex: 1;\r\n}\r\n#blbd-list .blbd-empty {\r\n  color: var(--bili-muted);\r\n  font-size: 12px;\r\n  text-align: center;\r\n  padding: 10px 0;\r\n}\r\n#blbd-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n  flex: 0 0 auto;\r\n  margin-left: auto;\r\n}\r\n#blbd-actions button {\r\n  padding: 5px 8px;\r\n  white-space: nowrap;\r\n}\r\n#blbd-stop:not(:disabled) {\r\n  background: var(--bili-err);\r\n  color: #fff;\r\n}\r\n#blbd-stop:not(:disabled):hover {\r\n  background: #e04375;\r\n}\r\n#blbd-log:empty {\r\n  display: none;\r\n}\r\n#blbd-log {\r\n  background: var(--bili-card);\r\n  border-radius: 6px;\r\n  padding: 8px;\r\n  max-height: 160px;\r\n  overflow-y: auto;\r\n  font-size: 12px;\r\n  color: var(--bili-muted);\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n#blbd-log .ok {\r\n  color: var(--bili-ok);\r\n}\r\n#blbd-log .err {\r\n  color: var(--bili-err);\r\n}\r\n#blbd-log .warn {\r\n  color: var(--bili-warn);\r\n}\r\n"};
globalThis.__BILI_COMMON_CSS__ = "/* 公共样式（唯一维护处）：配色变量、按钮、表单、滚动条、深色模式 */\n.bili-app-panel {\n  --bili-bg: #fff;\n  --bili-card: #f6f7f8;\n  --bili-surface: #f1f2f3;\n  --bili-surface-hover: #e3e5e7;\n  --bili-text: #18191c;\n  --bili-muted: #61666d;\n  --bili-border: #e3e5e7;\n  --bili-primary: #00a1d6;\n  --bili-primary-hover: #0092c2;\n  --bili-disabled: #c9d3dc;\n  --bili-scrollbar: rgba(0, 0, 0, 0.2);\n  --bili-scrollbar-hover: rgba(0, 0, 0, 0.38);\n  --bili-ok: #2ac864;\n  --bili-warn: #f6a609;\n  --bili-err: #f25d8e;\n  --bili-panel-min-height: 440px;\n  --bili-panel-max-height: 540px;\n}\n\nhtml[data-theme=\"dark\"] .bili-app-panel,\nbody.dark .bili-app-panel {\n  --bili-bg: #202124;\n  --bili-card: #292a2d;\n  --bili-surface: #3a3b3f;\n  --bili-surface-hover: #4a4b50;\n  --bili-text: #e3e5e7;\n  --bili-muted: #a2a7ad;\n  --bili-border: rgba(255, 255, 255, 0.12);\n  --bili-scrollbar: rgba(255, 255, 255, 0.24);\n  --bili-scrollbar-hover: rgba(255, 255, 255, 0.42);\n}\n\n/* 面板高度只由可用空间与统一 min/max 决定，与当前 Tab 内容无关，切换 Tab 时高度恒定 */\n.bili-app-panel {\n  height: min(var(--bili-panel-max-height), var(--bili-panel-available, 100vh));\n  min-height: min(var(--bili-panel-min-height), var(--bili-panel-available, 100vh));\n  max-height: var(--bili-panel-max-height);\n}\n\n/* 各模块标题栏统一高度与副标题单行省略 */\n.bili-app-head {\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 58px;\n  box-sizing: border-box;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--bili-border);\n}\n.bili-app-head-title {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.bili-app-head-title b {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 20px;\n}\n.bili-app-head-sub {\n  height: 16px;\n  line-height: 16px;\n  font-size: 11px;\n  color: var(--bili-muted);\n  margin-top: 2px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.bili-app-head-sub.loading {\n  color: var(--bili-ok);\n}\n.bili-app-head-sub.ok {\n  color: var(--bili-primary);\n}\n.bili-app-head-sub.err {\n  color: var(--bili-err);\n}\n.bili-app-head-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 0 0 auto;\n}\n.bili-app-head-actions button {\n  padding: 5px 8px;\n  white-space: nowrap;\n}\n\n.bili-app-panel button {\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--bili-text);\n  background: var(--bili-surface);\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.15s, color 0.15s;\n}\n\n.bili-app-panel button:hover {\n  background: var(--bili-surface-hover);\n}\n\n.bili-app-panel button.primary,\n.bili-app-panel button.active,\n.bili-app-panel #blbd-run {\n  background: var(--bili-primary);\n  color: #fff;\n}\n\n.bili-app-panel button.primary:hover,\n.bili-app-panel button.active:hover,\n.bili-app-panel #blbd-run:hover {\n  background: var(--bili-primary-hover);\n}\n\n.bili-app-panel button:disabled {\n  background: var(--bili-disabled);\n  color: #fff;\n  cursor: not-allowed;\n}\n\n.bili-app-panel input,\n.bili-app-panel select,\n.bili-app-panel textarea {\n  border-color: var(--bili-border);\n  color: var(--bili-text);\n}\n\n.bili-app-panel input:focus,\n.bili-app-panel select:focus,\n.bili-app-panel textarea:focus {\n  border-color: var(--bili-primary);\n}\n\n.bili-app-panel,\n.bili-app-panel * {\n  scrollbar-width: thin;\n  scrollbar-color: var(--bili-scrollbar) transparent;\n}\n\n.bili-app-panel ::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n\n.bili-app-panel ::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n.bili-app-panel ::-webkit-scrollbar-thumb {\n  background: var(--bili-scrollbar);\n  border: 2px solid transparent;\n  border-radius: 99px;\n  background-clip: content-box;\n}\n\n.bili-app-panel ::-webkit-scrollbar-thumb:hover {\n  background: var(--bili-scrollbar-hover);\n  background-clip: content-box;\n}";
globalThis.__BILI_AVATAR__ = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 768 768' width='1536' height='1536'%3E %3Cdefs%3E %3ClinearGradient id='screen' gradientUnits='userSpaceOnUse' x1='171.5' y1='244.5' x2='436.2' y2='476.3'%3E %3Cstop offset='0' stop-color='%234fa9ef'/%3E %3Cstop offset='.25' stop-color='%234e99e9'/%3E %3Cstop offset='.5' stop-color='%23567ceb'/%3E %3Cstop offset='.75' stop-color='%238462f2'/%3E %3Cstop offset='1' stop-color='%23bc68f9'/%3E %3C/linearGradient%3E %3ClinearGradient id='card' gradientUnits='userSpaceOnUse' x1='404' y1='296' x2='625' y2='571'%3E %3Cstop offset='0' stop-color='%23a3cffe'/%3E %3Cstop offset='.55' stop-color='%23c9d9ff'/%3E %3Cstop offset='1' stop-color='%23eee4fd'/%3E %3C/linearGradient%3E %3CradialGradient id='play' cx='50%25' cy='50%25' r='70%25'%3E %3Cstop offset='0' stop-color='%237ffcff'/%3E %3Cstop offset='.55' stop-color='%2353fff7'/%3E %3Cstop offset='1' stop-color='%233ffef3'/%3E %3C/radialGradient%3E %3CclipPath id='win'%3E %3Crect x='156.5' y='216' width='440.5' height='335.5' rx='21'/%3E %3C/clipPath%3E %3Cfilter id='cardShadow' x='-15%25' y='-10%25' width='135%25' height='125%25'%3E %3CfeDropShadow dx='2' dy='6' stdDeviation='7' flood-color='%230b2050' flood-opacity='.26'/%3E %3C/filter%3E %3Cfilter id='bubbleShadow' x='-15%25' y='-15%25' width='135%25' height='140%25'%3E %3CfeDropShadow dx='2' dy='8' stdDeviation='9' flood-color='%23102c60' flood-opacity='.22'/%3E %3C/filter%3E %3Cfilter id='playShadow' x='-20%25' y='-20%25' width='150%25' height='150%25'%3E %3CfeDropShadow dx='3' dy='4' stdDeviation='2' flood-color='%236b63f0' flood-opacity='.55'/%3E %3C/filter%3E %3C/defs%3E %3Ccircle cx='384' cy='384' r='316' fill='%2318396e'/%3E %3Cg clip-path='url(%23win)'%3E %3Crect x='156.5' y='216' width='440.5' height='42' fill='%23f0f2fe'/%3E %3Crect x='156.5' y='258' width='440.5' height='231' fill='url(%23screen)'/%3E %3Crect x='156.5' y='489' width='440.5' height='4' fill='%23a994fb'/%3E %3Crect x='156.5' y='489' width='135.5' height='4' fill='%233cfff4'/%3E %3Crect x='156.5' y='493' width='440.5' height='58.5' fill='%23f2f5fe'/%3E %3C/g%3E %3Ccircle cx='183.5' cy='238.5' r='6.5' fill='%23e058de'/%3E %3Ccircle cx='208.5' cy='238.5' r='6.5' fill='%232df7e7'/%3E %3Ccircle cx='233' cy='238.5' r='6.5' fill='%23c3dafa'/%3E %3Crect x='529' y='236' width='44' height='6' rx='3' fill='%23d7e3f9'/%3E %3Cpath d='M263 340.5a6 6 0 0 1 9-5.2l61 40.5a6 6 0 0 1 0 10.4l-61 40.5a6 6 0 0 1-9-5.2Z' fill='url(%23play)' filter='url(%23playShadow)'/%3E %3Ccircle cx='200.5' cy='522' r='14' fill='%23365aae'/%3E %3Cpath d='M197.5 516.2a1.2 1.2 0 0 1 1.8-1l8 5.8a1.2 1.2 0 0 1 0 2l-8 5.8a1.2 1.2 0 0 1-1.8-1Z' fill='%23f2f5fe'/%3E %3Cpath d='M239 516.2a1.2 1.2 0 0 1 1.8-1l8 5.8a1.2 1.2 0 0 1 0 2l-8 5.8a1.2 1.2 0 0 1-1.8-1Z' fill='%233258ad'/%3E %3Crect x='253.5' y='514.5' width='3' height='16.5' rx='1.5' fill='%233258ad'/%3E %3Cg filter='url(%23cardShadow)'%3E %3Crect x='404.5' y='296.5' width='220' height='274' rx='15' fill='url(%23card)'/%3E %3C/g%3E %3Cpath d='M404.5 336.5h220' stroke='%238fb8f5' stroke-opacity='.35' stroke-width='1.5'/%3E %3Ccircle cx='427.75' cy='318' r='4.5' fill='%23fbed1b'/%3E %3Ccircle cx='446.75' cy='318' r='4.75' fill='%23ffaffd'/%3E %3Ccircle cx='465.5' cy='318' r='5' fill='%2317efe0'/%3E %3Crect x='424' y='359' width='51' height='7' rx='3.5' fill='%23194e9a'/%3E %3Crect x='424' y='383' width='66' height='5' rx='2.5' fill='%23fff'/%3E %3Crect x='424' y='394' width='66' height='7' rx='3.5' fill='%23194e9a'/%3E %3Crect x='423' y='421.5' width='57' height='19' rx='9.5' fill='%2342fff0'/%3E %3Crect x='437.5' y='430' width='27.5' height='3' rx='1.5' fill='%2316c1d3'/%3E %3Crect x='424' y='472' width='137' height='5' rx='2.5' fill='%23fff'/%3E %3Crect x='424' y='487' width='125.5' height='5.5' rx='2.75' fill='%2338fdf3'/%3E %3Crect x='423.5' y='503' width='61' height='5.5' rx='2.75' fill='%2338fdf3'/%3E %3Crect x='431' y='529.5' width='70.5' height='5.5' rx='2.75' fill='%23fff'/%3E %3Crect x='524' y='527' width='52' height='20' rx='10' fill='%2342fff0'/%3E %3Crect x='536.5' y='535' width='27.5' height='3' rx='1.5' fill='%2319cfda'/%3E %3Cg filter='url(%23bubbleShadow)'%3E %3Cpath d='M517 443.5 525.5 426h16.5Z' fill='%23fdfdff'/%3E %3Crect x='502' y='332' width='199' height='94' rx='16' fill='%23fdfdff'/%3E %3C/g%3E %3Cpath d='M535.75 345.25 539.16 352.56 547.16 353.54 541.26 359.04 542.8 366.96 535.75 363.05 528.7 366.96 530.24 359.04 524.34 353.54 532.34 352.56Z' fill='%23ffda2b' stroke='%23ffda2b' stroke-width='2' stroke-linejoin='round'/%3E %3Crect x='558' y='357' width='95' height='6' rx='3' fill='%236cfef5'/%3E %3Crect x='523.5' y='377.5' width='160' height='5' rx='2.5' fill='%2338fdf3'/%3E %3Crect x='523.5' y='391.5' width='129.5' height='4' rx='2' fill='%23e3f3ff'/%3E %3Crect x='524' y='402.5' width='27.5' height='4.5' rx='2.25' fill='%2338fdf3'/%3E %3Crect x='560' y='402.5' width='44' height='4.5' rx='2.25' fill='%23e3f3ff'/%3E %3C/svg%3E";

/* B站字幕公共核心：视频识别、cid 与字幕轨道读取、时间戳文本转换
 * 由 userscripts/bilibili-tools/scripts/build.js 注入到各油猴脚本产物中，不单独安装。
 */
(function (global) {
  "use strict";

  const API = "https://api.bilibili.com";

  function gmFetchJSON(url, timeout = 30000) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "json",
        timeout,
        headers: { Accept: "application/json,text/plain,*/*" },
        onload(res) {
          if (res.status < 200 || res.status >= 300) {
            reject(new Error(`请求失败：HTTP ${res.status}`));
            return;
          }
          let data = res.response;
          if (!data && res.responseText) {
            try {
              data = JSON.parse(res.responseText);
            } catch (_) {
              reject(new Error("JSON 解析失败"));
              return;
            }
          }
          resolve(data);
        },
        onerror() {
          reject(new Error("网络请求失败：" + url));
        },
        ontimeout() {
          reject(new Error("网络请求超时：" + url));
        },
      });
    });
  }

  function formatTime(seconds) {
    seconds = Number(seconds) || 0;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function timeToSeconds(time) {
    const parts = String(time || "")
      .split(":")
      .map(Number);
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return 0;
  }

  function getLatestPlayerInfoFromPerformance() {
    try {
      const entries = performance
        .getEntriesByType("resource")
        .map((e) => e.name)
        .filter(Boolean)
        .reverse();
      for (const name of entries) {
        let url;
        try {
          url = new URL(name);
        } catch (_) {
          continue;
        }
        if (!/bilibili\.com$/.test(url.hostname)) continue;
        const path = url.pathname;
        const isPlayerApi =
          path.includes("/x/player/v2") ||
          path.includes("/x/player/wbi/v2") ||
          path.includes("/x/player/playurl") ||
          path.includes("/x/player/wbi/playurl");
        if (!isPlayerApi) continue;
        const bvid = url.searchParams.get("bvid") || "";
        const aid = url.searchParams.get("aid") || "";
        const cid = url.searchParams.get("cid") || "";
        if (bvid || aid || cid) return { bvid, aid, cid, source: name };
      }
    } catch (err) {
      console.warn("[BiliSubCore] 读取 performance 播放器信息失败：", err);
    }
    return { bvid: "", aid: "", cid: "", source: "" };
  }

  function getBvid(perfInfo) {
    const pathMatch = location.pathname.match(/\/(?:video|bangumi\/play)\/(BV[0-9A-Za-z]+|av\d+)/);
    if (pathMatch) return pathMatch[1];

    const perf = perfInfo || getLatestPlayerInfoFromPerformance();
    if (perf.bvid) return perf.bvid;

    const canonical = document.querySelector('link[rel="canonical"]')?.href || document.querySelector('meta[property="og:url"]')?.content || "";
    const canonicalMatch = canonical.match(/\/video\/(BV[0-9A-Za-z]+)/);
    if (canonicalMatch) return canonicalMatch[1];

    const activeLink =
      document.querySelector('a[href*="/video/BV"][class*="active"]') ||
      document.querySelector('a[href*="/video/BV"][aria-current="true"]') ||
      document.querySelector('.active a[href*="/video/BV"]') ||
      document.querySelector('.cur a[href*="/video/BV"]') ||
      document.querySelector('a[href*="/video/BV"]');
    const hrefMatch = (activeLink?.href || "").match(/\/video\/(BV[0-9A-Za-z]+)/);
    return hrefMatch ? hrefMatch[1] : "";
  }

  function getAid(perfInfo) {
    const perf = perfInfo || getLatestPlayerInfoFromPerformance();
    if (perf.aid) return perf.aid;
    const state = window.__INITIAL_STATE__;
    return state?.videoData?.aid || state?.aid || "";
  }

  function getCurrentPageIndex() {
    try {
      const p = Number(new URL(location.href).searchParams.get("p") || 1);
      if (Number.isFinite(p) && p > 0) return p;
    } catch (_) {}
    return 1;
  }

  // 获取与当前 bvid/aid + p 严格配对的 cid（与批量下载分P使用同一 view 接口）
  async function getCid(aid, bvid, perfInfo) {
    const pageIndex = getCurrentPageIndex();
    const perf = perfInfo || getLatestPlayerInfoFromPerformance();
    const param = /^BV/i.test(bvid || "")
      ? `bvid=${encodeURIComponent(bvid)}`
      : `aid=${encodeURIComponent(String(aid || bvid || "").replace(/^av/i, ""))}`;

    if (param && !param.endsWith("=")) {
      try {
        const j = await gmFetchJSON(`${API}/x/web-interface/view?${param}`);
        const data = j && j.code === 0 ? j.data : null;
        if (data) {
          const pages = Array.isArray(data.pages) ? data.pages : [];
          // performance 里的 cid 只有在确认属于当前 bvid 的分P时才采用，避免合集预加载串台
          if (perf.cid && (!perf.bvid || perf.bvid === bvid) && pages.some((p) => String(p.cid) === String(perf.cid))) {
            return perf.cid;
          }
          const page = pages[pageIndex - 1] || pages[0];
          if (page?.cid) return page.cid;
          if (data.cid) return data.cid;
        }
      } catch (err) {
        console.warn("[BiliSubCore] view 接口获取 cid 失败：", err);
      }
    }

    if (param && !param.endsWith("=")) {
      try {
        const json = await gmFetchJSON(`${API}/x/player/pagelist?${param}&_=${Date.now()}`);
        const pages = json?.data || [];
        if (Array.isArray(pages) && pages.length) {
          const page = pages[pageIndex - 1] || pages[0];
          if (page?.cid) return page.cid;
        }
      } catch (err) {
        console.warn("[BiliSubCore] pagelist 接口获取 cid 失败：", err);
      }
    }

    const state = window.__INITIAL_STATE__;
    return state?.epInfo?.cid || state?.videoData?.cid || state?.videoInfo?.cid || state?.cid || "";
  }

  // 检测当前浏览器是否已登录 B站；无法确定时返回 null
  async function isLoggedIn() {
    try {
      const j = await gmFetchJSON(`${API}/x/web-interface/nav`, 10000);
      if (j && j.code === 0 && j.data && typeof j.data.isLogin === "boolean") return j.data.isLogin;
    } catch (_) {}
    return null;
  }

  async function listSubtitleTracks(bvid, cid, aid) {
    let query = `cid=${cid}`;
    if (bvid) query = `bvid=${bvid}&${query}`;
    else if (aid) query = `aid=${aid}&${query}`;
    const j = await gmFetchJSON(`${API}/x/player/wbi/v2?${query}`);
    if (j.code !== 0) throw new Error(`字幕接口失败: ${j.code} ${j.message}`);
    const d = j.data || {};
    if (d.need_login_subtitle) {
      const err = new Error("该分P字幕需要登录 B站 后读取，请先在浏览器中登录 B站 再重试");
      err.needLogin = true;
      throw err;
    }
    const subs = (d.subtitle && d.subtitle.subtitles) || [];
    return subs.filter((s) => s.subtitle_url && s.lan);
  }

  // 字幕轨道为空时，区分「未登录」与「确实无字幕」
  async function explainNoSubtitle() {
    const loggedIn = await isLoggedIn();
    if (loggedIn === false) {
      return { loggedIn, needLogin: true, message: "未登录 B站，无法获取当前视频字幕，请先在浏览器中登录 B站 再重试" };
    }
    if (loggedIn === null) {
      return { loggedIn, needLogin: false, message: "当前视频没有公开字幕（登录状态未知，建议登录 B站 后重试）" };
    }
    return { loggedIn, needLogin: false, message: "该分P确实没有可用字幕（未上传字幕且无 AI 字幕）" };
  }

  function pickTrack(subs, pref) {
    if (pref && pref !== "auto") {
      const hit = pref === "ai" ? subs.find((s) => String(s.lan).startsWith("ai-")) : subs.find((s) => s.lan === pref);
      if (hit) return hit;
    }
    return subs.find((s) => s.lan === "ai-zh") || subs.find((s) => s.lan === "ai-en") || subs.find((s) => String(s.lan).startsWith("ai-")) || subs[0];
  }

  async function fetchSubtitleBody(track) {
    const url = String(track.subtitle_url || track.url || "").startsWith("//")
      ? "https:" + (track.subtitle_url || track.url)
      : track.subtitle_url || track.url;
    if (!url) return [];
    const j = await gmFetchJSON(url);
    return j.body || j.data?.body || [];
  }

  function bodyToTimestampText(body) {
    if (!Array.isArray(body) || !body.length) return "";
    return body
      .map((item) => {
        const time = formatTime(item.from || item.start || 0);
        const content = item.content || item.text || "";
        return `[${time}] ${content}`;
      })
      .filter(Boolean)
      .join("\n");
  }

  function findSubtitleUrlsDeep(obj, result = [], seen = new WeakSet()) {
    if (!obj || typeof obj !== "object") return result;
    if (seen.has(obj)) return result;
    seen.add(obj);
    if (Array.isArray(obj)) {
      obj.forEach((item) => findSubtitleUrlsDeep(item, result, seen));
      return result;
    }
    const u = obj.subtitle_url || obj.url;
    if (typeof u === "string" && /subtitle|\.json|bfs/i.test(u)) result.push(obj);
    Object.keys(obj).forEach((key) => {
      if (typeof obj[key] === "object") findSubtitleUrlsDeep(obj[key], result, seen);
    });
    return result;
  }

  global.__BILI_SUB_CORE__ = {
    API,
    gmFetchJSON,
    formatTime,
    timeToSeconds,
    getLatestPlayerInfoFromPerformance,
    getBvid,
    getAid,
    getCurrentPageIndex,
    getCid,
    isLoggedIn,
    explainNoSubtitle,
    listSubtitleTracks,
    pickTrack,
    fetchSubtitleBody,
    bodyToTimestampText,
    findSubtitleUrlsDeep,
  };
})(globalThis);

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

/* 模块：B站合集/多P字幕批量下载
 * 公共字幕读取逻辑位于 core/bilibili-subtitle-core.js。
 * 通过 globalThis.__BILI_APP__.registerFeature 注册为独立功能模块。
 */
(function () {
  "use strict";

  const core = globalThis.__BILI_SUB_CORE__;
  const app = globalThis.__BILI_APP__;
  const $ = (sel, root = document) => root.querySelector(sel);

  // ---------------- 限流相关配置（可在面板里改） ----------------
  const LIMIT = {
    batchSize: 10, // 每批最多下载几份
    batchDelay: 2000, // 每批之间的休息时间（毫秒）
    interDelay: 300, // 单份之间的小间隔（毫秒），进一步降低请求频率
  };

  const safeName = (s) => (s || "").replace(/[\\/:*?"<>|]/g, "_").slice(0, 50);
  let stopRequested = false;

  // 可被「停止下载」随时打断的等待
  function abortSleep(ms) {
    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (stopRequested || Date.now() - start >= ms) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  }

  // ---------------- 分P信息 ----------------
  // 返回 { type: 'season'|'pages'|'single', title, parts: [{bvid,cid,part,idx,seasonTitle,section}] }
  async function getParts(bvid) {
    const param = /^BV/i.test(bvid) ? `bvid=${bvid}` : `aid=${bvid.replace(/^av/i, "")}`;
    const j = await core.gmFetchJSON(`${core.API}/x/web-interface/view?${param}`);
    if (j.code !== 0) throw new Error(`获取视频信息失败: ${j.code} ${j.message}`);
    const data = j.data;
    const title = data.title;

    // 1) 合集（ugc_season）：每个 episode 是独立 BV 视频，含自己的 cid
    const season = data.ugc_season;
    if (season && Array.isArray(season.sections)) {
      const parts = [];
      for (const sec of season.sections) {
        for (const ep of sec.episodes || []) {
          if (!ep.cid) continue;
          parts.push({
            bvid: ep.bvid || bvid,
            cid: ep.cid,
            part: ep.title || "P" + (ep.page || parts.length + 1),
            idx: parts.length + 1,
            seasonTitle: season.title,
            section: sec.title || "",
          });
        }
      }
      if (parts.length) return { type: "season", title: season.title, parts };
    }

    // 2) 多P（单视频分P）—— 文件1 getDownloadPages 的核心逻辑
    const pages = data.pages || [];
    if (pages.length > 1) {
      const parts = pages.map((p) => ({
        bvid,
        cid: p.cid,
        part: p.part || "P" + p.page,
        idx: p.page,
        seasonTitle: title,
        section: "",
      }));
      return { type: "pages", title, parts };
    }

    // 3) 单P
    return {
      type: "single",
      title,
      parts: [{ bvid, cid: data.cid, part: title, idx: 1, seasonTitle: title, section: "" }],
    };
  }

  // ---------------- 字幕获取（复用共享核心） ----------------
  // ---------------- 字幕格式转换 ----------------
  function secToSrtTime(sec) {
    const ms = Math.max(0, Math.round(sec * 1000));
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const mm = ms % 1000;
    const pad = (n, l = 2) => String(n).padStart(l, "0");
    return `${pad(h)}:${pad(m)}:${pad(s)},${pad(mm, 3)}`;
  }

  function toSRT(body) {
    return body.map((e, i) => `${i + 1}\n${secToSrtTime(e.from)} --> ${secToSrtTime(e.to)}\n${e.content}`).join("\n\n") + "\n";
  }

  function toTXT(body, gap) {
    const paras = [];
    let cur = [];
    let prevTo = null;
    for (const e of body) {
      if (prevTo !== null && e.from - prevTo > gap) {
        paras.push(cur.join(""));
        cur = [];
      }
      cur.push(e.content);
      prevTo = e.to;
    }
    if (cur.length) paras.push(cur.join(""));
    return paras.join("\n\n");
  }

  function renderContent(body, format, mergeGap) {
    if (format === "srt") return toSRT(body);
    if (format === "json") return JSON.stringify(body, null, 2);
    return toTXT(body, mergeGap);
  }

  function extOf(format) {
    return format === "srt" ? "srt" : format === "json" ? "json" : "txt";
  }

  function triggerDownload(filename, text, format) {
    const mime = format === "json" ? "application/json" : "text/plain";
    const blob = new Blob([text], { type: `${mime};charset=utf-8` });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------------- 限流批量下载核心 ----------------
  // parts: 分P数组；opts: {trackPref, format, mergeGap, combine, batchSize, batchDelay, interDelay}
  async function batchDownload(parts, opts) {
    let done = 0;
    let skipped = 0;
    let loginBlocked = false;
    const skippedList = [];
    const combined = [];
    const total = parts.length;

    for (let i = 0; i < total; i++) {
      if (stopRequested) {
        log("⏹ 已手动停止下载", "warn");
        break;
      }
      const part = parts[i];
      const n = i + 1;
      log(`[${n}/${total}] 处理：${part.part}`);
      try {
        const bvid = /^BV/i.test(part.bvid || "") ? part.bvid : "";
        const aid = /^av/i.test(part.bvid || "") ? part.bvid.replace(/^av/i, "") : "";
        const tracks = await core.listSubtitleTracks(bvid, part.cid, aid);
        if (!tracks.length) {
          const info = await core.explainNoSubtitle();
          if (info.needLogin) {
            loginBlocked = true;
            app.notifyNotLoggedIn();
          }
          throw new Error(info.message);
        }
        const track = core.pickTrack(tracks, opts.trackPref);
        const body = await core.fetchSubtitleBody(track);
        if (!body.length) throw new Error("字幕内容为空");

        const content = renderContent(body, opts.format, opts.mergeGap);
        const base = safeName(part.seasonTitle).slice(0, 40);
        const partName = safeName(part.part).slice(0, 40);
        const ext = extOf(opts.format);
        const fname = `${String(part.idx).padStart(3, "0")}_${base}_${partName}.${ext}`;

        triggerDownload(fname, content, opts.format);
        if (opts.combine) {
          combined.push(`\n\n========== [${part.idx}] ${part.part} (轨道:${track.lan}) ==========\n\n${content}`);
        }
        done++;
        log(`  ✅ ${fname}（${content.length} 字，轨道 ${track.lan}）`, "ok");
      } catch (e) {
        if (e?.needLogin) {
          loginBlocked = true;
          app.notifyNotLoggedIn();
        }
        skipped++;
        skippedList.push(`${part.part}：${e.message}`);
        log(`  ❌ ${part.part} - ${e.message}`, "err");
      }

      if (loginBlocked) {
        log("⏹ 检测到未登录，已停止后续分P下载；请先登录 B站 后重试", "warn");
        break;
      }

      // —— 限流：每批 batchSize 份后休息 batchDelay，最后一批不休息 ——
      const processed = i + 1;
      if (processed % opts.batchSize === 0 && processed < total) {
        log(`⏸ 已处理 ${processed} 份，休息 ${opts.batchDelay / 1000}s 防止封控…`, "warn");
        await abortSleep(opts.batchDelay);
      } else if (opts.interDelay && processed < total) {
        await abortSleep(opts.interDelay);
      }
      if (stopRequested) {
        log("⏹ 已手动停止下载", "warn");
        break;
      }
    }

    if (opts.combine && combined.length && !stopRequested && !loginBlocked) {
      const base = safeName(parts[0].seasonTitle || "合集").slice(0, 40);
      triggerDownload(`${base}_合并字幕.${extOf(opts.format)}`, combined.join(""), opts.format);
      log("📦 已生成合并字幕文件", "ok");
    }

    const status = loginBlocked ? "已因未登录中止" : stopRequested ? "已停止" : "完成";
    log(`🏁 ${status}：成功 ${done} 份，跳过 ${skipped} 份`, loginBlocked ? "warn" : "ok");
    if (skippedList.length) log("跳过清单：\n" + skippedList.join("\n"), "err");
  }

  // ---------------- UI ----------------

  let panelBuilt = false;
  let allParts = []; // 当前加载的全部分P
  let cachedMeta = null;
  let cachedBvid = null;
  let loadingParts = false;

  function log(msg, cls = "") {
    const box = $("#blbd-log");
    if (!box) return console.log("[BLBD]", msg);
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = msg;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function buildUI(container) {
    if (panelBuilt) return;
    panelBuilt = true;

    const panel = document.createElement("div");
    panel.id = "blbd-panel";
    panel.innerHTML = `
      <div id="blbd-head" class="bili-app-head">
        <div class="bili-app-head-title">
          <b>合集字幕批量下载</b>
          <div id="blbd-sub" class="bili-app-head-sub" title="正在加载分P列表中…">正在加载分P列表中…</div>
        </div>
        <div class="bili-app-head-actions">
          <button id="blbd-load" title="重新请求并刷新分P列表">重新加载分P</button>
          <button id="blbd-close" class="blbd-x" title="关闭">✕</button>
        </div>
      </div>
      <div id="blbd-body">
        <div id="blbd-opts">
          <div><label>每批份数（限流）</label><input id="blbd-batchSize" type="number" min="1" max="50" value="${LIMIT.batchSize}"></div>
          <div><label>批次休息（毫秒）</label><input id="blbd-batchDelay" type="number" min="0" step="500" value="${LIMIT.batchDelay}"></div>
          <div><label>单份间隔（毫秒）</label><input id="blbd-interDelay" type="number" min="0" step="100" value="${LIMIT.interDelay}"></div>
          <div><label>字幕轨道偏好</label>
            <select id="blbd-track">
              <option value="auto">自动（AI中文→AI英文→其他AI→任意）</option>
              <option value="ai-zh">仅 AI 中文</option>
              <option value="ai-en">仅 AI 英文</option>
              <option value="ai">任意 AI 字幕</option>
              <option value="any">任意字幕（含上传）</option>
            </select>
          </div>
          <div><label>输出格式</label>
            <select id="blbd-format">
              <option value="srt">SRT 字幕（带时间轴）</option>
              <option value="txt">TXT 纯文本讲稿</option>
              <option value="json">JSON 原始数据</option>
            </select>
          </div>
          <div><label>段落合并间隔(秒,TXT用)</label><input id="blbd-gap" type="number" min="0" step="0.1" value="1.0"></div>
        </div>
        <div id="blbd-list-head">
          <label class="blbd-check-all" title="全选 / 全不选"><input type="checkbox" id="blbd-toggle-all" checked><span>全选</span></label>
          <div id="blbd-actions">
            <button id="blbd-run">开始批量下载</button>
            <button id="blbd-stop" disabled title="中断当前批量下载">停止下载</button>
            <button id="blbd-combine" class="ghost" title="勾选后额外生成一个合并文件">合并输出：关</button>
          </div>
        </div>
        <div id="blbd-list"><div class="blbd-empty">尚未加载分P列表</div></div>
        <div id="blbd-log"></div>
      </div>`;
    container.appendChild(panel);
    $("#blbd-close").addEventListener("click", () => app.close());
    $("#blbd-load").addEventListener("click", () => loadParts(true));
    $("#blbd-toggle-all").addEventListener("change", (e) => setAllChecks(e.target.checked));
    $("#blbd-list").addEventListener("change", updateToggleAllLabel);
    $("#blbd-run").addEventListener("click", runBatch);
    $("#blbd-stop").addEventListener("click", () => {
      if (!stopRequested) {
        stopRequested = true;
        $("#blbd-stop").disabled = true;
        log("正在停止…", "warn");
      }
    });

    let combineOn = false;
    $("#blbd-combine").addEventListener("click", () => {
      combineOn = !combineOn;
      $("#blbd-combine").textContent = "合并输出：" + (combineOn ? "开" : "关");
    });
    window.__blbdCombine = () => combineOn;
  }

  function getCheckboxes() {
    return Array.from(document.querySelectorAll("#blbd-list input[type=checkbox]"));
  }

  function areAllChecked() {
    const boxes = getCheckboxes();
    return boxes.length > 0 && boxes.every((c) => c.checked);
  }

  function updateToggleAllLabel() {
    const box = $("#blbd-toggle-all");
    if (box) box.checked = areAllChecked();
  }

  function setAllChecks(val) {
    getCheckboxes().forEach((c) => (c.checked = val));
    updateToggleAllLabel();
  }

  function setSubInfo(text, cls = "") {
    const sub = $("#blbd-sub");
    if (!sub) return;
    sub.textContent = text;
    sub.title = text;
    sub.className = "bili-app-head-sub" + (cls ? " " + cls : "");
  }

  function renderParts(meta) {
    const list = $("#blbd-list");
    const typeName = { season: "合集", pages: "多P视频", single: "单P视频" }[meta.type] || "视频";
    setSubInfo(`${typeName}：${meta.title}（共 ${meta.parts.length} 个分P）`, "ok");

    if (!meta.parts.length) {
      list.innerHTML = `<div class="blbd-empty">未找到任何分P</div>`;
      return;
    }
    list.innerHTML = "";
    meta.parts.forEach((p, i) => {
      const item = document.createElement("div");
      item.className = "blbd-item";
      const label = p.section ? `[${p.section}] ${p.part}` : p.part;
      item.innerHTML = `<input type="checkbox" data-i="${i}" checked><span class="t" title="${label}">${label}</span>`;
      list.appendChild(item);
    });
    updateToggleAllLabel();
  }

  async function loadParts(force = false) {
    const bvid = core.getBvid();
    const logBox = $("#blbd-log");
    if (!bvid) {
      if (logBox) logBox.innerHTML = "";
      setSubInfo("无法从地址解析 BV 号", "err");
      return;
    }
    if (!force && cachedMeta && cachedBvid === bvid) {
      allParts = cachedMeta.parts;
      renderParts(cachedMeta);
      if (logBox) logBox.innerHTML = "";
      return;
    }
    if (loadingParts) return;
    loadingParts = true;
    if (logBox) logBox.innerHTML = "";
    setSubInfo("正在加载分P列表中…", "loading");
    try {
      const meta = await getParts(bvid);
      allParts = meta.parts;
      cachedMeta = meta;
      cachedBvid = bvid;
      renderParts(meta);
      if (logBox) logBox.innerHTML = "";
    } catch (e) {
      setSubInfo(`分P读取失败：${e.message}（可点击「重新加载分P」重试）`, "err");
      if (logBox) logBox.innerHTML = "";
    } finally {
      loadingParts = false;
    }
  }

  async function runBatch() {
    if (!allParts.length) {
      log("请先「重新加载分P」", "err");
      return;
    }
    const checked = Array.from(document.querySelectorAll("#blbd-list input[type=checkbox]:checked")).map((c) => allParts[+c.dataset.i]);
    if (!checked.length) {
      log("未勾选任何分P", "err");
      return;
    }
    if ((await core.isLoggedIn()) === false) {
      app.notifyNotLoggedIn();
      log("⏹ 未登录 B站，已阻止批量下载；请先登录 B站 后重试", "err");
      return;
    }
    const runBtn = $("#blbd-run");
    const stopBtn = $("#blbd-stop");
    stopRequested = false;
    runBtn.disabled = true;
    stopBtn.disabled = false;
    try {
      const opts = {
        trackPref: $("#blbd-track").value,
        format: $("#blbd-format").value,
        mergeGap: Math.max(0, parseFloat($("#blbd-gap").value) || 1.0),
        combine: window.__blbdCombine(),
        batchSize: Math.max(1, parseInt($("#blbd-batchSize").value, 10) || LIMIT.batchSize),
        batchDelay: Math.max(0, parseInt($("#blbd-batchDelay").value, 10) || LIMIT.batchDelay),
        interDelay: Math.max(0, parseInt($("#blbd-interDelay").value, 10) || LIMIT.interDelay),
      };
      log(`开始：共 ${checked.length} 份，每批 ${opts.batchSize} 份后休息 ${opts.batchDelay / 1000}s`);
      await batchDownload(checked, opts);
    } catch (e) {
      log("❌ " + e.message, "err");
    } finally {
      runBtn.disabled = false;
      stopBtn.disabled = true;
    }
  }

  // ---------------- 启动 ----------------
  function boot() {
    if (!core.getBvid()) return;
    app.registerFeature({
      id: "batch",
      title: "字幕下载",
      icon: "⬇",
      mount: buildUI,
      onActivate: () => loadParts(false),
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
