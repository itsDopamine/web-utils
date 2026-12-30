"use strict";

// 通用：为指定仓库 tag 的 GitHub Release 补齐各工具的可下载产物。
// 产物文件名带工具版本号，默认只上传相对上一个 tag 有版本更新的工具产物。
// 用法：node scripts/release-assets.js --tag v1.2.0 [--all] [--dry-run]

const { execFileSync } = require("child_process");
const fs = require("fs");
const https = require("https");
const path = require("path");

const root = path.resolve(__dirname, "..");
const REPO = "itsDopamine/web-utils";
const BILI_FILES = ["bilibili-tools.user.js", "bilibili-subtitle-batch.user.js", "bilibili-ai-summary.user.js"];
const APICAP_ARCHIVE = ["manifest.json", "devtools.html", "devtools.js", "panel.html", "core", "hosts/extension"];

function git(args, encoding = "utf8", cwd = root) {
  return execFileSync("git", args, { cwd, encoding, stdio: ["ignore", "pipe", "pipe"] });
}

function parseArgs(argv) {
  const out = { tag: "", all: false, dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--tag") out.tag = argv[++i] || "";
    else if (argv[i] === "--all") out.all = true;
    else if (argv[i] === "--dry-run") out.dryRun = true;
  }
  if (!/^v\d+\.\d+\.\d+$/.test(out.tag)) throw new Error("需要 --tag X.Y.Z");
  return out;
}

function tagHasFile(tag, rel) {
  try {
    git(["cat-file", "-e", tag + ":" + rel]);
    return true;
  } catch (_) {
    return false;
  }
}

// 兼容目录调整前的历史 tag（extensions/api-capture）
function versionAt(tag, ...rels) {
  for (const rel of rels) {
    if (tagHasFile(tag, rel)) return JSON.parse(git(["show", tag + ":" + rel])).version;
  }
  throw new Error("tag " + tag + " 中未找到版本文件: " + rels.join(" / "));
}

function toolVersions(tag) {
  return {
    bili: versionAt(tag, "userscripts/bilibili-tools/package.json"),
    apicap: versionAt(tag, "extensions/browser/api-capture/package.json", "extensions/api-capture/package.json"),
    // markmap-inline 为新增子项目，历史 tag 中可能不存在
    markmap: tagHasFile(tag, "extensions/ide/markmap-inline/package.json")
      ? versionAt(tag, "extensions/ide/markmap-inline/package.json")
      : null,
  };
}

function previousTag(tag) {
  const tags = git(["tag", "--list", "v*.*.*"])
    .trim()
    .split("\n")
    .filter(Boolean)
    .sort((a, b) => {
      const pa = a.slice(1).split(".").map(Number);
      const pb = b.slice(1).split(".").map(Number);
      for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
      return 0;
    });
  const idx = tags.indexOf(tag);
  return idx > 0 ? tags[idx - 1] : null;
}

function readToken() {
  if (process.env.GITHUB_TOKEN || process.env.GH_TOKEN) return process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const p = path.join(root, ".release.json");
  if (fs.existsSync(p)) {
    const cfg = JSON.parse(fs.readFileSync(p, "utf8"));
    return cfg.githubToken || cfg.token;
  }
  throw new Error("未找到发版 Token（.release.json 或 GITHUB_TOKEN）");
}

function apiRequest(method, url, token, body, contentType) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const headers = {
      "User-Agent": "web-utils-release-assets",
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + token,
    };
    if (body) {
      headers["Content-Type"] = contentType || "application/octet-stream";
      headers["Content-Length"] = String(body.length);
    }
    const req = https.request({ hostname: u.hostname, path: u.pathname + u.search, method, headers }, (res) => {
      let raw = "";
      res.on("data", (c) => (raw += c));
      res.on("end", () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(method + " " + u.pathname + " -> HTTP " + res.statusCode + ": " + raw.slice(0, 300)));
        } else {
          try {
            resolve(raw ? JSON.parse(raw) : {});
          } catch (_) {
            resolve({});
          }
        }
      });
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

