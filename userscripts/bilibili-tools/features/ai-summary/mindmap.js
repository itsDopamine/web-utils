/* ai-summary 子模块：思维导图解析、SVG 布局与导出
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  /***********************
   * AI 总结与思维导图结构解析
   ***********************/
  function normalizeMindmapNode(node, depth = 0) {
    if (!node || typeof node !== "object") return null;
    const name = String(node.name || node.title || "").trim().slice(0, 64);
    if (!name) return null;
    const timeNum = Number(node.time);
    const out = { name };
    if (Number.isFinite(timeNum) && timeNum > 0) out.time = Math.round(timeNum);
    if (depth < 3 && Array.isArray(node.children)) {
      const maxChildren = [6, 5, 3][depth] ?? 3;
      const children = node.children
        .map((c) => normalizeMindmapNode(c, depth + 1))
        .filter(Boolean)
        .slice(0, maxChildren);
      if (children.length) out.children = children;
    }
    return out;
  }

  function countMindmapNodes(node) {
    return 1 + (node.children || []).reduce((sum, c) => sum + countMindmapNodes(c), 0);
  }

  // 模型可能忽略节点数量约束：超限时先去掉三级细节，再均分各一级分支的二级名额，保证一级议题不丢
  function trimMindmapTree(root, maxNodes = 36) {
    if (!root || countMindmapNodes(root) <= maxNodes) return root;
    (function stripThirdLevel(node, depth) {
      if (depth >= 2) {
        delete node.children;
        return;
      }
      (node.children || []).forEach((c) => stripThirdLevel(c, depth + 1));
    })(root, 0);
    if (countMindmapNodes(root) <= maxNodes) return root;
    const kids = root.children || [];
    const perBranch = Math.max(1, Math.floor((maxNodes - 1) / kids.length));
    kids.forEach((k) => {
      if (k.children && k.children.length > perBranch - 1) k.children = k.children.slice(0, perBranch - 1);
    });
    return root;
  }

  function stripDelimiters(text) {
    return String(text || "")
      .replace(/^\s*<<<SUMMARY>>>\s*/, "")
      .replace(/<<<(?:SUMMARY|MINDMAP|END)>>>/g, "")
      .trim();
  }

  // 总结正文里绝不允许残留导图 JSON：无论定界符是否齐全都按边界截断
  function sanitizeSummaryText(text) {
    const raw = String(text || "");
    let cut = raw.length;
    const tag = raw.indexOf("<<<MINDMAP>>>");
    if (tag !== -1) cut = Math.min(cut, tag);
    const fence = raw.search(/\n\s*```(?:json)?\s*\n\s*\{"name"\s*:/i);
    if (fence !== -1) cut = Math.min(cut, fence);
    const bare = raw.search(/\n\s*\{"name"\s*:\s*"[^"\n]*",\s*"children"\s*:/);
    if (bare !== -1) cut = Math.min(cut, bare);
    return stripDelimiters(raw.slice(0, cut));
  }

  // 输出被 max_tokens 截断时，从最后一个完整节点处补齐缺失的括号，尽量挽回已生成的结构
  function repairTruncatedMindmapJSON(text) {
    const closes = [];
    const stack = [];
    let inStr = false;
    let esc = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') {
        inStr = true;
        continue;
      }
      if (ch === "{" || ch === "[") {
        stack.push(ch);
        continue;
      }
      if (ch === "}" || ch === "]") {
        const want = ch === "}" ? "{" : "[";
        if (stack.pop() !== want) return [];
        if (stack.length) closes.push({ pos: i + 1, stack: stack.slice() });
      }
    }
    if (!stack.length) return [];
    const candidates = [];
    for (let i = closes.length - 1; i >= 0 && candidates.length < 8; i--) {
      const { pos, stack: open } = closes[i];
      const tail = open.slice().reverse().map((c) => (c === "{" ? "}" : "]")).join("");
      candidates.push(text.slice(0, pos).replace(/,\s*$/, "") + tail);
    }
    return candidates;
  }

  function parseMindmapJSON(jsonPart) {
    for (const candidate of [jsonPart, ...repairTruncatedMindmapJSON(jsonPart)]) {
      try {
        const tree = trimMindmapTree(normalizeMindmapNode(JSON.parse(candidate)));
        if (tree) return tree;
      } catch (_) {}
    }
    return null;
  }

  function parseAIResult(raw) {
    const text = String(raw || "");
    let mIdx = text.indexOf("<<<MINDMAP>>>");
    let jsonStart = mIdx === -1 ? -1 : mIdx + "<<<MINDMAP>>>".length;

    // 模型漏写定界符时，尝试从独立的导图 JSON 起点切分，避免导图混入总结
    if (mIdx === -1) {
      const match = /\n\s*(\{"name"\s*:)/.exec(text);
      if (match) {
        const start = match.index + match[1].length - 1;
        if (parseMindmapJSON(text.slice(start))) {
          mIdx = match.index;
          jsonStart = start;
        }
      }
    }
    if (mIdx === -1) return { summary: sanitizeSummaryText(text), mindmap: null };

    const summary = sanitizeSummaryText(text.slice(0, mIdx));
    const eIdx = text.indexOf("<<<END>>>", jsonStart);
    const jsonPart = text
      .slice(jsonStart, eIdx === -1 ? undefined : eIdx)
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");
    return { summary: summary || sanitizeSummaryText(text), mindmap: parseMindmapJSON(jsonPart) };
  }

  /***********************
   * 思维导图：AI 返回结构 + 自绘 SVG + 保存
   ***********************/
  const MM_MIN_SCALE = 0.2;
  const MM_MAX_SCALE = 4;

  function showMindmap() {
    setActiveModule("mindmap");
    mmScale = 1;
    if (isGenerating) {
      setContentLoading(GENERATING_TEXT);
      return;
    }
    if (!latestMindmap) {
      setContentHTML('<div class="bili-ai-mm-empty">本次总结未返回思维导图结构，请点「重新生成」。</div>');
      return;
    }
    setContentHTML(buildMindmapHTML(latestMindmap));
    bindMindmapInteractions();
    // 默认按面板宽度适配，但保留可读下限，避免过宽导图被缩成小字或一进来就大幅裁切
    const canvas = $("#bili-ai-content .bili-ai-mm-canvas", panel);
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (canvas && svg) {
      const width = Number(svg.getAttribute("width")) || 1;
      mmScale = clamp(canvas.clientWidth / width, 0.55, 1);
    }
    applyMindmapScale();
  }


  function buildMindmapHTML(root) {
    const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#a855f7", "#06b6d4"];
    const ROOT_X = 14;
    const L1_TEXT_X = 104;
    const L2_GAP = 50;
    const L3_GAP = 42;
    const LINE_H = 26;
    const BRANCH_GAP = 18;
    const CIRCLE_R = 4.5;
    const parts = [];

    // 兼容旧数据：把 name 中残留的 [mm:ss] 拆成独立 time 字段
    function normalizeNode(node) {
      const raw = String(node.name || "").replace(/\s+/g, " ").trim();
      const m = raw.match(/\[(\d{1,2}:\d{2}(?::\d{2})?)\]/);
      const fallback = m ? core.timeToSeconds(m[1]) : 0;
      const num = Number(node.time) || fallback;
      return {
        name: m ? raw.replace(m[0], "").replace(/\s+/g, " ").trim() : raw,
        time: Number.isFinite(num) && num > 0 ? Math.round(num) : 0,
        children: (node.children || []).map(normalizeNode),
      };
    }

    const tree = normalizeNode(root);
    const branches = tree.children || [];

    function textWidth(str, size) {
      let w = 0;
      for (const ch of String(str || "")) w += /[\u2e80-\uffff]/.test(ch) ? size * 1.03 : size * 0.62;
      return w;
    }

    function circle(cx, cy, color) {
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${CIRCLE_R}" fill="#ffffff" stroke="${color}" stroke-width="1.6"/>`;
    }

    function curve(x1, y1, x2, y2, color) {
      const cx = (x1 + x2) / 2;
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} C${cx.toFixed(1)} ${y1.toFixed(1)}, ${cx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`;
    }

    function label(text, x, y, size, weight, time) {
      const w = textWidth(text, size);
      const timeText = time ? core.formatTime(time) : "";
      const bw = time ? textWidth(timeText, 10.5) + 14 : 0;
      const baseline = y + size * 0.35 + 1;
      let out = `<g class="bili-ai-mm-node"${time ? ` data-time="${time}"` : ""}>`;
      out += `<title>${escapeHTML(text)}${time ? `（${timeText}，点击跳转）` : ""}</title>`;
      out += `<text x="${x.toFixed(1)}" y="${baseline.toFixed(1)}" fill="#18191c" font-size="${size}" font-weight="${weight}" font-family="sans-serif">${escapeHTML(text)}</text>`;
      if (time) {
        const bx = x + w + 10;
        const by = y - 9;
        out += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="18" rx="9" fill="#e8f6fc" stroke="#00a1d6" stroke-width="1"/>`;
        out += `<text x="${(bx + bw / 2).toFixed(1)}" y="${(by + 12.5).toFixed(1)}" text-anchor="middle" fill="#008ac0" font-size="10.5" font-weight="700" font-family="monospace">${timeText}</text>`;
      }
      out += "</g>";
      return { svg: out, width: w + (bw ? bw + 10 : 0) };
    }

    function branchRows(b) {
      const kids = b.children || [];
      if (!kids.length) return 1;
      return kids.reduce((sum, k) => sum + (k.children && k.children.length > 1 ? k.children.length : 1), 0);
    }

    let maxX = 240;
    let cursorY = 38;
    const totalHeight = branches.reduce((sum, b) => sum + branchRows(b) * LINE_H + BRANCH_GAP, 0);
    const rootY = (38 + totalHeight - BRANCH_GAP) / 2;

    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      const color = COLORS[i % COLORS.length];
      const kids = b.children || [];
      const blockHeight = branchRows(b) * LINE_H + BRANCH_GAP;
      const branchY = cursorY + (blockHeight - BRANCH_GAP) / 2;

      const l1 = label(b.name, L1_TEXT_X, branchY, 13, 600, b.time);
      const c1x = L1_TEXT_X + l1.width + 12;
      parts.push(l1.svg);
      parts.push(circle(c1x, branchY, color));
      parts.push(curve(ROOT_X + CIRCLE_R, rootY, L1_TEXT_X - 8, branchY, color));
      maxX = Math.max(maxX, c1x + CIRCLE_R);

      let y = cursorY + LINE_H / 2;
      for (const kid of kids) {
        const grand = kid.children || [];
        const rows = grand.length > 1 ? grand.length : 1;
        const kidY = y + (rows - 1) * LINE_H / 2;
        const l2x = c1x + L2_GAP;
        const l2 = label(kid.name, l2x, kidY, 12.5, 500, kid.time);
        parts.push(l2.svg);
        maxX = Math.max(maxX, l2x + l2.width);

        if (grand.length) {
          const c2x = l2x + l2.width + 12;
          parts.push(circle(c2x, kidY, color));
          parts.push(curve(c1x + CIRCLE_R, branchY, l2x - 8, kidY, color));
          maxX = Math.max(maxX, c2x + CIRCLE_R);

          if (grand.length === 1) {
            const l3x = c2x + 38;
            const l3 = label(grand[0].name, l3x, kidY, 12, 400, grand[0].time);
            parts.push(`<line x1="${(c2x + CIRCLE_R).toFixed(1)}" y1="${kidY.toFixed(1)}" x2="${(l3x - 8).toFixed(1)}" y2="${kidY.toFixed(1)}" stroke="${color}" stroke-width="1.6"/>`);
            parts.push(circle(l3x - 8, kidY, color));
            parts.push(l3.svg);
            maxX = Math.max(maxX, l3x + l3.width);
          } else {
            const l3x = c2x + L3_GAP;
            for (let j = 0; j < grand.length; j++) {
              const gy = y + j * LINE_H;
              const l3 = label(grand[j].name, l3x, gy, 12, 400, grand[j].time);
              parts.push(curve(c2x + CIRCLE_R, kidY, l3x - 8, gy, color));
              parts.push(l3.svg);
              maxX = Math.max(maxX, l3x + l3.width);
            }
          }
        } else {
          parts.push(curve(c1x + CIRCLE_R, branchY, l2x - 8, kidY, color));
        }
        y += rows * LINE_H;
      }
      cursorY += blockHeight;
    }

    parts.push(circle(ROOT_X, rootY, COLORS[0]));
    parts.push(label(tree.name, 12, 10, 12, 700, 0).svg);

    const width = Math.ceil(maxX + 24);
    const height = Math.ceil(Math.max(cursorY + 16, 140));
    const svg =
      `<svg class="bili-ai-mm-svg" xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect x="0" y="0" width="${width}" height="${height}" fill="#ffffff"/>` +
      `<style>.bili-ai-mm-node[data-time]{cursor:pointer}</style>` +
      parts.join("") +
      "</svg>";

    return (
      `<div class="bili-ai-mm-toolbar">` +
      `<div class="bili-ai-mm-toolbar-row">` +
      `<button data-mm="zoom-out" title="缩小">－</button>` +
      `<button data-mm="zoom-fit" title="适应宽度并复位">适应</button>` +
      `<button data-mm="zoom-in" title="放大">＋</button>` +
      `<span class="bili-ai-mm-zoom" id="bili-ai-mm-zoom">100%</span>` +
      `<button class="primary" data-mm="save-svg">保存 SVG</button>` +
      `<button data-mm="save-png">保存 PNG</button>` +
      `</div>` +
      `<div class="bili-ai-mm-hint">拖动平移 · Ctrl+滚轮缩放 · 双击放大</div>` +
      `</div>` +
      `<div class="bili-ai-mm-canvas"><div class="bili-ai-mm-stage">${svg}</div></div>`
    );
  }

  function applyMindmapScale() {
    const stage = $("#bili-ai-content .bili-ai-mm-stage", panel);
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (!svg) return;
    mmScale = clamp(mmScale, MM_MIN_SCALE, MM_MAX_SCALE);
    svg.style.transform = `scale(${mmScale})`;
    if (stage) {
      stage.style.width = `${Math.ceil(Number(svg.getAttribute("width")) * mmScale)}px`;
      stage.style.height = `${Math.ceil(Number(svg.getAttribute("height")) * mmScale)}px`;
    }
    const zoomLabel = $("#bili-ai-mm-zoom", panel);
    if (zoomLabel) zoomLabel.textContent = `${Math.round(mmScale * 100)}%`;
  }

  function mindmapCenterOffset(canvas, stage) {
    return {
      x: Math.max(0, (canvas.clientWidth - stage.offsetWidth) / 2),
      y: Math.max(0, (canvas.clientHeight - stage.offsetHeight) / 2),
    };
  }

  // 以画布内指定点（默认中心）为锚点缩放，保持该点位置不变
  function zoomMindmapAt(canvas, targetScale, clientX, clientY) {
    const stage = $("#bili-ai-content .bili-ai-mm-stage", panel);
    const rect = canvas.getBoundingClientRect();
    const px = clientX == null ? rect.width / 2 : clientX - rect.left;
    const py = clientY == null ? rect.height / 2 : clientY - rect.top;
    const oldScale = mmScale || 1;
    const oldOffset = stage ? mindmapCenterOffset(canvas, stage) : { x: 0, y: 0 };
    const contentX = (canvas.scrollLeft + px - oldOffset.x) / oldScale;
    const contentY = (canvas.scrollTop + py - oldOffset.y) / oldScale;
    mmScale = clamp(targetScale, MM_MIN_SCALE, MM_MAX_SCALE);
    applyMindmapScale();
    const newOffset = stage ? mindmapCenterOffset(canvas, stage) : { x: 0, y: 0 };
    canvas.scrollLeft = Math.max(0, contentX * mmScale + newOffset.x - px);
    canvas.scrollTop = Math.max(0, contentY * mmScale + newOffset.y - py);
  }

  function bindMindmapInteractions() {
    const canvas = $("#bili-ai-content .bili-ai-mm-canvas", panel);
    if (!canvas) return;

    // Ctrl/Meta + 滚轮（含触控板捏合）连续缩放；普通滚轮仍用于原生滚动平移
    canvas.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoomMindmapAt(canvas, mmScale * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
    }, { passive: false });

    let drag = null;
    let suppressClick = false;

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.pointerType === "touch") return;
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        left: canvas.scrollLeft,
        top: canvas.scrollTop,
        moved: false,
        captured: false,
      };
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      // 确认是拖动后才捕获指针，避免普通点击的 target 被重定向到画布导致时间跳转失效
      if (!drag.captured) {
        drag.moved = true;
        drag.captured = true;
        canvas.classList.add("dragging");
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      canvas.scrollLeft = drag.left - dx;
      canvas.scrollTop = drag.top - dy;
    });

    const endDrag = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      suppressClick = drag.moved;
      if (drag.captured) {
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      drag = null;
      canvas.classList.remove("dragging");
      setTimeout(() => { suppressClick = false; }, 0);
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // 拖动结束后抑制误触发，普通点击直接处理时间跳转，不依赖面板委托的 target
    canvas.addEventListener("click", (e) => {
      if (suppressClick) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
      let target = e.target;
      if (target instanceof Element && target.closest(".bili-ai-mm-canvas")) {
        target = document.elementFromPoint(e.clientX, e.clientY) || target;
      }
      const timeEl = target.closest?.(".bili-ai-mm-node[data-time]");
      if (timeEl) {
        const seconds = Number(timeEl.dataset.time || 0);
        if (seconds > 0) {
          e.stopPropagation();
          seekVideoTo(seconds);
        }
      }
    });

    canvas.addEventListener("dblclick", (e) => {
      if (e.target.closest?.(".bili-ai-mm-node[data-time]")) return;
      zoomMindmapAt(canvas, mmScale * 1.25, e.clientX, e.clientY);
    });
  }

  function handleMindmapAction(action) {
    const canvas = $("#bili-ai-content .bili-ai-mm-canvas", panel);
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (!canvas || !svg) return;
    if (action === "zoom-in") zoomMindmapAt(canvas, mmScale * 1.25);
    else if (action === "zoom-out") zoomMindmapAt(canvas, mmScale / 1.25);
    else if (action === "zoom-fit") {
      mmScale = clamp(Math.min(1, canvas.clientWidth / Number(svg.getAttribute("width"))), MM_MIN_SCALE, MM_MAX_SCALE);
      applyMindmapScale();
      canvas.scrollLeft = 0;
      canvas.scrollTop = 0;
    }
    else if (action === "save-svg") return downloadMindmap("svg");
    else if (action === "save-png") return downloadMindmap("png");
    else return;
  }

  function mindmapBaseName() {
    const title = String(document.title || "")
      .replace(/[-_|]\s*哔哩哔哩.*$/i, "")
      .replace(/[\\/:*?"<>|]/g, "_")
      .trim()
      .slice(0, 40);
    return `${title || getVideoCacheKey()}_思维导图`;
  }

  function serializeMindmapSVG() {
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    if (!svg) return "";
    const clone = svg.cloneNode(true);
    clone.removeAttribute("class");
    clone.style.transform = "";
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadMindmap(format) {
    const svgText = serializeMindmapSVG();
    if (!svgText) return;
    const svg = $("#bili-ai-content .bili-ai-mm-svg", panel);
    const base = mindmapBaseName();
    if (format === "svg") {
      downloadBlob(`${base}.svg`, new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }));
      toast("已保存思维导图 SVG");
      return;
    }
    const width = Number(svg.getAttribute("width")) * 2;
    const height = Number(svg.getAttribute("height")) * 2;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((blob) => {
        if (blob) {
          downloadBlob(`${base}.png`, blob);
          toast("已保存思维导图 PNG");
        } else {
          toast("PNG 保存失败，请改用 SVG");
        }
      }, "image/png");
    };
    img.onerror = () => toast("PNG 保存失败，请改用 SVG");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);
  }
