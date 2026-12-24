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