async function uploadAsset(token, releaseId, name, data, contentType) {
  const list = await apiRequest("GET", `https://api.github.com/repos/${REPO}/releases/${releaseId}/assets`, token);
  const old = Array.isArray(list) ? list.find((a) => a.name === name) : null;
  if (old) await apiRequest("DELETE", `https://api.github.com/repos/${REPO}/releases/assets/${old.id}`, token);
  const url = `https://uploads.github.com/repos/${REPO}/releases/${releaseId}/assets?name=${encodeURIComponent(name)}`;
  await apiRequest("POST", url, token, data, contentType);
  console.log("  已上传 " + name + " (" + data.length + " B)");
}

async function main() {
  const opt = parseArgs(process.argv.slice(2));
  const prev = previousTag(opt.tag);
  const current = toolVersions(opt.tag);
  const before = prev ? toolVersions(prev) : { bili: null, apicap: null, markmap: null };
  console.log("Tag:", opt.tag, "| 上一版本 tag:", prev || "无");
  console.log("工具版本:", current.bili, current.apicap, current.markmap, "| 上一版本:", before.bili, before.apicap, before.markmap);

  const assets = [];
  const biliChanged = opt.all || current.bili !== before.bili;
  const apicapChanged = opt.all || current.apicap !== before.apicap;
  const markmapChanged = Boolean(current.markmap) && (opt.all || current.markmap !== before.markmap);

  if (biliChanged) {
    for (const file of BILI_FILES) {
      const base = path.basename(file, ".user.js");
      const data = Buffer.from(git(["show", opt.tag + ":userscripts/" + file], "buffer"));
      assets.push({ name: base + "-" + current.bili + ".user.js", data, type: "application/javascript" });
    }
  }
  if (apicapChanged) {
    if (tagHasFile(opt.tag, "extensions/browser/api-capture/manifest.json")) {
      const tmpBase = path.join(root, "idoc", "tmp");
      fs.mkdirSync(tmpBase, { recursive: true });
      const tmp = fs.mkdtempSync(path.join(tmpBase, "release-"));
      try {
        const zipPath = path.join(tmp, "apicap-extension-" + current.apicap + ".zip");
        git(["archive", "-o", zipPath, opt.tag, ...APICAP_ARCHIVE], "utf8", path.join(root, "extensions", "browser", "api-capture"));
        assets.push({ name: path.basename(zipPath), data: fs.readFileSync(zipPath), type: "application/zip" });
      } finally {
        fs.rmSync(tmp, { recursive: true, force: true });
      }
    } else {
      console.warn("  跳过 apicap-extension ZIP：tag " + opt.tag + " 仍使用旧目录 extensions/api-capture/");
    }
    const userscript = Buffer.from(git(["show", opt.tag + ":userscripts/api-capture.user.js"], "buffer"));
    assets.push({ name: "api-capture-" + current.apicap + ".user.js", data: userscript, type: "application/javascript" });
  }
  if (markmapChanged) {
    // dist/ 不提交，VSIX 取自本地刚执行 npm run package 的产物
    const vsixPath = path.join(root, "extensions", "ide", "markmap-inline", "dist", "markmap-inline-" + current.markmap + ".vsix");
    if (fs.existsSync(vsixPath)) {
      assets.push({ name: path.basename(vsixPath), data: fs.readFileSync(vsixPath), type: "application/octet-stream" });
    } else {
      console.warn("  跳过 markmap-inline VSIX：未找到 " + path.relative(root, vsixPath) + "，请先执行 npm run package");
    }
  }

  console.log("本次产物:", assets.map((a) => a.name).join(", ") || "无");
  if (opt.dryRun) return;
  if (!assets.length) return;

  const token = readToken();
  const release = await apiRequest("GET", `https://api.github.com/repos/${REPO}/releases/tags/${encodeURIComponent(opt.tag)}`, token);
  for (const asset of assets) {
    await uploadAsset(token, release.id, asset.name, asset.data, asset.type);
  }
}

main().catch((err) => {
  console.error("失败:", err.message);
  process.exit(1);
});
