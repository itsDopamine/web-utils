// ==UserScript==
// @name         API Capture Toolkit - 抓取并导出 Postman JSON
// @namespace    https://github.com/itsDopamine
// @homepage     https://github.com/itsDopamine/web-utils
// @supportURL   https://github.com/itsDopamine/web-utils/issues
// @version      1.0.1
// @description  抓取 fetch/XHR，默认导出 Postman v2.1 JSON；支持域名多选、去重、脱敏与可拖拽悬浮面板。
// @author       itsDopamine
// @license      GPL-3.0
// @match        *://*/*
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_setClipboard
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==
(function () {
'use strict';
globalThis.__APICAP_CSS__ = ".apicap-root {\r\n  --apicap-bg: #1f1f1f;\r\n  --apicap-panel: #292929;\r\n  --apicap-text: #e0e0e0;\r\n  --apicap-muted: #9aa0a6;\r\n  --apicap-border: #3d3d3d;\r\n  --apicap-input: #1a1a1a;\r\n  --apicap-primary: #5c6bc0;\r\n  --apicap-primary-hover: #4a57a3;\r\n  --apicap-danger: #d32f2f;\r\n  --apicap-row-hover: #333333;\r\n  --apicap-code: #171717;\r\n  box-sizing: border-box;\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: 100%;\r\n  height: 100%;\r\n  min-height: 240px;\r\n  overflow: hidden;\r\n  background: var(--apicap-bg);\r\n  color: var(--apicap-text);\r\n  font: 13px/1.45 -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Microsoft YaHei\", sans-serif;\r\n}\r\n\r\n@media (prefers-color-scheme: light) {\r\n  .apicap-root {\r\n    --apicap-bg: #ffffff;\r\n    --apicap-panel: #f4f4f4;\r\n    --apicap-text: #303030;\r\n    --apicap-muted: #666666;\r\n    --apicap-border: #cccccc;\r\n    --apicap-input: #ffffff;\r\n    --apicap-primary: #3f51b5;\r\n    --apicap-primary-hover: #303f9f;\r\n    --apicap-row-hover: #eceff1;\r\n    --apicap-code: #f8f8f8;\r\n  }\r\n}\r\n\r\n.apicap-root *,\r\n.apicap-root *::before,\r\n.apicap-root *::after { box-sizing: border-box; }\r\n\r\n.apicap-hidden { display: none !important; }\r\n.apicap-spacer { flex: 1 1 auto; }\r\n\r\n.apicap-toolbar {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 8px 10px;\r\n  background: var(--apicap-panel);\r\n  border-bottom: 1px solid var(--apicap-border);\r\n  flex: 0 0 auto;\r\n}\r\n\r\n.apicap-row {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.apicap-dot {\r\n  width: 9px;\r\n  height: 9px;\r\n  border-radius: 50%;\r\n  background: #49cc90;\r\n  box-shadow: 0 0 0 3px rgba(73, 204, 144, 0.15);\r\n}\r\n\r\n.apicap-dot.paused {\r\n  background: var(--apicap-muted);\r\n  box-shadow: none;\r\n}\r\n\r\n.apicap-status { font-weight: 600; }\r\n\r\n.apicap-btn {\r\n  padding: 5px 10px;\r\n  border: 1px solid var(--apicap-border);\r\n  border-radius: 4px;\r\n  background: rgba(128, 128, 128, 0.15);\r\n  color: var(--apicap-text);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\r\n\r\n.apicap-btn:hover { background: rgba(128, 128, 128, 0.28); }\r\n\r\n.apicap-btn-primary {\r\n  background: var(--apicap-primary);\r\n  border-color: var(--apicap-primary);\r\n  color: #ffffff;\r\n}\r\n\r\n.apicap-btn-primary:hover { background: var(--apicap-primary-hover); }\r\n.apicap-btn-danger { color: var(--apicap-danger); }\r\n.apicap-btn-sm { padding: 3px 7px; font-size: 11px; }\r\n\r\n.apicap-link {\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--apicap-primary);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n  padding: 2px 6px;\r\n}\r\n\r\n.apicap-input,\r\n.apicap-select {\r\n  background: var(--apicap-input);\r\n  border: 1px solid var(--apicap-border);\r\n  border-radius: 4px;\r\n  color: var(--apicap-text);\r\n  padding: 5px 8px;\r\n  font: inherit;\r\n  font-size: 12px;\r\n  outline: none;\r\n}\r\n\r\n.apicap-input { width: 180px; }\r\n.apicap-select { min-width: 132px; }\r\n.apicap-select-sm { min-width: 90px; }\r\n.apicap-input:focus,\r\n.apicap-select:focus { border-color: var(--apicap-primary); }\r\n\r\n.apicap-check {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n}\r\n\r\n.apicap-domain-wrap { position: relative; }\r\n\r\n.apicap-domain-menu {\r\n  position: absolute;\r\n  top: calc(100% + 4px);\r\n  left: 0;\r\n  z-index: 40;\r\n  min-width: 220px;\r\n  max-height: 280px;\r\n  overflow-y: auto;\r\n  padding: 6px;\r\n  background: var(--apicap-panel);\r\n  border: 1px solid var(--apicap-border);\r\n  border-radius: 5px;\r\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);\r\n}\r\n\r\n.apicap-domain-tools {\r\n  display: flex;\r\n  gap: 6px;\r\n  justify-content: flex-end;\r\n  border-bottom: 1px solid var(--apicap-border);\r\n  padding-bottom: 4px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.apicap-mode-btn {\r\n  border: 1px solid transparent;\r\n  border-radius: 3px;\r\n  background: transparent;\r\n  color: var(--apicap-muted);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  padding: 2px 6px;\r\n  cursor: pointer;\r\n}\r\n\r\n.apicap-mode-btn:hover { color: var(--apicap-text); }\r\n\r\n.apicap-mode-btn.active {\r\n  color: var(--apicap-primary);\r\n  border-color: var(--apicap-primary);\r\n  background: rgba(92, 107, 192, 0.12);\r\n}\r\n\r\n.apicap-domain-item {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 3px 4px;\r\n  border-radius: 3px;\r\n  cursor: pointer;\r\n  font-size: 12px;\r\n}\r\n\r\n.apicap-domain-item:hover { background: var(--apicap-row-hover); }\r\n.apicap-empty-hint { padding: 8px; color: var(--apicap-muted); }\r\n\r\n.apicap-stats {\r\n  color: var(--apicap-muted);\r\n  font-size: 11px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.apicap-table-wrap {\r\n  flex: 1 1 auto;\r\n  overflow: auto;\r\n}\r\n\r\n.apicap-table {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  table-layout: fixed;\r\n}\r\n\r\n.apicap-table th,\r\n.apicap-table td {\r\n  padding: 6px 8px;\r\n  border-bottom: 1px solid var(--apicap-border);\r\n  text-align: left;\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.apicap-table th {\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 2;\r\n  background: var(--apicap-panel);\r\n  color: var(--apicap-muted);\r\n  font-weight: 600;\r\n}\r\n\r\n.apicap-table tbody tr { cursor: pointer; }\r\n.apicap-table tbody tr:hover { background: var(--apicap-row-hover); }\r\n.apicap-table tbody tr.active { background: rgba(92, 107, 192, 0.2); }\r\n\r\n.apicap-col-check { width: 34px; }\r\n.apicap-col-method { width: 78px; }\r\n.apicap-col-status { width: 66px; }\r\n.apicap-col-time { width: 76px; }\r\n.apicap-col-dup { width: 52px; }\r\n\r\n.apicap-url { display: block; overflow: hidden; text-overflow: ellipsis; }\r\n\r\n.apicap-method {\r\n  display: inline-block;\r\n  min-width: 52px;\r\n  padding: 1px 5px;\r\n  border-radius: 3px;\r\n  font-size: 10px;\r\n  font-weight: 700;\r\n  text-align: center;\r\n}\r\n\r\n.apicap-m-get { color: #61affe; }\r\n.apicap-m-post { color: #49cc90; }\r\n.apicap-m-put { color: #fca130; }\r\n.apicap-m-delete { color: #f93e3e; }\r\n.apicap-m-patch { color: #50e3c2; }\r\n.apicap-m-other { color: var(--apicap-muted); }\r\n\r\n.apicap-s-ok { color: #49cc90; }\r\n.apicap-s-warn { color: #fca130; }\r\n.apicap-s-error { color: #f93e3e; }\r\n\r\n.apicap-dup {\r\n  display: inline-block;\r\n  padding: 1px 5px;\r\n  border-radius: 9px;\r\n  background: rgba(92, 107, 192, 0.22);\r\n  color: var(--apicap-primary);\r\n  font-size: 10px;\r\n  font-weight: 700;\r\n}\r\n\r\n.apicap-details {\r\n  position: absolute;\r\n  top: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  z-index: 30;\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: 58%;\r\n  min-width: 360px;\r\n  background: var(--apicap-panel);\r\n  border-left: 1px solid var(--apicap-border);\r\n  box-shadow: -6px 0 20px rgba(0, 0, 0, 0.3);\r\n}\r\n\r\n.apicap-details-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 8px 10px;\r\n  border-bottom: 1px solid var(--apicap-border);\r\n  flex: 0 0 auto;\r\n}\r\n\r\n.apicap-detail-title {\r\n  max-width: 55%;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  font-size: 12px;\r\n}\r\n\r\n.apicap-close {\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--apicap-muted);\r\n  font-size: 20px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n}\r\n\r\n.apicap-tabs {\r\n  display: flex;\r\n  gap: 12px;\r\n  padding: 0 10px;\r\n  border-bottom: 1px solid var(--apicap-border);\r\n  flex: 0 0 auto;\r\n}\r\n\r\n.apicap-tab {\r\n  border: none;\r\n  border-bottom: 2px solid transparent;\r\n  background: transparent;\r\n  color: var(--apicap-muted);\r\n  padding: 7px 2px;\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\r\n\r\n.apicap-tab.active {\r\n  color: var(--apicap-primary);\r\n  border-bottom-color: var(--apicap-primary);\r\n}\r\n\r\n.apicap-tab-panel {\r\n  flex: 1 1 auto;\r\n  overflow: auto;\r\n  padding: 10px;\r\n}\r\n\r\n.apicap-code {\r\n  margin: 0;\r\n  padding: 10px;\r\n  background: var(--apicap-code);\r\n  border: 1px solid var(--apicap-border);\r\n  border-radius: 4px;\r\n  font: 12px/1.5 ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace;\r\n  white-space: pre-wrap;\r\n  word-break: break-all;\r\n}\r\n\r\n.apicap-toast {\r\n  position: absolute;\r\n  left: 50%;\r\n  bottom: 14px;\r\n  transform: translateX(-50%);\r\n  padding: 7px 14px;\r\n  border-radius: 16px;\r\n  background: rgba(40, 40, 40, 0.95);\r\n  color: #ffffff;\r\n  font-size: 12px;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  transition: opacity 0.2s;\r\n  z-index: 60;\r\n}\r\n\r\n.apicap-toast.show { opacity: 1; }\r\n";
(function (root) {
  'use strict';

  const api = root.APICap || (root.APICap = {});

  // 逐跳头/由工具自动重算的头,导出与去重时剔除
  const HOP_HEADERS = new Set([
    'host', 'connection', 'content-length', 'keep-alive',
    'proxy-connection', 'transfer-encoding', 'upgrade',
  ]);
  const SECRET_HEADERS = new Set([
    'cookie', 'set-cookie', 'authorization', 'proxy-authorization',
  ]);
  const BODYLESS_METHODS = new Set(['GET', 'HEAD']);

  function getHeaders(record) {
    if (!record) return [];
    const primary = record.requestHeaders;
    const legacy = record.headers;
    if (Array.isArray(primary) && primary.length) return primary;
    if (Array.isArray(legacy) && legacy.length) return legacy;
    return primary || legacy || [];
  }
  function getBody(record) {
    return record && (record.requestBody || record.body) || null;
  }
  function getStatus(record) {
    if (!record) return null;
    return record.status != null ? record.status : record.statusCode;
  }
  function getTime(record) {
    if (!record) return null;
    return record.startedAt != null ? record.startedAt : record.timeStamp;
  }
  function shouldStripSecrets(opts) {
    const o = opts || {};
    return !(o.includeSecrets === true || o.stripSecrets === false);
  }

  function pickHeaders(headers, opts) {
    const o = opts || {};
    const stripSecrets = o.stripSecrets !== undefined ? !!o.stripSecrets : true;
    const forCurl = !!o.forCurl;
    const dropContentType = !!o.dropContentType;
    const out = [];
    for (const h of headers || []) {
      const name = String(h.name);
      const lower = name.toLowerCase();
      if (lower.startsWith(':')) continue;
      if (HOP_HEADERS.has(lower)) continue;
      if (stripSecrets && SECRET_HEADERS.has(lower)) continue;
      if (forCurl && lower === 'accept-encoding') continue;
      if (dropContentType && lower === 'content-type') continue;
      out.push({ key: name, value: h.value == null ? '' : String(h.value) });
    }
    return out;
  }

  function headerValue(headers, name) {
    const lower = name.toLowerCase();
    const hit = (headers || []).find((h) => String(h.name).toLowerCase() === lower);
    return hit ? String(hit.value) : '';
  }

  function isMultipart(record) {
    return headerValue(getHeaders(record), 'content-type')
      .toLowerCase()
      .includes('multipart/form-data');
  }

  function resolveUrl(urlStr, opts) {
    const raw = String(urlStr || '');
    const base = opts && opts.base;
    if (!base) return raw;
    try { return new URL(raw, base).href; } catch (e) { return raw; }
  }

  function urlLabel(urlStr) {
    const raw = String(urlStr || '');
    try {
      const u = new URL(raw);
      const tail = u.pathname && u.pathname !== '/' ? u.pathname : u.pathname || '/';
      return u.hostname + tail;
    } catch (e) {
      return raw || '/';
    }
  }

  function buildUrlObject(urlStr, opts) {
    const raw = resolveUrl(urlStr, opts);
    let u;
    try {
      u = new URL(raw);
    } catch (e) {
      return { raw };
    }
    const obj = {
      raw,
      protocol: u.protocol.replace(':', ''),
      host: u.hostname.split('.'),
      path: u.pathname.split('/').filter(Boolean),
    };
    if (u.port) obj.port = u.port;
    const query = [];
    for (const [key, value] of u.searchParams.entries()) query.push({ key, value });
    if (query.length) obj.query = query;
    return obj;
  }

  function detectRawLanguage(contentType, text) {
    const ct = (contentType || '').toLowerCase();
    if (ct.includes('json')) return 'json';
    if (ct.includes('xml')) return 'xml';
    if (ct.includes('html')) return 'html';
    if (ct.includes('javascript')) return 'javascript';
    try {
      JSON.parse(text);
      return 'json';
    } catch (e) {
      return 'text';
    }
  }

  function buildPostmanBody(record) {
    const body = getBody(record);
    if (!body) return undefined;
    if (body.kind === 'form') {
      if (isMultipart(record)) {
        return {
          mode: 'formdata',
          formdata: body.entries.map((e) => ({ key: e.key, value: e.value, type: 'text' })),
        };
      }
      return {
        mode: 'urlencoded',
        urlencoded: body.entries.map((e) => ({ key: e.key, value: e.value })),
      };
    }
    if (body.kind === 'raw') {
      const language = detectRawLanguage(
        headerValue(getHeaders(record), 'content-type'),
        body.text
      );
      return { mode: 'raw', raw: body.text, options: { raw: { language } } };
    }
    return undefined;
  }

  function itemName(record, resolvedUrl) {
    let label = resolvedUrl || '/';
    try {
      const u = new URL(resolvedUrl);
      label = u.pathname && u.pathname !== '/' ? u.pathname : u.hostname + '/';
    } catch (e) { /* 相对路径直接使用原值 */ }
    return `${record.method} ${label}`;
  }

  function buildPostmanResponse(record, opts, request) {
    const body = record.responseBody;
    if (body == null || body === '') return undefined;
    const status = getStatus(record);
    const responseHeaders = record.responseHeaders || [];
    return {
      name: status != null ? `Captured ${status}` : 'Captured response',
      originalRequest: Object.assign({ method: record.method }, request),
      status: record.statusText || '',
      code: status == null ? 200 : status,
      _postman_previewlanguage: detectRawLanguage(
        headerValue(responseHeaders, 'content-type'), String(body)
      ),
      header: pickHeaders(responseHeaders, { stripSecrets: shouldStripSecrets(opts) }),
      cookie: [],
      body: String(body),
    };
  }

  function toPostmanItem(record, opts) {
    const options = opts || {};
    const header = pickHeaders(getHeaders(record), { stripSecrets: shouldStripSecrets(options) });
    const resolved = resolveUrl(record.url, options);
    const request = {
      method: record.method,
      header,
      url: buildUrlObject(record.url, options),
    };
    if (!BODYLESS_METHODS.has(String(record.method).toUpperCase())) {
      const body = buildPostmanBody(record);
      if (body) request.body = body;
    }
    const meta = [];
    if (getTime(record)) meta.push(`抓取时间: ${new Date(getTime(record)).toISOString()}`);
    if (getStatus(record) != null) meta.push(`原始状态码: ${getStatus(record)}`);
    if (record.error) meta.push(`原始错误: ${record.error}`);
    if ((record.duplicateCount || 1) > 1) meta.push(`重复次数: ${record.duplicateCount}`);
    if (meta.length) request.description = meta.join(' | ');
    const item = { name: itemName(record, resolved), request };
    const response = buildPostmanResponse(record, options, request);
    if (response) item.response = [response];
    return item;
  }

  function toPostmanCollection(records, opts) {
    const options = opts || {};
    return {
      info: {
        name: options.name || `API Capture ${new Date().toISOString()}`,
        schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
      },
      item: (records || []).map((r) => toPostmanItem(r, options)),
    };
  }

  const CURL_FORMATS = {
    bash: {
      exe: 'curl',
      cont: '\\',
      quote: (s) => `'${String(s).replace(/'/g, `'\\''`)}'`,
    },
    cmd: {
      exe: 'curl',
      cont: '^',
      quote: (s) => `"${String(s).replace(/"/g, '\\"')}"`,
    },
    powershell: {
      exe: 'curl.exe',
      cont: '`',
      quote: (s) => `'${String(s).replace(/'/g, `''`)}'`,
    },
  };

  function buildCurlBodyArgs(record, quote) {
    const body = getBody(record);
    if (!body || BODYLESS_METHODS.has(String(record.method).toUpperCase())) return [];
    if (body.kind === 'raw') return [`--data-raw ${quote(body.text)}`];
    if (body.kind === 'form') {
      if (isMultipart(record)) {
        return body.entries.map((e) => `--form ${quote(`${e.key}=${e.value}`)}`);
      }
      const qs = body.entries
        .map((e) => `${encodeURIComponent(e.key)}=${encodeURIComponent(e.value)}`)
        .join('&');
      return [`--data-raw ${quote(qs)}`];
    }
    return [];
  }

  function toCurl(record, opts) {
    const options = opts || {};
    const fmt = CURL_FORMATS[options.format] || CURL_FORMATS.bash;
    const multipartForm = isMultipart(record);
    const headers = pickHeaders(getHeaders(record), {
      stripSecrets: shouldStripSecrets(options),
      forCurl: true,
      dropContentType: multipartForm,
    });
    const parts = [`${fmt.exe} -X ${record.method} ${fmt.quote(record.url)}`, '--compressed'];
    for (const h of headers) parts.push(`-H ${fmt.quote(`${h.key}: ${h.value}`)}`);
    parts.push(...buildCurlBodyArgs(record, fmt.quote));
    return parts.join(` ${fmt.cont}\n  `);
  }

  function toCurlAll(records, opts) {
    return (records || []).map((r) => toCurl(r, opts)).join('\n\n');
  }

  const DISCRIMINATOR_KEYS = [
    'action', 'op', 'cmd', 'command', 'operation', 'event', 'func', 'function', 'do', 'type', 'method',
  ];
  const IGNORED_PARAM_KEYS = new Set([
    '_', '_t', '_ts', 'timestamp', 'nonce', 'cachebust', 'cache_bust',
  ]);

  function bodyObject(record) {
    const body = getBody(record);
    if (!body || body.kind !== 'raw' || !body.text) return null;
    try {
      const parsed = JSON.parse(body.text);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function extractOperation(record, opts) {
    const obj = bodyObject(record);
    if (obj) {
      for (const key of DISCRIMINATOR_KEYS) {
        const value = obj[key];
        if (typeof value === 'string' && value && value.length <= 80) return value;
      }
    }
    const resolved = resolveUrl(record.url, opts);
    try {
      const u = new URL(resolved);
      for (const [key, value] of u.searchParams.entries()) {
        if (!value && /^[A-Za-z][A-Za-z0-9_]{1,40}$/.test(key)) return key;
      }
      for (const key of DISCRIMINATOR_KEYS) {
        const value = u.searchParams.get(key);
        if (value) return value;
      }
    } catch (e) { /* 相对 URL 无 query 时忽略 */ }
    return '';
  }

  function pathTemplate(pathname) {
    return String(pathname || '').split('/').map((segment) => {
      if (/^\d+$/.test(segment)) return '{id}';
      if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(segment)) return '{id}';
      if (/^[0-9a-f]{16,}$/i.test(segment)) return '{id}';
      if (segment.includes('@')) return '{value}';
      return segment;
    }).join('/');
  }

  function collectParams(record, opts) {
    const out = [];
    const resolved = resolveUrl(record.url, opts);
    try {
      const u = new URL(resolved);
      u.searchParams.forEach((value, key) => {
        if (!IGNORED_PARAM_KEYS.has(key.toLowerCase())) {
          out.push({ name: key, in: 'query', value });
        }
      });
    } catch (e) { /* 忽略非法 URL */ }
    function walk(prefix, value) {
      if (!prefix) return;
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        for (const [key, child] of Object.entries(value)) walk(prefix + '.' + key, child);
      } else {
        out.push({
          name: prefix,
          in: 'body',
          value: value == null ? '' : (typeof value === 'object' ? JSON.stringify(value) : String(value)),
        });
      }
    }
    const obj = bodyObject(record);
    if (obj) for (const [key, value] of Object.entries(obj)) walk(key, value);
    return out;
  }

  function analyzeParams(records, opts) {
    const total = (records || []).length;
    const operation = total ? extractOperation(records[0], opts) : '';
    const map = new Map();
    for (const record of records || []) {
      const seen = new Set();
      for (const param of collectParams(record, opts)) {
        if (param.in === 'query' && !param.value && param.name === operation) continue;
        const key = param.in + ':' + param.name;
        if (seen.has(key)) continue;
        seen.add(key);
        if (!map.has(key)) {
          map.set(key, { name: param.name, in: param.in, present: 0, values: new Set() });
        }
        const info = map.get(key);
        info.present++;
        if (param.value !== '') info.values.add(param.value);
      }
    }
    return [...map.values()].map((info) => {
      const values = [...info.values];
      const isOperation = DISCRIMINATOR_KEYS.includes(info.name.toLowerCase())
        && values.indexOf(operation) !== -1;
      let role;
      if (isOperation) role = 'discriminator';
      else if (total < 2) role = 'observed';
      else if (info.present < total) role = 'optional';
      else if (values.length === 0) role = 'empty';
      else if (values.length === 1) role = 'fixed';
      else role = 'variable';
      return {
        name: info.name,
        in: info.in,
        role,
        required: info.present === total,
        present: info.present,
        total,
        values: values.slice(0, 8),
      };
    }).sort((a, b) => a.in.localeCompare(b.in) || a.name.localeCompare(b.name));
  }

  function describeParams(list) {
    const labels = {
      discriminator: '操作标识', fixed: '固定值', optional: '可选',
      variable: '多变', observed: '仅一次采样', empty: '空值',
    };
    return (list || []).map((p) => {
      let detail = '';
      if (p.role === 'fixed' && p.values.length) detail = '=' + p.values[0];
      else if ((p.role === 'discriminator' || p.role === 'variable') && p.values.length) {
        detail = '=[' + p.values.slice(0, 5).join(',') + ']';
      }
      const count = p.required ? '' : `,出现${p.present}/${p.total}`;
      return `${p.in === 'query' ? '?' : ''}${p.name}(${labels[p.role] || p.role}${count}${detail})`;
    }).join(', ');
  }

  function endpointKey(record, opts) {
    const resolved = resolveUrl(record.url, opts);
    const method = String(record.method || 'GET').toUpperCase();
    try {
      const u = new URL(resolved);
      return [method, u.protocol + '//' + u.host + pathTemplate(u.pathname)].join('|');
    } catch (e) {
      return [method, resolved.split('?')[0]].join('|');
    }
  }

  function groupByEndpoint(records, opts) {
    const groups = new Map();
    for (const r of records || []) {
      const key = endpointKey(r, opts);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(r);
    }
    return [...groups.values()];
  }

  api.converters = {
    pickHeaders, headerValue, isMultipart, buildUrlObject, resolveUrl, urlLabel,
    endpointKey, groupByEndpoint, buildPostmanResponse,
    extractOperation, pathTemplate, collectParams, analyzeParams, describeParams,
    toPostmanCollection, toPostmanItem, toCurl, toCurlAll,
    HOP_HEADERS, SECRET_HEADERS, BODYLESS_METHODS, CURL_FORMATS,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : self);

(function (root) {
  'use strict';

  const api = root.APICap || (root.APICap = {});
  const MAX_BODY_CHARS = 200 * 1024;

  function uid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'r' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function truncateText(text, max) {
    if (text == null) return '';
    const limit = max || MAX_BODY_CHARS;
    const s = String(text);
    return s.length > limit ? s.slice(0, limit) + '\n…（已截断）' : s;
  }

  function normalizeResourceType(type, mime) {
    const t = String(type || '').toLowerCase();
    if (t === 'xhr' || t === 'fetch') return t;
    if (['script', 'stylesheet', 'image', 'font', 'media', 'document'].includes(t)) return t;
    const m = String(mime || '').toLowerCase();
    if (m.includes('json') || m.includes('xml')) return 'xhr';
    if (m.includes('javascript')) return 'script';
    if (m.includes('css')) return 'stylesheet';
    if (m.includes('html')) return 'document';
    if (m.includes('image')) return 'image';
    if (m.includes('font')) return 'font';
    if (m.includes('audio') || m.includes('video')) return 'media';
    return 'other';
  }

  function normalizeHeaders(list) {
    if (!Array.isArray(list)) return [];
    const out = [];
    for (const h of list) {
      if (!h || h.name == null) continue;
      out.push({ name: String(h.name), value: h.value == null ? '' : String(h.value) });
    }
    return out;
  }

  function bodyFromPostData(postData) {
    if (!postData) return { kind: 'none' };
    if (Array.isArray(postData.params) && postData.params.length) {
      return {
        kind: 'form',
        entries: postData.params.map((p) => ({
          key: String(p.name == null ? p.key : p.name),
          value: String(p.value == null ? '' : p.value),
        })),
      };
    }
    if (postData.text != null && postData.text !== '') {
      return { kind: 'raw', text: String(postData.text) };
    }
    return { kind: 'none' };
  }

  // HAR 条目（chrome.devtools.network.onRequestFinished）-> 统一记录
  function normalizeHAR(entry, options) {
    const o = options || {};
    const req = entry.request || {};
    const res = entry.response || {};
    const mime = (res.content && res.content.mimeType) || '';
    const startedAt = Date.parse(entry.startedDateTime) || Date.now();
    const status = res.status != null ? res.status : null;
    const content = o.bodyContent != null
      ? o.bodyContent
      : (res.content && res.content.text) || '';
    return {
      id: uid(),
      source: 'extension',
      method: String(req.method || 'GET').toUpperCase(),
      url: String(req.url || ''),
      resourceType: normalizeResourceType(entry._resourceType, mime),
      requestHeaders: normalizeHeaders(req.headers),
      requestBody: bodyFromPostData(req.postData),
      status,
      statusText: res.statusText || '',
      responseHeaders: normalizeHeaders(res.headers),
      responseBody: truncateText(content),
      startedAt,
      duration: typeof entry.time === 'number' ? entry.time : null,
      error: entry.error || null,
      metaOnly: false,
      duplicateCount: 1,
      lastSeenAt: startedAt,
      lastStatus: status,
      encoding: o.encoding || null,
    };
  }

  // 油猴/ScriptCat 抓取结果 -> 统一记录
  function normalizeUserscript(raw, options) {
    const o = options || {};
    const startedAt = raw.startedAt || Date.now();
    return {
      id: raw.id || uid(),
      source: 'userscript',
      method: String(raw.method || 'GET').toUpperCase(),
      url: String(raw.url || ''),
      resourceType: normalizeResourceType(raw.resourceType, raw.mime),
      requestHeaders: normalizeHeaders(raw.requestHeaders),
      requestBody: raw.requestBody || { kind: 'none' },
      status: raw.status != null ? raw.status : null,
      statusText: raw.statusText || '',
      responseHeaders: normalizeHeaders(raw.responseHeaders),
      responseBody: truncateText(raw.responseBody),
      startedAt,
      duration: raw.duration != null ? raw.duration : null,
      error: raw.error || null,
      metaOnly: !!raw.metaOnly,
      duplicateCount: 1,
      lastSeenAt: startedAt,
      lastStatus: raw.status != null ? raw.status : null,
      encoding: o.encoding || null,
    };
  }

  const MULTI_SUFFIXES = new Set([
    'co.uk', 'org.uk', 'ac.uk', 'gov.uk',
    'com.cn', 'net.cn', 'org.cn', 'gov.cn', 'edu.cn',
    'co.jp', 'ne.jp', 'or.jp', 'co.kr', 'com.au', 'net.au',
    'org.au', 'co.nz', 'com.br', 'com.tw', 'org.tw', 'com.hk', 'com.sg',
  ]);

  function mainDomain(host) {
    const h = String(host || '').toLowerCase();
    if (!h) return '';
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) return h;
    const parts = h.split('.').filter(Boolean);
    if (parts.length <= 2) return h;
    const last2 = parts.slice(-2).join('.');
    return parts.slice(-(MULTI_SUFFIXES.has(last2) ? 3 : 2)).join('.');
  }

  function extractDomains(records, opts) {
    const byMain = !!(opts && opts.main);
    const domains = new Set();
    for (const r of records || []) {
      try {
        const host = new URL(r.url).hostname;
        const value = byMain ? mainDomain(host) : host;
        if (value) domains.add(value);
      } catch (e) { /* 非法 URL 忽略 */ }
    }
    return [...domains].sort();
  }

  function filterRecords(records, opts) {
    const o = opts || {};
    const domains = o.domains instanceof Set
      ? o.domains
      : new Set(o.domains || []);
    const kw = String(o.urlContains || '').toLowerCase().trim();
    const includeStatic = !!o.includeStatic;
    return (records || []).filter((r) => {
      if (!includeStatic && r.resourceType !== 'xhr' && r.resourceType !== 'fetch') return false;
      if (domains.size) {
        let host = '';
        try { host = new URL(r.url).hostname; } catch (e) { /* 非法 URL */ }
        const key = o.domainMode === 'main' ? mainDomain(host) : host;
        if (!domains.has(key)) return false;
      }
      if (kw && String(r.url).toLowerCase().indexOf(kw) === -1) return false;
      return true;
    });
  }

  function summarize(records) {
    let total = 0;
    for (const r of records || []) total += r.duplicateCount || 1;
    return { unique: (records || []).length, merged: total - (records || []).length, total };
  }

  api.model = {
    uid, truncateText, normalizeResourceType, normalizeHeaders, bodyFromPostData,
    normalizeHAR, normalizeUserscript, mainDomain, extractDomains, filterRecords, summarize,
    MAX_BODY_CHARS,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : self);

(function (root) {
  'use strict';

  const api = root.APICap || (root.APICap = {});
  const converters = api.converters;

  const DEFAULT_IGNORE_PARAMS = new Set([
    '_', '_t', '_ts', 'timestamp', 'nonce', 'cachebust', 'cache_bust',
  ]);
  const VOLATILE_HEADERS = new Set([
    'x-request-id', 'request-id', 'x-correlation-id',
    'traceparent', 'tracestate', 'x-trace-id', 'x-b3-traceid', 'x-b3-spanid',
    'x-csrf-token', 'x-xsrf-token', 'x-nonce', 'x-timestamp',
  ]);

  function ignoreSet(value) {
    const out = new Set(DEFAULT_IGNORE_PARAMS);
    const items = Array.isArray(value)
      ? value
      : typeof value === 'string' ? value.split(/[,\s]+/) : [];
    for (const item of items) {
      const key = String(item || '').trim().toLowerCase();
      if (key) out.add(key);
    }
    return out;
  }

  function stableStringify(value) {
    if (value === null || typeof value !== 'object') {
      const s = JSON.stringify(value);
      return s === undefined ? 'null' : s;
    }
    if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
    const keys = Object.keys(value).sort();
    return '{' + keys.map((k) => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}';
  }

  function normalizeUrl(urlStr, ignored) {
    const s = String(urlStr || '').trim();
    try {
      const u = new URL(s);
      const ignore = ignored || ignoreSet();
      const pairs = [];
      u.searchParams.forEach((v, k) => {
        if (!ignore.has(k.toLowerCase())) pairs.push([k, v]);
      });
      pairs.sort((a, b) => {
        if (a[0] === b[0]) return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
        return a[0] < b[0] ? -1 : 1;
      });
      const query = pairs.length
        ? '?' + pairs.map((p) => encodeURIComponent(p[0]) + '=' + encodeURIComponent(p[1])).join('&')
        : '';
      return u.protocol + '//' + u.host + u.pathname + query;
    } catch (e) {
      return s;
    }
  }

  function normalizeBody(body) {
    if (!body) return '';
    if (body.kind === 'raw') {
      const text = String(body.text || '').trim();
      if (!text) return '';
      try {
        return 'json:' + stableStringify(JSON.parse(text));
      } catch (e) {
        return 'raw:' + text;
      }
    }
    if (body.kind === 'form') {
      const entries = (body.entries || [])
        .map((e) => [String(e.key), String(e.value)])
        .sort((a, b) => {
          if (a[0] === b[0]) return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
          return a[0] < b[0] ? -1 : 1;
        });
      return 'form:' + JSON.stringify(entries);
    }
    return '';
  }

  function normalizeHeaders(headers) {
    const picked = converters.pickHeaders(headers || [], { stripSecrets: true });
    return picked
      .filter((h) => !VOLATILE_HEADERS.has(String(h.key).toLowerCase()))
      .map((h) => [String(h.key).toLowerCase(), String(h.value).trim()])
      .sort((a, b) => {
        if (a[0] === b[0]) return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
        return a[0] < b[0] ? -1 : 1;
      });
  }

  // 判定「完全相同请求」的指纹：方法 + 规范化 URL + payload + 语义头
  function fingerprint(record, opts) {
    const o = opts || {};
    const headers = (record && (record.requestHeaders || record.headers)) || [];
    const body = (record && (record.requestBody || record.body)) || null;
    return JSON.stringify([
      String((record && record.method) || 'GET').toUpperCase(),
      normalizeUrl(record && record.url, ignoreSet(o.ignoreParams)),
      normalizeBody(body),
      normalizeHeaders(headers),
    ]);
  }

  api.dedupe = {
    fingerprint, normalizeUrl, normalizeBody, normalizeHeaders,
    stableStringify, ignoreSet, DEFAULT_IGNORE_PARAMS, VOLATILE_HEADERS,
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : self);

(function (root) {
  'use strict';

  const api = root.APICap || (root.APICap = {});
  const dedupe = api.dedupe;
  const model = api.model;

  const DEFAULT_SETTINGS = {
    dedupe: true,
    ignoreParams: '',
    domainMode: 'main',
    groupByEndpoint: true,
    includeStatic: false,
    includeSecrets: false,
    format: 'postman',
    curlFormat: 'bash',
    domains: [],
  };

  function createStore(options) {
    const o = options || {};
    const max = o.max || 1000;
    const settings = Object.assign({}, DEFAULT_SETTINGS, o.settings || {});
    const records = [];
    const index = new Map();
    const fpById = new Map();
    const listeners = new Set();

    function emit(info) {
      for (const fn of listeners) {
        try { fn(info || {}); } catch (e) { /* 单个订阅者异常不影响存储 */ }
      }
    }

    function rebuildIndex() {
      index.clear();
      fpById.clear();
      if (settings.dedupe === false) return;
      for (const rec of records) {
        const fp = dedupe.fingerprint(rec, { ignoreParams: settings.ignoreParams });
        index.set(fp, rec);
        fpById.set(rec.id, fp);
      }
    }

    function add(record) {
      if (!record || !record.url) return { added: false, duplicate: false, record: null };
      const now = Date.now();
      if (!record.id) record.id = model.uid();
      if (record.startedAt == null) record.startedAt = now;
      record.duplicateCount = record.duplicateCount || 1;
      record.lastSeenAt = record.lastSeenAt || record.startedAt;
      if (record.lastStatus == null) {
        record.lastStatus = record.status != null ? record.status : null;
      }

      if (settings.dedupe !== false) {
        const fp = dedupe.fingerprint(record, { ignoreParams: settings.ignoreParams });
        const prev = index.get(fp);
        if (prev) {
          prev.duplicateCount = (prev.duplicateCount || 1) + 1;
          prev.lastSeenAt = record.startedAt;
          if (record.status != null) prev.lastStatus = record.status;
          emit({ reason: 'duplicate', record: prev });
          return { added: false, duplicate: true, record: prev };
        }
        index.set(fp, record);
        fpById.set(record.id, fp);
      }

      records.push(record);
      if (records.length > max) {
        const removed = records.shift();
        if (removed) {
          const fp = fpById.get(removed.id);
          if (fp) index.delete(fp);
          fpById.delete(removed.id);
        }
      }
      emit({ reason: 'add', record });
      return { added: true, duplicate: false, record };
    }

    function setRecords(list) {
      records.length = 0;
      for (const r of list || []) records.push(r);
      rebuildIndex();
      emit({ reason: 'reset' });
    }

    function clear() {
      records.length = 0;
      index.clear();
      fpById.clear();
      emit({ reason: 'clear' });
    }

    function getRecords() { return records; }

    function getSettings() { return settings; }

    function setSetting(key, value) {
      settings[key] = value;
      if (key === 'dedupe' || key === 'ignoreParams') rebuildIndex();
      emit({ reason: 'settings', key, value });
    }

    function stats() {
      let total = 0;
      for (const r of records) total += r.duplicateCount || 1;
      return { unique: records.length, merged: total - records.length, total };
    }

    function subscribe(fn) {
      listeners.add(fn);
      return function unsubscribe() { listeners.delete(fn); };
    }

    return {
      records, add, setRecords, clear, getRecords, getSettings, setSetting,
      stats, subscribe, rebuildIndex,
    };
  }

  api.store = { createStore, DEFAULT_SETTINGS };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : self);

(function (root) {
  'use strict';

  const api = root.APICap || (root.APICap = {});
  const converters = api.converters;

  function includesSecrets(opts) {
    const o = opts || {};
    return o.includeSecrets === true || o.stripSecrets === false;
  }

  function headerPairs(headers, keepSecrets) {
    return converters.pickHeaders(headers || [], { stripSecrets: !keepSecrets })
      .map((h) => ({ name: h.key, value: h.value }));
  }

  function bodyToHar(record) {
    const body = record.requestBody || record.body;
    if (!body || body.kind === 'none') return undefined;
    const mime = converters.headerValue(record.requestHeaders || record.headers || [], 'content-type')
      || 'application/octet-stream';
    if (body.kind === 'form') {
      return {
        mimeType: 'application/x-www-form-urlencoded',
        params: body.entries.map((e) => ({
          name: e.key, value: e.value, fileName: null, contentType: null,
        })),
      };
    }
    return { mimeType: mime, text: String(body.text || '') };
  }

  function toHarCollection(records, opts) {
    const keepSecrets = includesSecrets(opts);
    return {
      log: {
        version: '1.2',
        creator: { name: 'API Capture Toolkit', version: '1.0.1' },
        entries: (records || []).map((r) => ({
          startedDateTime: new Date(r.startedAt || Date.now()).toISOString(),
          time: r.duration || 0,
          _resourceType: r.resourceType || 'other',
          request: {
            method: r.method,
            url: r.url,
            httpVersion: 'HTTP/1.1',
            headers: headerPairs(r.requestHeaders || r.headers, keepSecrets),
            queryString: [],
            postData: bodyToHar(r),
            headersSize: -1,
            bodySize: -1,
          },
          response: {
            status: r.status == null ? 0 : r.status,
            statusText: r.statusText || '',
            httpVersion: 'HTTP/1.1',
            headers: headerPairs(r.responseHeaders || [], keepSecrets),
            content: {
              size: (r.responseBody || '').length,
              mimeType: '',
              text: r.responseBody || '',
            },
            headersSize: -1,
            bodySize: -1,
          },
          cache: {},
          timings: { send: 0, wait: r.duration || 0, receive: 0 },
          apicap: {
            source: r.source || '',
            duplicateCount: r.duplicateCount || 1,
            lastSeenAt: r.lastSeenAt || null,
          },
        })),
      },
    };
  }

  function makeFilename(ext, date) {
    const d = date || new Date();
    const p = (n) => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}` +
      `-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
    return `apicap-${stamp}.${ext}`;
  }

  const formats = {
    postman: {
      id: 'postman',
      label: 'Postman v2.1',
      ext: 'json',
      mime: 'application/json',
      convert(records, opts) {
        const options = Object.assign({}, opts, {
          name: (opts && opts.name) || `API Capture ${new Date().toLocaleString('zh-CN')}`,
        });
        const groups = options.groupByEndpoint === false
          ? (records || []).map((r) => [r])
          : converters.groupByEndpoint(records, options);
        const items = groups.map((group) => {
          const item = converters.toPostmanItem(group[0], options);
          const operation = converters.extractOperation(group[0], options);
          const params = converters.analyzeParams(group, options);
          item.apicap = { operation, sampleCount: group.length, params };
          const notes = [];
          if (group.length > 1) notes.push(`同一接口合并 ${group.length} 次抓取`);
          if (params.length) notes.push('参数: ' + converters.describeParams(params));
          if (notes.length) {
            item.request.description = item.request.description
              ? item.request.description + ' | ' + notes.join(' | ')
              : notes.join(' | ');
          }
          const examples = [];
          for (const record of group) {
            const example = converters.buildPostmanResponse(
              record,
              options,
              converters.toPostmanItem(record, options).request
            );
            if (example) examples.push(example);
          }
          if (examples.length) item.response = examples;
          return item;
        });
        return JSON.stringify({
          info: {
            name: options.name,
            schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
          },
          item: items,
        }, null, 2);
      },
    },
    har: {
      id: 'har',
      label: 'HAR 1.2',
      ext: 'har',
      mime: 'application/json',
      convert(records, opts) {
        return JSON.stringify(toHarCollection(records, opts), null, 2);
      },
    },
    raw: {
      id: 'raw',
      label: '原始记录 JSON',
      ext: 'json',
      mime: 'application/json',
      convert(records, opts) {
        const keepSecrets = includesSecrets(opts);
        const list = (records || []).map((r) => Object.assign({}, r, {
          requestHeaders: headerPairs(r.requestHeaders || r.headers, keepSecrets),
        }));
        return JSON.stringify(list, null, 2);
      },
    },
    curl: {
      id: 'curl',
      label: 'cURL 命令',
      ext: 'txt',
      mime: 'text/plain',
      convert(records, opts) {
        const o = opts || {};
        return converters.toCurlAll(records, {
          format: o.curlFormat || 'bash',
          includeSecrets: o.includeSecrets === true,
          stripSecrets: o.stripSecrets,
        });
      },
    },
  };

  function exportSnapshot(records, opts) {
    const o = opts || {};
    const format = formats[o.format] || formats.postman;
    return {
      format: format.id,
      filename: makeFilename(format.ext),
      mime: format.mime,
      text: format.convert(records, o),
    };
  }

  api.formats = { formats, exportSnapshot, toHarCollection, makeFilename };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : self);

(function (root) {
  'use strict';

  const api = root.APICap || (root.APICap = {});
  const model = api.model;
  const formats = api.formats;
  const converters = api.converters;

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    attrs = attrs || {};
    for (const key of Object.keys(attrs)) {
      const value = attrs[key];
      if (value == null || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'checked') node.checked = !!value;
      else if (key === 'disabled') node.disabled = !!value;
      else if (key in node && key !== 'list') node[key] = value;
      else node.setAttribute(key, value);
    }
    if (children) {
      const list = Array.isArray(children) ? children : [children];
      for (const child of list) {
        if (child == null) continue;
        node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
      }
    }
    return node;
  }

  function defaultDownload(text, filename, mime) {
    const blob = new Blob([text], { type: mime || 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = el('a', { href: url, download: filename });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function defaultClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    const ta = el('textarea', { value: text });
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* 忽略 */ }
    ta.remove();
    return Promise.resolve();
  }

  function formatText(text) {
    let s = text == null ? '' : String(text);
    if (!s) return '（空）';
    try { s = JSON.stringify(JSON.parse(s), null, 2); } catch (e) { /* 非 JSON 原样显示 */ }
    return model.truncateText(s, 50000);
  }

  function headersText(list) {
    if (!list || !list.length) return '（无）';
    return list.map((h) => h.name + ': ' + h.value).join('\n');
  }

  function bodyText(body) {
    if (!body || body.kind === 'none') return '（无）';
    if (body.kind === 'form') {
      return (body.entries || []).map((e) => e.key + '=' + e.value).join('\n') || '（空）';
    }
    return body.text || '';
  }

  function timeText(ts) {
    if (!ts) return '-';
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, '0');
    return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  function methodClass(method) {
    const key = String(method || '').toLowerCase();
    return ['get', 'post', 'put', 'delete', 'patch', 'head', 'options'].includes(key)
      ? 'apicap-m-' + key : 'apicap-m-other';
  }

  function statusClass(status) {
    if (status == null) return '';
    if (status >= 500) return 'apicap-s-error';
    if (status >= 400) return 'apicap-s-warn';
    return 'apicap-s-ok';
  }

  function mountUI(options) {
    const opts = options || {};
    const host = opts.root || document.body;
    const store = opts.store;
    const pf = opts.platform || {};
    const download = typeof pf.download === 'function' ? pf.download : defaultDownload;
    const clipboard = typeof pf.clipboard === 'function' ? pf.clipboard : defaultClipboard;
    const canToggle = typeof pf.toggleCapture === 'function';

    const deselected = new Set();
    const selectedDomains = new Set();
    let activeId = null;
    let activeTab = 'general';
    let domainMenuOpen = false;
    let domainSignature = '';
    let toastTimer = null;
    let raf = null;

    const container = el('div', { class: 'apicap-root' });

    // ---- 工具栏 ----
    const toolbar = el('div', { class: 'apicap-toolbar' });
    const row1 = el('div', { class: 'apicap-row' });
    const statusDot = el('span', { class: 'apicap-dot' });
    const statusText = el('span', { class: 'apicap-status', text: '监听中' });
    const captureBtn = canToggle
      ? el('button', { class: 'apicap-btn apicap-btn-primary', type: 'button', text: '暂停监听' })
      : null;
    row1.append(statusDot, statusText);
    if (captureBtn) row1.appendChild(captureBtn);
    row1.appendChild(el('span', { class: 'apicap-spacer' }));

    const domainButton = el('button', {
      class: 'apicap-btn', type: 'button', text: '域名: 全部',
    });
    const domainMenu = el('div', { class: 'apicap-domain-menu apicap-hidden' });
    const domainTools = el('div', { class: 'apicap-domain-tools' });
    const modeMainBtn = el('button', { class: 'apicap-mode-btn', type: 'button', text: '主域名' });
    const modeHostBtn = el('button', { class: 'apicap-mode-btn', type: 'button', text: '完整域名' });
    const domainAllBtn = el('button', { class: 'apicap-link', type: 'button', text: '全选' });
    const domainNoneBtn = el('button', { class: 'apicap-link', type: 'button', text: '清空' });
    const domainList = el('div', { class: 'apicap-domain-list' });
    domainTools.append(modeMainBtn, modeHostBtn, el('span', { class: 'apicap-spacer' }), domainAllBtn, domainNoneBtn);
    domainMenu.append(domainTools, domainList);
    const domainWrap = el('div', { class: 'apicap-domain-wrap' }, [domainButton, domainMenu]);
    row1.appendChild(domainWrap);

    const urlInput = el('input', {
      class: 'apicap-input', type: 'text', placeholder: 'URL 关键字', title: '按 URL 关键字过滤',
    });
    row1.appendChild(urlInput);

    const staticCb = el('input', { type: 'checkbox', id: 'apicap-static' });
    const secretsCb = el('input', { type: 'checkbox', id: 'apicap-secrets' });
    const dedupeCb = el('input', { type: 'checkbox', id: 'apicap-dedupe' });
    row1.append(
      el('label', { class: 'apicap-check', for: 'apicap-static' }, [staticCb, '含静态资源']),
      el('label', { class: 'apicap-check', for: 'apicap-secrets' }, [secretsCb, '携带 Cookie/Auth']),
      el('label', { class: 'apicap-check', for: 'apicap-dedupe' }, [dedupeCb, '去重'])
    );

    const row2 = el('div', { class: 'apicap-row' });
    const groupCb = el('input', { type: 'checkbox', id: 'apicap-group' });
    row2.appendChild(el('label', { class: 'apicap-check', for: 'apicap-group' }, [groupCb, '按接口合并']));
    const formatSelect = el('select', { class: 'apicap-select', title: '导出格式' });
    for (const key of Object.keys(formats.formats)) {
      formatSelect.appendChild(el('option', { value: key, text: formats.formats[key].label }));
    }
    const exportBtn = el('button', {
      class: 'apicap-btn apicap-btn-primary', type: 'button', text: '导出',
    });
    const curlSelect = el('select', { class: 'apicap-select apicap-select-sm', title: 'cURL 终端格式' });
    for (const [value, label] of [['bash', 'bash'], ['cmd', 'cmd'], ['powershell', 'PowerShell']]) {
      curlSelect.appendChild(el('option', { value, text: label }));
    }
    const copyCurlBtn = el('button', { class: 'apicap-btn', type: 'button', text: '复制 cURL' });
    const clearBtn = el('button', { class: 'apicap-btn apicap-btn-danger', type: 'button', text: '清空' });
    const statsSpan = el('span', { class: 'apicap-stats' });
    row2.append(formatSelect, exportBtn, curlSelect, copyCurlBtn, el('span', { class: 'apicap-spacer' }), statsSpan, clearBtn);
    toolbar.append(row1, row2);

    // ---- 表格 ----
    const allCb = el('input', { type: 'checkbox', class: 'apicap-all-check', title: '全选当前视图' });
    const thead = el('thead', {}, el('tr', {}, [
      el('th', { class: 'apicap-col-check' }, allCb),
      el('th', { class: 'apicap-col-method', text: '方法' }),
      el('th', { text: 'URL' }),
      el('th', { class: 'apicap-col-status', text: '状态' }),
      el('th', { class: 'apicap-col-time', text: '时间' }),
      el('th', { class: 'apicap-col-dup', text: '重复' }),
    ]));
    const tbody = el('tbody');
    const table = el('table', { class: 'apicap-table' }, [thead, tbody]);
    const tableWrap = el('div', { class: 'apicap-table-wrap' }, table);

    // ---- 详情侧栏 ----
    const detailTitle = el('strong', { class: 'apicap-detail-title', text: '请求详情' });
    const copyOneBtn = el('button', { class: 'apicap-btn apicap-btn-sm', type: 'button', text: '复制 cURL' });
    const copyJsonBtn = el('button', { class: 'apicap-btn apicap-btn-sm', type: 'button', text: '复制 JSON' });
    const closeBtn = el('button', { class: 'apicap-close', type: 'button', text: '×' });
    const detailsHead = el('div', { class: 'apicap-details-head' },
      [detailTitle, el('span', { class: 'apicap-spacer' }), copyOneBtn, copyJsonBtn, closeBtn]);

    const tabsBar = el('div', { class: 'apicap-tabs' });
    const tabDefs = [
      ['general', '概览'], ['reqHeaders', '请求头'], ['payload', 'Payload'],
      ['resHeaders', '响应头'], ['response', '响应体'],
    ];
    const tabButtons = {};
    const tabPanels = {};
    for (const [key, label] of tabDefs) {
      const btn = el('button', {
        class: 'apicap-tab' + (key === activeTab ? ' active' : ''),
        type: 'button', text: label,
      });
      tabButtons[key] = btn;
      tabsBar.appendChild(btn);
      const pre = el('pre', { class: 'apicap-code' });
      const panel = el('div', {
        class: 'apicap-tab-panel' + (key === activeTab ? '' : ' apicap-hidden'),
      }, pre);
      tabPanels[key] = pre;
      btn.addEventListener('click', () => {
        activeTab = key;
        for (const k of Object.keys(tabButtons)) {
          tabButtons[k].classList.toggle('active', k === key);
          tabPanels[k].parentNode.classList.toggle('apicap-hidden', k !== key);
        }
      });
    }

    const details = el('div', { class: 'apicap-details apicap-hidden' }, [
      detailsHead, tabsBar, ...tabDefs.map(([key]) => tabPanels[key].parentNode),
    ]);

    const toast = el('div', { class: 'apicap-toast' });
    container.append(toolbar, tableWrap, details, toast);
    host.appendChild(container);

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
    }

    function visibleRecords() {
      return model.filterRecords(store.getRecords(), {
        domains: new Set(selectedDomains),
        domainMode: store.getSettings().domainMode || 'main',
        urlContains: urlInput.value,
        includeStatic: staticCb.checked,
      });
    }

    function selectedRecords() {
      return visibleRecords().filter((r) => !deselected.has(r.id));
    }

    function persistSettings(patch) {
      for (const key of Object.keys(patch)) store.setSetting(key, patch[key]);
    }

    function currentDomains() {
      return model.extractDomains(store.getRecords(), {
        main: (store.getSettings().domainMode || 'main') === 'main',
      });
    }

    function renderDomainMenu(domains) {
      const signature = domains.join('\u0000') + '|' + [...selectedDomains].sort().join('\u0000');
      if (signature === domainSignature) return;
      domainSignature = signature;
      domainList.innerHTML = '';
      if (!domains.length) {
        domainList.appendChild(el('div', { class: 'apicap-empty-hint', text: '暂无域名' }));
        return;
      }
      for (const domain of domains) {
        const cb = el('input', {
          type: 'checkbox',
          checked: selectedDomains.size === 0 || selectedDomains.has(domain),
        });
        cb.dataset.domain = domain;
        const label = el('label', { class: 'apicap-domain-item' }, [cb, domain]);
        domainList.appendChild(label);
      }
    }

    function syncDomainSelection() {
      const all = currentDomains();
      if (!all.length) {
        selectedDomains.clear();
        return;
      }
      if (selectedDomains.size === all.length) selectedDomains.clear();
      domainSignature = '';
    }

    function showDetails(record) {
      detailTitle.textContent = record.method + ' ' + record.url;
      detailTitle.title = record.url;
      const count = record.duplicateCount || 1;
      tabPanels.general.textContent = [
        'URL: ' + record.url,
        '方法: ' + record.method,
        '类型: ' + (record.resourceType || 'other') + (record.metaOnly ? '（仅元信息）' : ''),
        '状态: ' + (record.lastStatus == null ? '-' : record.lastStatus) + ' ' + (record.statusText || ''),
        '首次抓取: ' + (record.startedAt ? new Date(record.startedAt).toLocaleString('zh-CN') : '-'),
        '最近抓取: ' + (record.lastSeenAt ? new Date(record.lastSeenAt).toLocaleString('zh-CN') : '-'),
        '重复次数: ' + count,
        '耗时: ' + (record.duration == null ? '-' : record.duration + ' ms'),
        record.error ? '错误: ' + record.error : '',
      ].filter(Boolean).join('\n');
      tabPanels.reqHeaders.textContent = headersText(record.requestHeaders);
      tabPanels.payload.textContent = formatText(bodyText(record.requestBody));
      tabPanels.resHeaders.textContent = headersText(record.responseHeaders);
      tabPanels.response.textContent = formatText(record.responseBody);
    }

    function render() {
      const records = store.getRecords();
      const settings = store.getSettings();
      const visible = visibleRecords();
      const capturing = typeof pf.isCapturing === 'function' ? pf.isCapturing() : true;
      statusText.textContent = capturing ? '监听中' : '已暂停';
      statusDot.classList.toggle('paused', !capturing);
      if (captureBtn) captureBtn.textContent = capturing ? '暂停监听' : '开始监听';

      formatSelect.value = settings.format || 'postman';
      curlSelect.value = settings.curlFormat || 'bash';
      secretsCb.checked = !!settings.includeSecrets;
      dedupeCb.checked = settings.dedupe !== false;
      groupCb.checked = settings.groupByEndpoint !== false;
      staticCb.checked = !!settings.includeStatic;

      const mode = store.getSettings().domainMode || 'main';
      modeMainBtn.classList.toggle('active', mode === 'main');
      modeHostBtn.classList.toggle('active', mode !== 'main');
      const domains = currentDomains();
      syncDomainSelection();
      renderDomainMenu(domains);
      domainButton.textContent = (mode === 'main' ? '主域名: ' : '域名: ')
        + (selectedDomains.size ? `${selectedDomains.size} 个` : '全部');
      domainMenu.classList.toggle('apicap-hidden', !domainMenuOpen);

      const frag = document.createDocumentFragment();
      for (const r of visible) {
        const tr = el('tr', { class: r.id === activeId ? 'active' : '' });
        tr.dataset.id = r.id;
        const cb = el('input', { type: 'checkbox', checked: !deselected.has(r.id) });
        cb.className = 'apicap-row-check';
        cb.dataset.id = r.id;
        const status = r.lastStatus == null ? r.status : r.lastStatus;
        const dup = r.duplicateCount || 1;
        tr.append(
          el('td', { class: 'apicap-col-check' }, cb),
          el('td', { class: 'apicap-col-method' }, el('span', {
            class: 'apicap-method ' + methodClass(r.method), text: r.method,
          })),
          el('td', {}, el('span', { class: 'apicap-url', text: r.url, title: r.url })),
          el('td', { class: 'apicap-col-status ' + statusClass(status) },
            el('span', { text: status == null ? '…' : String(status) })),
          el('td', { class: 'apicap-col-time', text: timeText(r.startedAt) }),
          el('td', { class: 'apicap-col-dup' },
            dup > 1 ? el('span', { class: 'apicap-dup', text: '×' + dup }) : '')
        );
        frag.appendChild(tr);
      }
      tbody.innerHTML = '';
      tbody.appendChild(frag);

      const selCount = visible.filter((r) => !deselected.has(r.id)).length;
      allCb.checked = visible.length > 0 && selCount === visible.length;
      allCb.indeterminate = selCount > 0 && selCount < visible.length;
      const stats = store.stats();
      statsSpan.textContent = `唯一 ${stats.unique} / 合并 ${stats.merged} / 共 ${stats.total} 次 · 显示 ${visible.length}`;

      const active = records.find((r) => r.id === activeId);
      details.classList.toggle('apicap-hidden', !active);
      if (active) showDetails(active);
    }

    function scheduleRender() {
      if (raf) return;
      const run = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : setTimeout;
      raf = run(() => { raf = null; render(); });
    }

    // ---- 事件 ----
    if (captureBtn) captureBtn.addEventListener('click', () => {
      pf.toggleCapture();
      render();
    });

    domainButton.addEventListener('click', () => {
      domainMenuOpen = !domainMenuOpen;
      render();
    });
    function setDomainMode(mode) {
      if ((store.getSettings().domainMode || 'main') === mode) return;
      selectedDomains.clear();
      persistSettings({ domainMode: mode, domains: [] });
      render();
    }
    modeMainBtn.addEventListener('click', () => setDomainMode('main'));
    modeHostBtn.addEventListener('click', () => setDomainMode('host'));
    document.addEventListener('click', (e) => {
      if (!domainMenuOpen) return;
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
      if (path.indexOf(domainWrap) === -1) {
        domainMenuOpen = false;
        render();
      }
    });
    domainAllBtn.addEventListener('click', () => {
      selectedDomains.clear();
      persistSettings({ domains: [] });
      render();
    });
    domainNoneBtn.addEventListener('click', () => {
      selectedDomains.clear();
      for (const d of currentDomains()) selectedDomains.add(d);
      persistSettings({ domains: [...selectedDomains] });
      render();
    });
    domainList.addEventListener('change', (e) => {
      const cb = e.target;
      if (!cb || !cb.dataset.domain) return;
      const domain = cb.dataset.domain;
      if (selectedDomains.size === 0) {
        for (const d of currentDomains()) selectedDomains.add(d);
      }
      if (cb.checked) selectedDomains.add(domain);
      else selectedDomains.delete(domain);
      syncDomainSelection();
      persistSettings({ domains: [...selectedDomains] });
      render();
    });

    urlInput.addEventListener('input', scheduleRender);
    staticCb.addEventListener('change', () => {
      persistSettings({ includeStatic: staticCb.checked });
      scheduleRender();
    });
    secretsCb.addEventListener('change', () => {
      persistSettings({ includeSecrets: secretsCb.checked });
      scheduleRender();
    });
    dedupeCb.addEventListener('change', () => {
      persistSettings({ dedupe: dedupeCb.checked });
      scheduleRender();
    });
    groupCb.addEventListener('change', () => persistSettings({ groupByEndpoint: groupCb.checked }));
    formatSelect.addEventListener('change', () => persistSettings({ format: formatSelect.value }));
    curlSelect.addEventListener('change', () => persistSettings({ curlFormat: curlSelect.value }));

    allCb.addEventListener('change', () => {
      const visible = visibleRecords();
      for (const r of visible) {
        if (allCb.checked) deselected.delete(r.id);
        else deselected.add(r.id);
      }
      render();
    });
    tbody.addEventListener('change', (e) => {
      const cb = e.target;
      if (!cb || !cb.classList.contains('apicap-row-check')) return;
      if (cb.checked) deselected.delete(cb.dataset.id);
      else deselected.add(cb.dataset.id);
      render();
    });
    tbody.addEventListener('click', (e) => {
      if (e.target.closest('input')) return;
      const tr = e.target.closest('tr');
      if (!tr) return;
      activeId = tr.dataset.id;
      render();
    });

    exportBtn.addEventListener('click', () => {
      const selected = selectedRecords();
      if (!selected.length) return showToast('没有选中的请求');
      const out = formats.exportSnapshot(selected, {
        format: formatSelect.value,
        includeSecrets: secretsCb.checked,
        curlFormat: curlSelect.value,
        groupByEndpoint: groupCb.checked,
        base: window.location.href,
        name: 'API Capture',
      });
      download(out.text, out.filename, out.mime);
      showToast(`已导出 ${selected.length} 条 · ${formats.formats[out.format].label}`);
    });

    function copyCurlFor(list) {
      if (!list.length) return showToast('没有选中的请求');
      const text = converters.toCurlAll(list, {
        format: curlSelect.value,
        includeSecrets: secretsCb.checked,
      });
      Promise.resolve(clipboard(text)).then(
        () => showToast(`已复制 ${list.length} 条 cURL`),
        () => showToast('复制失败，请检查剪贴板权限')
      );
    }
    copyCurlBtn.addEventListener('click', () => copyCurlFor(selectedRecords()));
    copyOneBtn.addEventListener('click', () => {
      const active = store.getRecords().find((r) => r.id === activeId);
      if (active) copyCurlFor([active]);
    });
    copyJsonBtn.addEventListener('click', () => {
      const active = store.getRecords().find((r) => r.id === activeId);
      if (!active) return;
      Promise.resolve(clipboard(JSON.stringify(active, null, 2))).then(
        () => showToast('已复制原始 JSON'),
        () => showToast('复制失败，请检查剪贴板权限')
      );
    });
    closeBtn.addEventListener('click', () => {
      activeId = null;
      render();
    });
    clearBtn.addEventListener('click', () => {
      if (!store.getRecords().length) return;
      if (!window.confirm('清空全部抓取记录？')) return;
      deselected.clear();
      selectedDomains.clear();
      activeId = null;
      domainSignature = '';
      store.clear();
      render();
    });

    store.subscribe(scheduleRender);
    render();
    return { render, container };
  }

  api.ui = { mountUI };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : self);

(function () {
  'use strict';

  const api = (typeof APICap !== 'undefined' && APICap) || globalThis.APICap;
  if (!api) return;
  const model = api.model;
  const storeMod = api.store;
  const ui = api.ui;
  const page = (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window;

  // 只注入顶层页面：iframe 不各建一个面板；油猴/ScriptCat 重复安装也只保留一个实例。
  if (page !== page.top) return;
  if (page.__APICAP_SCRIPT_ACTIVE__) return;
  page.__APICAP_SCRIPT_ACTIVE__ = true;

  function gmGet(key, fallback) {
    try {
      if (typeof GM_getValue === 'function') {
        const value = GM_getValue('apicap.' + key, undefined);
        return value === undefined ? fallback : value;
      }
    } catch (e) { /* 回退到 localStorage */ }
    try {
      const raw = localStorage.getItem('apicap.' + key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch (e2) {
      return fallback;
    }
  }

  function gmSet(key, value) {
    try {
      if (typeof GM_setValue === 'function') {
        GM_setValue('apicap.' + key, value);
        return;
      }
    } catch (e) { /* 回退到 localStorage */ }
    try { localStorage.setItem('apicap.' + key, JSON.stringify(value)); } catch (e2) { /* 忽略 */ }
  }

  function gmClipboard(text) {
    try {
      if (typeof GM_setClipboard === 'function') {
        GM_setClipboard(text);
        return Promise.resolve();
      }
    } catch (e) { /* 回退到 navigator.clipboard */ }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('剪贴板不可用'));
  }

  function toHeaderArray(source) {
    if (!source) return [];
    if (Array.isArray(source)) {
      return source
        .map((h) => Array.isArray(h)
          ? { name: String(h[0]), value: String(h[1] == null ? '' : h[1]) }
          : { name: String(h.name == null ? h.key : h.name), value: String(h.value == null ? '' : h.value) })
        .filter((h) => !!h.name);
    }
    if (typeof source.forEach === 'function') {
      const out = [];
      source.forEach((value, key) => out.push({ name: String(key), value: String(value) }));
      return out;
    }
    if (typeof source === 'object') {
      return Object.keys(source).map((k) => ({ name: k, value: String(source[k]) }));
    }
    return [];
  }

  function bodyToCapture(body) {
    if (body == null) return { kind: 'none' };
    if (typeof body === 'string') return { kind: 'raw', text: body };
    if (typeof body.forEach === 'function' && typeof body.entries === 'function') {
      const entries = [];
      body.forEach((value, key) => entries.push({ key: String(key), value: String(value) }));
      return { kind: 'form', entries };
    }
    return { kind: 'raw', text: String(body) };
  }

  function parseHeaderString(text) {
    const out = [];
    for (const line of String(text || '').split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx > 0) out.push({ name: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() });
    }
    return out;
  }

  function absoluteUrl(raw) {
    try {
      return new URL(String(raw || ''), page.location.href).href;
    } catch (e) {
      return String(raw || '');
    }
  }

  const store = storeMod.createStore({
    max: 1000,
    settings: Object.assign({}, storeMod.DEFAULT_SETTINGS, gmGet('settings', null) || {}),
  });
  let capturing = gmGet('capturing', true) !== false;
  let settingsTimer = null;

  store.subscribe((info) => {
    if (info.reason !== 'settings') return;
    clearTimeout(settingsTimer);
    settingsTimer = setTimeout(() => gmSet('settings', store.getSettings()), 300);
  });

  function pushRecord(raw) {
    if (!capturing || !raw || !raw.url) return;
    store.add(model.normalizeUserscript(raw));
  }

  // ---------- fetch ----------
  const originalFetch = page.fetch;
  if (typeof originalFetch === 'function') {
    page.fetch = function (input, init) {
      const meta = {
        method: 'GET', url: '', requestHeaders: [], requestBody: { kind: 'none' },
        resourceType: 'fetch', startedAt: Date.now(),
      };
      if (typeof input === 'string' || input instanceof page.URL) {
        meta.url = absoluteUrl(input);
      } else if (input && input.url) {
        meta.url = absoluteUrl(input.url);
        meta.method = String(input.method || 'GET');
        meta.requestHeaders = toHeaderArray(input.headers);
      }
      if (init) {
        if (init.method) meta.method = String(init.method);
        if (init.headers) meta.requestHeaders = meta.requestHeaders.concat(toHeaderArray(init.headers));
        if (Object.prototype.hasOwnProperty.call(init, 'body')) {
          meta.requestBody = bodyToCapture(init.body);
        }
      }

      let promise;
      try {
        promise = originalFetch.apply(this, arguments);
      } catch (err) {
        pushRecord(Object.assign({}, meta, { error: String(err), duration: 0 }));
        throw err;
      }
      return promise.then(
        (response) => {
          const finished = () => Date.now() - meta.startedAt;
          const base = {
            status: response.status, statusText: response.statusText,
            responseHeaders: toHeaderArray(response.headers), duration: finished(),
          };
          try {
            response.clone().text().then(
              (text) => pushRecord(Object.assign({}, meta, base, { responseBody: text })),
              () => pushRecord(Object.assign({}, meta, base))
            );
          } catch (e) {
            pushRecord(Object.assign({}, meta, base));
          }
          return response;
        },
        (err) => {
          pushRecord(Object.assign({}, meta, {
            error: String(err), duration: Date.now() - meta.startedAt,
          }));
          throw err;
        }
      );
    };
  }

  // ---------- XMLHttpRequest ----------
  const NativeXHR = page.XMLHttpRequest;
  if (NativeXHR) {
    function PatchedXHR() {
      const xhr = new NativeXHR();
      let method = 'GET';
      let url = '';
      let headers = [];
      let body = { kind: 'none' };
      let startedAt = 0;

      const origOpen = xhr.open;
      xhr.open = function (m, u) {
        method = String(m || 'GET').toUpperCase();
        url = absoluteUrl(u || '');
        startedAt = Date.now();
        return origOpen.apply(this, arguments);
      };
      const origSet = xhr.setRequestHeader;
      xhr.setRequestHeader = function (name, value) {
        headers.push({ name: String(name), value: String(value) });
        return origSet.apply(this, arguments);
      };
      const origSend = xhr.send;
      xhr.send = function (payload) {
        body = bodyToCapture(payload);
        const started = startedAt || Date.now();
        this.addEventListener('loadend', function () {
          let responseText = '';
          try {
            responseText = this.responseType === '' || this.responseType === 'text'
              ? this.responseText : String(this.response || '');
          } catch (e) { /* 某些 responseType 不可读 */ }
          pushRecord({
            method, url,
            requestHeaders: headers.slice(),
            requestBody: body,
            resourceType: 'xhr',
            status: this.status,
            statusText: this.statusText,
            responseHeaders: parseHeaderString(this.getAllResponseHeaders()),
            responseBody: responseText,
            startedAt: started,
            duration: Date.now() - started,
          });
        }, { once: true });
        return origSend.apply(this, arguments);
      };
      return xhr;
    }
    PatchedXHR.prototype = NativeXHR.prototype;
    try { Object.setPrototypeOf(PatchedXHR, NativeXHR); } catch (e) { /* 忽略 */ }
    page.XMLHttpRequest = PatchedXHR;
  }

  // ---------- sendBeacon ----------
  try {
    const originalBeacon = page.navigator.sendBeacon;
    if (typeof originalBeacon === 'function') {
      page.navigator.sendBeacon = function (url, data) {
        pushRecord({
          method: 'POST', url: absoluteUrl(url), requestHeaders: [],
          requestBody: bodyToCapture(data), resourceType: 'xhr',
          startedAt: Date.now(), duration: 0,
        });
        return originalBeacon.apply(this, arguments);
      };
    }
  } catch (e) { /* 页面禁用覆写时忽略 */ }

  // ---------- 静态资源元信息 ----------
  function fromResourceEntry(entry) {
    const initiator = String(entry.initiatorType || '').toLowerCase();
    if (initiator === 'fetch' || initiator === 'xmlhttprequest' || initiator === 'beacon') return;
    const typeMap = { img: 'image', link: 'stylesheet', css: 'stylesheet', script: 'script' };
    pushRecord({
      method: 'GET',
      url: entry.name,
      requestHeaders: [],
      requestBody: { kind: 'none' },
      resourceType: typeMap[initiator] || 'other',
      status: 0,
      responseBody: '',
      startedAt: (page.performance && page.performance.timeOrigin || 0) + entry.startTime,
      duration: entry.duration,
      metaOnly: true,
    });
  }
  try {
    if (typeof page.PerformanceObserver === 'function') {
      const observer = new page.PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'resource') fromResourceEntry(entry);
        }
      });
      observer.observe({ type: 'resource', buffered: true });
    } else if (page.performance && page.performance.getEntriesByType) {
      page.performance.getEntriesByType('resource').forEach(fromResourceEntry);
    }
  } catch (e) { /* 不支持 PerformanceObserver 时忽略 */ }

  // ---------- 悬浮球 / 展开面板 ----------
  const HOST_ID = 'apicap-userscript-host';
  const oldHost = document.getElementById(HOST_ID);
  if (oldHost) oldHost.remove();
  const host = document.createElement('div');
  host.id = HOST_ID;
  const savedPos = gmGet('position', null) || {};
  let windowPos = { left: savedPos.left, top: savedPos.top };
  const savedSize = gmGet('size', null) || {};
  let panelWidth = Math.max(520, Number(savedSize.width) || 760);
  let panelHeight = Math.max(360, Number(savedSize.height) || 520);
  let expanded = gmGet('expanded', false) === true; // 默认只显示悬浮球
  Object.assign(host.style, {
    position: 'fixed',
    left: (savedPos.left != null ? savedPos.left : Math.max(8, window.innerWidth - 64)) + 'px',
    top: (savedPos.top != null ? savedPos.top : Math.max(8, Math.round(window.innerHeight * 0.25))) + 'px',
    width: expanded ? panelWidth + 'px' : '46px',
    height: expanded ? panelHeight + 'px' : '46px',
    maxWidth: 'calc(100vw - 16px)',
    maxHeight: 'calc(100vh - 16px)',
    zIndex: '2147483647',
    borderRadius: expanded ? '8px' : '50%',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0,0,0,0.45)',
  });
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = (typeof __APICAP_CSS__ !== 'undefined' && __APICAP_CSS__)
    || (globalThis.__APICAP_CSS__ || '');
  const ball = document.createElement('div');
  ball.textContent = 'API';
  ball.title = '点击展开 API Capture 面板';
  ball.style.cssText = [
    'width:46px', 'height:46px', 'border-radius:50%', 'display:flex',
    'align-items:center', 'justify-content:center', 'cursor:pointer',
    'user-select:none', 'background:#5c6bc0', 'color:#fff',
    'font:700 12px/1 sans-serif', 'letter-spacing:0.5px',
  ].join(';');
  const shell = document.createElement('div');
  shell.style.cssText = 'display:flex;flex-direction:column;height:100%;background:#1f1f1f';
  const handle = document.createElement('div');
  handle.title = '拖动移动面板';
  handle.style.cssText = [
    'flex:0 0 auto', 'padding:6px 10px', 'cursor:move', 'user-select:none',
    'background:#181818', 'color:#cfcfcf', 'font:12px/1.4 sans-serif',
    'border-bottom:1px solid #3d3d3d', 'display:flex', 'align-items:center',
  ].join(';');
  const handleLabel = document.createElement('span');
  handleLabel.textContent = 'API Capture · 拖动移动';
  const collapseBtn = document.createElement('button');
  collapseBtn.textContent = '−';
  collapseBtn.title = '收起为悬浮球';
  collapseBtn.style.cssText = [
    'margin-left:auto', 'border:0', 'background:transparent', 'color:#aaa',
    'font:16px/1 sans-serif', 'cursor:pointer', 'padding:0 4px',
  ].join(';');
  handle.append(handleLabel, collapseBtn);
  const mount = document.createElement('div');
  mount.style.cssText = 'flex:1 1 auto;min-height:0';
  shell.append(handle, mount);
  const resizeHandle = document.createElement('div');
  resizeHandle.title = '拖动右下角调整面板大小';
  resizeHandle.style.cssText = [
    'position:absolute', 'right:0', 'bottom:0', 'width:18px', 'height:18px',
    'cursor:nwse-resize', 'z-index:10',
  ].join(';');
  const grip = document.createElement('div');
  grip.style.cssText = [
    'position:absolute', 'right:3px', 'bottom:3px', 'width:10px', 'height:10px',
    'border-right:2px solid #888', 'border-bottom:2px solid #888',
    'pointer-events:none',
  ].join(';');
  resizeHandle.appendChild(grip);
  shadow.append(style, ball, shell, resizeHandle);
  (document.body || document.documentElement).appendChild(host);

  function applyState() {
    if (expanded) {
      panelWidth = Math.min(panelWidth, Math.max(320, window.innerWidth - 16));
      panelHeight = Math.min(panelHeight, Math.max(240, window.innerHeight - 16));
      const desiredLeft = windowPos.left != null
        ? windowPos.left : (parseInt(host.style.left, 10) || 0);
      const desiredTop = windowPos.top != null
        ? windowPos.top : (parseInt(host.style.top, 10) || 0);
      const left = Math.max(0, Math.min(
        desiredLeft, Math.max(0, window.innerWidth - panelWidth)
      ));
      const top = Math.max(0, Math.min(
        desiredTop, Math.max(0, window.innerHeight - panelHeight)
      ));
      windowPos = { left, top };
      host.style.left = left + 'px';
      host.style.top = top + 'px';
      host.style.width = panelWidth + 'px';
      host.style.height = panelHeight + 'px';
      host.style.borderRadius = '8px';
      ball.style.display = 'none';
      shell.style.display = 'flex';
      resizeHandle.style.display = 'block';
    } else {
      host.style.left = Math.max(8, window.innerWidth - 64) + 'px';
      host.style.top = Math.max(8, Math.round(window.innerHeight * 0.25)) + 'px';
      host.style.width = '46px';
      host.style.height = '46px';
      host.style.borderRadius = '50%';
      shell.style.display = 'none';
      ball.style.display = 'flex';
      resizeHandle.style.display = 'none';
    }
  }

  function setExpanded(next) {
    expanded = next;
    applyState();
    gmSet('expanded', expanded);
  }

  let dragging = false;
  let moved = false;
  let dragTarget = null;
  let startX = 0;
  let startY = 0;
  let baseX = 0;
  let baseY = 0;

  function beginDrag(e, target) {
    dragging = true;
    moved = false;
    dragTarget = target;
    startX = e.clientX;
    startY = e.clientY;
    baseX = parseInt(host.style.left, 10) || 0;
    baseY = parseInt(host.style.top, 10) || 0;
    try { target.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
    document.addEventListener('pointermove', moveDrag);
    document.addEventListener('pointerup', finishDrag);
    document.addEventListener('pointercancel', cancelDrag);
    e.preventDefault();
  }
  function moveDrag(e) {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
    host.style.left = Math.max(0, Math.min(
      Math.max(0, window.innerWidth - host.offsetWidth), baseX + dx
    )) + 'px';
    host.style.top = Math.max(0, Math.min(
      Math.max(0, window.innerHeight - host.offsetHeight), baseY + dy
    )) + 'px';
  }
  function removeDragListeners() {
    document.removeEventListener('pointermove', moveDrag);
    document.removeEventListener('pointerup', finishDrag);
    document.removeEventListener('pointercancel', cancelDrag);
  }
  function finishDrag() {
    if (!dragging) return;
    dragging = false;
    dragTarget = null;
    removeDragListeners();
    windowPos = {
      left: parseInt(host.style.left, 10) || 0,
      top: parseInt(host.style.top, 10) || 0,
    };
    gmSet('position', windowPos);
  }
  function cancelDrag() {
    dragging = false;
    dragTarget = null;
    removeDragListeners();
  }
  ball.addEventListener('click', () => setExpanded(true));
  handle.addEventListener('pointerdown', (e) => {
    if (e.target === collapseBtn) return;
    beginDrag(e, handle);
  });
  collapseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setExpanded(false);
  });

  let resizing = false;
  let resizeX = 0;
  let resizeY = 0;
  let resizeW = 0;
  let resizeH = 0;
  resizeHandle.addEventListener('pointerdown', (e) => {
    if (!expanded) return;
    e.stopPropagation();
    resizing = true;
    resizeX = e.clientX;
    resizeY = e.clientY;
    resizeW = panelWidth;
    resizeH = panelHeight;
    try { resizeHandle.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
  });
  resizeHandle.addEventListener('pointermove', (e) => {
    if (!resizing) return;
    panelWidth = Math.max(420, Math.min(
      window.innerWidth - 16, resizeW + e.clientX - resizeX
    ));
    panelHeight = Math.max(300, Math.min(
      window.innerHeight - 16, resizeH + e.clientY - resizeY
    ));
    host.style.width = panelWidth + 'px';
    host.style.height = panelHeight + 'px';
  });
  const endResize = () => {
    if (!resizing) return;
    resizing = false;
    gmSet('size', { width: panelWidth, height: panelHeight });
  };
  resizeHandle.addEventListener('pointerup', endResize);
  resizeHandle.addEventListener('pointercancel', endResize);

  applyState();

  ui.mountUI({
    root: mount,
    store,
    platform: {
      name: 'userscript',
      capabilities: { captureToggle: true },
      isCapturing: () => capturing,
      toggleCapture: () => {
        capturing = !capturing;
        gmSet('capturing', capturing);
      },
      clipboard: gmClipboard,
    },
  });
})();

})();
