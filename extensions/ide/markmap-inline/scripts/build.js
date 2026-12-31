#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const OUT = path.join(DIST, "extension");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

function buildExtension() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const extManifest = {
    name: manifest.name,
    displayName: manifest.displayName,
    description: manifest.description,
    version: manifest.version,
    publisher: manifest.publisher,
    private: manifest.private,
    license: manifest.license,
    repository: manifest.repository,
    homepage: manifest.homepage,
    bugs: manifest.bugs,
    categories: manifest.categories,
    keywords: manifest.keywords,
    engines: manifest.engines,
    main: "./extension.js",
    icon: manifest.icon,
    galleryBanner: manifest.galleryBanner,
    files: ["extension.js", "preview.js", "preview.css", "README.md", "LICENSE", "icon.png"],
    activationEvents: manifest.activationEvents,
    contributes: {
      ...manifest.contributes,
      "markdown.previewScripts": ["./preview.js"],
      "markdown.previewStyles": ["./preview.css"],
    },
  };
  fs.writeFileSync(path.join(OUT, "package.json"), JSON.stringify(extManifest, null, 2) + "\n");
  fs.copyFileSync(path.join(ROOT, "README.md"), path.join(OUT, "README.md"));
  fs.copyFileSync(path.join(ROOT, "icon.png"), path.join(OUT, "icon.png"));
  fs.copyFileSync(path.join(ROOT, "src", "preview.css"), path.join(OUT, "preview.css"));
  fs.copyFileSync(path.resolve(ROOT, "..", "..", "..", "LICENSE"), path.join(OUT, "LICENSE"));

  const esbuild = require("esbuild");
  esbuild.buildSync({
    entryPoints: [path.join(ROOT, "src", "extension.js")],
    bundle: true,
    format: "cjs",
    platform: "node",
    target: "node18",
    external: ["vscode"],
    outfile: path.join(OUT, "extension.js"),
    logLevel: "warning",
  });
  esbuild.buildSync({
    entryPoints: [path.join(ROOT, "src", "preview-src.js")],
    bundle: true,
    format: "iife",
    platform: "browser",
    target: "es2020",
    outfile: path.join(OUT, "preview.js"),
    logLevel: "warning",
  });
  console.log("Built extension at", OUT);
}

function packVsix() {
  const bin = path.join(ROOT, "node_modules", ".bin", process.platform === "win32" ? "vsce.cmd" : "vsce");
  const outfile = path.join(DIST, `${manifest.name}-${manifest.version}.vsix`);
  const result = spawnSync(bin, ["pack", "--no-dependencies", "--allow-missing-repository", "--out", outfile], {
    cwd: OUT,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
  console.log("Packed", outfile);
}

buildExtension();
if (process.argv.includes("--pack")) packVsix();
