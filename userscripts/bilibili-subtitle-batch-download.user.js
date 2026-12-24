// ==UserScript==
// @name         B站合集/多P字幕批量下载
// @namespace    https://github.com/itsDopamine/web-utils
// @version      1.0.1
// @description  批量下载 B站「合集(ugc_season) / 多P视频」中各分P的字幕（AI字幕优先）。内置限流：每批下载 N 份后休息若干秒，防止被风控封控。参考 BLSubSum（字幕接口）与 super_video_helper_cat（分P信息）。
// @author       xunuo
// @match        https://www.bilibili.com/video/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      api.bilibili.com
// @connect      aisubtitle.hdslb.com
// @connect      *.hdslb.com
// @license      MIT
// @run-at       document-idle
// ==/UserScript==
(function () {
  "use strict";

  const API = "https://api.bilibili.com";
  const $ = (sel, root = document) => root.querySelector(sel);

  // ---------------- 限流相关配置（可在面板里改） ----------------
  const LIMIT = {
    batchSize: 10,     // 每批最多下载几份
    batchDelay: 2000,  // 每批之间的休息时间（毫秒）
    interDelay: 300,   // 单份之间的小间隔（毫秒），进一步降低请求频率
  };

  // ---------------- 小工具 ----------------
  function gmFetchJSON(url) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        timeout: 30000,
        headers: { Accept: "application/json" },
        onload: (r) => {
          try {
            resolve(JSON.parse(r.responseText));
          } catch (e) {
            reject(new Error("响应不是 JSON：" + r.responseText.slice(0, 120)));
          }
        },
        onerror: () => reject(new Error("网络请求失败：" + url)),
        ontimeout: () => reject(new Error("请求超时：" + url)),
      });
    });
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const safeName = (s) => (s || "").replace(/[\\/:*?"<>|]/g, "_").slice(0, 50);

  // ---------------- 分P信息 ----------------
  function getBvid() {
    const m = location.pathname.match(/\/video\/(BV[0-9A-Za-z]+|av\d+)/);
    return m ? m[1] : null;
  }

  // 返回 { type: 'season'|'pages'|'single', title, parts: [{bvid,cid,part,idx,seasonTitle,section}] }
  async function getParts(bvid) {
    const j = await gmFetchJSON(`${API}/x/web-interface/view?bvid=${bvid}`);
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

  // ---------------- 字幕获取 ----------------
  async function listSubtitleTracks(bvid, cid) {
    const j = await gmFetchJSON(`${API}/x/player/wbi/v2?bvid=${bvid}&cid=${cid}`);
    if (j.code !== 0) throw new Error(`字幕接口失败: ${j.code} ${j.message}`);
    const d = j.data || {};
    if (d.need_login_subtitle) throw new Error("该分P字幕需要登录");
    const subs = (d.subtitle && d.subtitle.subtitles) || [];
    return subs.filter((s) => s.subtitle_url && s.lan);
  }

  function pickTrack(subs, pref) {
    if (pref && pref !== "auto") {
      const hit =
        pref === "ai"
          ? subs.find((s) => String(s.lan).startsWith("ai-"))
          : subs.find((s) => s.lan === pref);
      if (hit) return hit;
    }
    // 自动：ai-zh > ai-en > 任意 ai- > 第一个
    return (
      subs.find((s) => s.lan === "ai-zh") ||
      subs.find((s) => s.lan === "ai-en") ||
      subs.find((s) => String(s.lan).startsWith("ai-")) ||
      subs[0]
    );
  }

  async function fetchSubtitleBody(track) {
    const url = track.subtitle_url.startsWith("//") ? "https:" + track.subtitle_url : track.subtitle_url;
    const j = await gmFetchJSON(url); // auth_key 签名 URL，无需额外 cookie
    return j.body || [];
  }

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
    return (
      body
        .map((e, i) => `${i + 1}\n${secToSrtTime(e.from)} --> ${secToSrtTime(e.to)}\n${e.content}`)
        .join("\n\n") + "\n"
    );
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
    const skippedList = [];
    const combined = [];
    const total = parts.length;

    for (let i = 0; i < total; i++) {
      const part = parts[i];
      const n = i + 1;
      log(`[${n}/${total}] 处理：${part.part}`);
      try {
        const tracks = await listSubtitleTracks(part.bvid, part.cid);
        if (!tracks.length) throw new Error("无字幕轨道");
        const track = pickTrack(tracks, opts.trackPref);
        const body = await fetchSubtitleBody(track);
        if (!body.length) throw new Error("字幕内容为空");

        const content = renderContent(body, opts.format, opts.mergeGap);
        const base = safeName(part.seasonTitle).slice(0, 40);
        const partName = safeName(part.part).slice(0, 40);
        const ext = extOf(opts.format);
        const fname = `${String(part.idx).padStart(3, "0")}_${base}_${partName}.${ext}`;

        triggerDownload(fname, content, opts.format);
        if (opts.combine) {
          combined.push(
            `\n\n========== [${part.idx}] ${part.part} (轨道:${track.lan}) ==========\n\n${content}`
          );
        }
        done++;
        log(`  ✅ ${fname}（${content.length} 字，轨道 ${track.lan}）`, "ok");
      } catch (e) {
        skipped++;
        skippedList.push(`${part.part}：${e.message}`);
        log(`  ❌ ${part.part} - ${e.message}`, "err");
      }

      // —— 限流：每批 batchSize 份后休息 batchDelay，最后一批不休息 ——
      const processed = i + 1;
      if (processed % opts.batchSize === 0 && processed < total) {
        log(`⏸ 已处理 ${processed} 份，休息 ${opts.batchDelay / 1000}s 防止封控…`, "warn");
        await sleep(opts.batchDelay);
      } else if (opts.interDelay && processed < total) {
        await sleep(opts.interDelay);
      }
    }

    if (opts.combine && combined.length) {
      const base = safeName(parts[0].seasonTitle || "合集").slice(0, 40);
      triggerDownload(`${base}_合并字幕.${extOf(opts.format)}`, combined.join(""), opts.format);
      log("📦 已生成合并字幕文件", "ok");
    }

    log(`🏁 完成：成功 ${done} 份，跳过 ${skipped} 份`, "ok");
    if (skippedList.length) log("跳过清单：\n" + skippedList.join("\n"), "err");
  }

  // ---------------- UI ----------------
  const CSS = `
#blbd-fab{position:fixed;right:18px;bottom:140px;z-index:99999;background:#00a1d6;color:#fff;border:none;
  border-radius:20px;padding:8px 14px;font-size:13px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);font-family:inherit}
#blbd-fab:hover{background:#33b3e0}
#blbd-panel{position:fixed;right:18px;bottom:184px;z-index:99999;width:440px;max-height:78vh;display:none;
  flex-direction:column;background:#fff;border-radius:10px;box-shadow:0 4px 24px rgba(0,0,0,.25);font-family:inherit;color:#18191c}
#blbd-panel.open{display:flex}
#blbd-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #e3e5e7}
#blbd-head b{font-size:14px}
#blbd-head .blbd-x{cursor:pointer;border:none;background:none;font-size:16px;color:#61666d}
#blbd-body{padding:12px 14px;overflow-y:auto;font-size:13px;line-height:1.6}
#blbd-sub{color:#61666d;font-size:12px;margin-bottom:8px;word-break:break-all}
#blbd-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
#blbd-opts label{display:block;font-size:11px;color:#61666d;margin-bottom:2px}
#blbd-opts input,#blbd-opts select{width:100%;box-sizing:border-box;padding:5px 6px;border:1px solid #e3e5e7;
  border-radius:6px;font-size:12px;font-family:inherit;background:#fff}
#blbd-opts input:focus,#blbd-opts select:focus{outline:none;border-color:#00a1d6}
#blbd-list{background:#f6f7f8;border-radius:6px;padding:8px;margin-bottom:10px;max-height:200px;overflow-y:auto;
  border:1px solid #e3e5e7}
#blbd-list .blbd-item{display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12px}
#blbd-list .blbd-item input{margin:0}
#blbd-list .blbd-item .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
#blbd-list .blbd-empty{color:#9499a0;font-size:12px;text-align:center;padding:10px 0}
#blbd-actions{display:flex;gap:8px;margin-bottom:8px}
#blbd-actions button{flex:1;padding:7px 0;border:none;border-radius:6px;background:#00a1d6;color:#fff;
  font-size:13px;cursor:pointer}
#blbd-actions button:disabled{background:#c9d3dc;color:#fff;cursor:not-allowed}
#blbd-actions .ghost{background:#fff;color:#18191c;border:1px solid #e3e5e7}
#blbd-row{display:flex;gap:8px;margin-bottom:8px}
#blbd-row button{flex:1;padding:5px 0;border:1px solid #e3e5e7;border-radius:6px;background:#fff;color:#61666d;
  font-size:12px;cursor:pointer}
#blbd-row button:hover{border-color:#00a1d6;color:#00a1d6}
#blbd-log{background:#f6f7f8;border-radius:6px;padding:8px;max-height:160px;overflow-y:auto;font-size:12px;
  color:#61666d;white-space:pre-wrap;word-break:break-word}
#blbd-log .ok{color:#2ac864}
#blbd-log .err{color:#f25d8e}
#blbd-log .warn{color:#f6a609}
`;

  let panelBuilt = false;
  let allParts = []; // 当前加载的全部分P

  function log(msg, cls = "") {
    const box = $("#blbd-log");
    if (!box) return console.log("[BLBD]", msg);
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = msg;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function buildUI() {
    if (panelBuilt) return;
    panelBuilt = true;

    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    const fab = document.createElement("button");
    fab.id = "blbd-fab";
    fab.textContent = "📥 字幕批量下载";

    const panel = document.createElement("div");
    panel.id = "blbd-panel";
    panel.innerHTML = `
      <div id="blbd-head"><b>合集字幕批量下载</b><span><button id="blbd-close" class="blbd-x">✕</button></span></div>
      <div id="blbd-body">
        <div id="blbd-sub">点击下方「加载分P」获取合集/多P列表</div>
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
        <div id="blbd-list"><div class="blbd-empty">尚未加载分P列表</div></div>
        <div id="blbd-row">
          <button id="blbd-selall">全选</button>
          <button id="blbd-selnone">全不选</button>
          <button id="blbd-load">重新加载分P</button>
        </div>
        <div id="blbd-actions">
          <button id="blbd-run">开始批量下载</button>
          <button id="blbd-combine" class="ghost" title="勾选后额外生成一个合并文件">合并输出：关</button>
        </div>
        <div id="blbd-log"></div>
      </div>`;
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener("click", () => panel.classList.toggle("open"));
    $("#blbd-close").addEventListener("click", () => panel.classList.remove("open"));
    $("#blbd-load").addEventListener("click", loadParts);
    $("#blbd-selall").addEventListener("click", () => setAllChecks(true));
    $("#blbd-selnone").addEventListener("click", () => setAllChecks(false));
    $("#blbd-run").addEventListener("click", runBatch);

    let combineOn = false;
    $("#blbd-combine").addEventListener("click", () => {
      combineOn = !combineOn;
      $("#blbd-combine").textContent = "合并输出：" + (combineOn ? "开" : "关");
    });
    window.__blbdCombine = () => combineOn;
  }

  function setAllChecks(val) {
    document.querySelectorAll("#blbd-list input[type=checkbox]").forEach((c) => (c.checked = val));
  }

  function renderParts(meta) {
    const sub = $("#blbd-sub");
    const list = $("#blbd-list");
    const typeName = { season: "合集", pages: "多P视频", single: "单P视频" }[meta.type] || "视频";
    sub.textContent = `${typeName}：${meta.title}（共 ${meta.parts.length} 个分P）`;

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
  }

  async function loadParts() {
    const logBox = $("#blbd-log");
    logBox.innerHTML = "";
    const bvid = getBvid();
    if (!bvid) {
      log("❌ 无法从地址解析 BV 号", "err");
      return;
    }
    log("加载分P列表中…");
    try {
      const meta = await getParts(bvid);
      allParts = meta.parts;
      renderParts(meta);
      log(`✅ 已加载 ${meta.parts.length} 个分P（${meta.type}）`, "ok");
    } catch (e) {
      log("❌ " + e.message, "err");
    }
  }

  async function runBatch() {
    if (!allParts.length) {
      log("请先「加载分P」", "err");
      return;
    }
    const checked = Array.from(document.querySelectorAll("#blbd-list input[type=checkbox]:checked")).map((c) =>
      allParts[+c.dataset.i]
    );
    if (!checked.length) {
      log("未勾选任何分P", "err");
      return;
    }
    const runBtn = $("#blbd-run");
    runBtn.disabled = true;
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
    }
  }

  // ---------------- 启动 ----------------
  function boot() {
    if (getBvid()) buildUI();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
