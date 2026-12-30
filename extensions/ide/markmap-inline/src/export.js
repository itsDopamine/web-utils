import { toSVGString } from '@markmap/render';

const ICON_COPY_IMAGE = 'M5 2h8a1 1 0 0 1 1 1v8M10 6H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1z';
const ICON_COPY_SVG = 'M6 4L2 8l4 4M10 4l4 4-4 4M9 14h4';
const ICON_COPY_TEXT = 'M3 2h7l3 3v9H3zM10 2v3h3M5 9h6M5 12h4';

const pngCache = new WeakMap();

export function getSvgMarkup(view) {
  const result = view?.mm?.result;
  if (!result) return null;
  const scheme = view.mm.options.colorScheme;
  return toSVGString(result, {
    padding: 20,
    colorScheme: scheme === 'dark' || scheme === 'light' ? scheme : undefined,
  });
}

export function svgToPngBlob(svg, scale = 2, background = '#ffffff') {
  return new Promise((resolve, reject) => {
    const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('PNG conversion failed')), 'image/png');
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('SVG image load failed'));
    img.src = src;
  });
}

function exportBackground(view) {
  return getComputedStyle(view).getPropertyValue('--mm-bg').trim() || '#ffffff';
}

/** Warm the PNG cache after each render so clipboard.write stays within user activation. */
export async function preparePng(view) {
  const svg = getSvgMarkup(view);
  if (!svg) return null;
  const blob = await svgToPngBlob(svg, 2, exportBackground(view));
  pngCache.set(view, blob);
  return blob;
}

export function showStatus(box, message) {
  let badge = box.querySelector('.markmap-inline-status');
  if (!badge) {
    badge = document.createElement('div');
    badge.className = 'markmap-inline-status';
    box.append(badge);
  }
  badge.textContent = message;
  badge.hidden = false;
  clearTimeout(badge._timer);
  badge._timer = setTimeout(() => { badge.hidden = true; }, 2000);
}

function copyText(text, box, message) {
  if (!text || !navigator.clipboard?.writeText) {
    showStatus(box, 'Clipboard unavailable');
    return;
  }
  navigator.clipboard.writeText(text)
    .then(() => showStatus(box, message), () => showStatus(box, 'Copy failed'));
}

function copySvg(view, box) {
  const svg = getSvgMarkup(view);
  copyText(svg, box, 'Copied SVG');
}

function getOriginalMarkdown(box) {
  const raw = box.querySelector('script[type="text/markdown"]')?.textContent || '';
  return raw.replace(/<\\\/script/gi, '</script');
}

function copyMarkdown(box) {
  copyText(getOriginalMarkdown(box), box, 'Copied markdown');
}

function copyImage(view, box) {
  const blob = pngCache.get(view);
  if (!blob) {
    showStatus(box, 'PNG preparing, please retry');
    preparePng(view).catch(() => {});
    return;
  }
  try {
    if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
      navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        .then(() => showStatus(box, 'Copied PNG'), () => copySvg(view, box));
      return;
    }
    copySvg(view, box);
  } catch {
    copySvg(view, box);
  }
}

export function createCopyItems(view, box) {
  return {
    'copy-png': {
      label: 'Copy PNG',
      icon: ICON_COPY_IMAGE,
      onClick: () => copyImage(view, box),
    },
    'copy-svg': {
      label: 'Copy SVG',
      icon: ICON_COPY_SVG,
      onClick: () => copySvg(view, box),
    },
    'copy-markdown': {
      label: 'Copy markdown',
      icon: ICON_COPY_TEXT,
      onClick: () => copyMarkdown(box),
    },
  };
}
