/* ai-summary 子模块：视频标识与 sessionStorage 会话缓存
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  /***********************
   * 当前播放器视频识别
   ***********************/
  function getCurrentVideoKey() {
    const perfInfo = core.getLatestPlayerInfoFromPerformance();
    const bvid = core.getBvid(perfInfo) || perfInfo.bvid || "";
    const aid = core.getAid(perfInfo) || perfInfo.aid || "";
    const cid = perfInfo.cid || "";
    const p = core.getCurrentPageIndex();

    if (cid) return `cid=${cid}`;
    if (bvid) return `bvid=${bvid}::p=${p}`;
    if (aid) return `aid=${aid}::p=${p}`;

    return `${location.pathname}${location.search}`;
  }

  /***********************
   * 会话内 AI 总结缓存：sessionStorage 按标签页自动失效，不查有效期
   ***********************/
  const SESSION_CACHE_PREFIX = "bili_ai_summary_cache::";

  function subtitleFingerprint(text) {
    const s = String(text || "");
    return `${s.length}:${s.slice(0, 120)}:${s.slice(-120)}`;
  }

  // 以当前页面 URL 的 BV/av 号 + 分P 作为稳定唯一 ID，
  // 不使用 performance 中的 cid（B站预加载其它视频时会串号）
  function getVideoCacheKey() {
    const pathMatch = location.pathname.match(/\/(?:video|bangumi\/play)\/(BV[0-9A-Za-z]+|av\d+)/);
    if (pathMatch) return `${pathMatch[1]}::p=${core.getCurrentPageIndex()}`;
    const perf = core.getLatestPlayerInfoFromPerformance();
    const bvid = core.getBvid(perf) || perf.bvid || perf.aid;
    if (bvid) return `${bvid}::p=${core.getCurrentPageIndex()}`;
    return `${location.pathname}${location.search}`;
  }

  function getSessionCacheKey() {
    return SESSION_CACHE_PREFIX + getVideoCacheKey();
  }

  function getCachedSummary(subtitleText) {
    try {
      const raw = sessionStorage.getItem(getSessionCacheKey());
      if (!raw) return null;
      const entry = JSON.parse(raw);
      if (!entry || entry.fingerprint !== subtitleFingerprint(subtitleText)) return null;
      if (typeof entry === "string") return { summary: entry, mindmap: null };
      const summary = sanitizeSummaryText(entry.summary || entry.text);
      if (!summary) return null;
      let mindmap = entry.mindmap || null;
      if (!mindmap) {
        const raw = String(entry.summary || entry.text || "");
        const idx = raw.indexOf('{"name":');
        if (idx !== -1) mindmap = parseMindmapJSON(raw.slice(idx));
      }
      return { summary, mindmap };
    } catch (_) {
      return null;
    }
  }

  function setCachedSummary(subtitleText, summary, mindmap) {
    try {
      sessionStorage.setItem(
        getSessionCacheKey(),
        JSON.stringify({
          summary,
          mindmap,
          fingerprint: subtitleFingerprint(subtitleText),
        }),
      );
    } catch (_) {}
  }

  function deleteCachedSummary() {
    try {
      sessionStorage.removeItem(getSessionCacheKey());
    } catch (_) {}
  }
