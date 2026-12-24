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
