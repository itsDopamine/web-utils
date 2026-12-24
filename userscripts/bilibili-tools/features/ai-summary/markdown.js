/* ai-summary 子模块：Markdown 渲染与字幕分段
 * 构建时与同目录其他文件按序合并到同一个 IIFE，共享词法作用域。
 */

  function markdownToHTML(text) {
    let html = escapeHTML(text || "");

    html = html.replace(/^### (.*)$/gm, "<h3>$1</h3>");
    html = html.replace(/^## (.*)$/gm, "<h2>$1</h2>");
    html = html.replace(/^# (.*)$/gm, "<h1>$1</h1>");

    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

    html = html.replace(/\[([0-9]{1,2}:[0-9]{2}(?::[0-9]{2})?)\]/g, (_, time) => {
      return `<span class="bili-ai-time" data-seek="${core.timeToSeconds(time)}">[${time}]</span>`;
    });

    html = html.replace(/^\s*[-*]\s+(.*)$/gm, "<li>$1</li>");
    html = html.replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>");
    html = html.replace(/<\/ul>\s*<ul>/g, "");

    html = html.replace(/\n{2,}/g, "</p><p>");
    html = `<p>${html}</p>`;

    html = html.replace(/<p>\s*(<h[1-3]>)/g, "$1");
    html = html.replace(/(<\/h[1-3]>)\s*<\/p>/g, "$1");
    html = html.replace(/<p>\s*(<ul>)/g, "$1");
    html = html.replace(/(<\/ul>)\s*<\/p>/g, "$1");

    return html;
  }

  function buildSubtitleSegments(text) {
    const lines = text.split(/\n+/).filter(Boolean);

    if (!lines.length) {
      return "没有可用字幕。";
    }

    const items = lines.map((line) => {
      const match = line.match(/^\[([0-9:]+)\]\s*(.*)$/);
      const time = match ? match[1] : "00:00";
      const content = match ? match[2] : line;

      return {
        time,
        seconds: core.timeToSeconds(time),
        content,
      };
    });

    const groups = [];
    let current = [];
    let startTime = "00:00";
    let startSecond = 0;

    const MAX_LINES = 12;
    const MAX_SECONDS = 90;

    for (const item of items) {
      if (!current.length) {
        startTime = item.time;
        startSecond = item.seconds;
      }

      const tooManyLines = current.length >= MAX_LINES;
      const tooLongTime = item.seconds - startSecond >= MAX_SECONDS;

      if (current.length && (tooManyLines || tooLongTime)) {
        groups.push({
          time: startTime,
          lines: current,
        });

        current = [];
        startTime = item.time;
        startSecond = item.seconds;
      }

      current.push(item);
    }

    if (current.length) {
      groups.push({
        time: startTime,
        lines: current,
      });
    }

    let md = "# 字幕分段\n\n";

    groups.forEach((group, index) => {
      const first = group.lines[0]?.content || "";
      const title = first.length > 32 ? first.slice(0, 32) + "..." : first;

      md += `## [${group.time}] 第 ${index + 1} 段：${title}\n\n`;

      group.lines.forEach((item) => {
        md += `- [${item.time}] ${item.content}\n`;
      });

      md += "\n";
    });

    return md;
  }
