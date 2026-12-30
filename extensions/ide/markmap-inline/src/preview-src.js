import '@markmap/element';
import { resolveViewOptions } from '@markmap/view';
import { builtinButtons, defaultToolbarItems } from '@markmap/toolbar';
import { createCopyItems, preparePng } from './export.js';
import { createMinimalColoredTheme, MINIMAL_COLORED_THEME } from './minimal-colored.mjs';

const DEFAULT_TOOLBAR_ITEMS = [
  ...defaultToolbarItems,
  'copy-png',
  'copy-svg',
  'copy-markdown',
];

function readJsonAttr(box, name, fallback) {
  const raw = box.dataset[name];
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function ideColorScheme() {
  const classes = document.body?.classList;
  if (classes?.contains('vscode-high-contrast') || classes?.contains('vscode-dark')) return 'dark';
  if (classes?.contains('vscode-high-contrast-light') || classes?.contains('vscode-light')) return 'light';
  return matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncBackground(box, view) {
  const bg = getComputedStyle(view).getPropertyValue('--mm-bg').trim();
  if (bg) box.style.setProperty('--markmap-inline-bg', bg);
}

function applyCustomCss(css) {
  const text = typeof css === 'string' ? css.trim() : '';
  if (!text) return;
  const rule = text.includes('{')
    ? text
    : `.markmap-inline markmap-view { ${text} }`;
  let style = document.getElementById('markmap-inline-custom-css');
  if (!style) {
    style = document.createElement('style');
    style.id = 'markmap-inline-custom-css';
    document.head.append(style);
  }
  if (style.textContent !== rule) style.textContent = rule;
}

function applyBaseOptions(box, view, settings) {
  const scheme = settings.colorScheme === 'auto' || !settings.colorScheme
    ? ideColorScheme()
    : settings.colorScheme;
  const options = resolveViewOptions({}, { ...settings.defaultOptions, colorScheme: scheme });
  const resolved = { ...options.options };
  if (settings.defaultOptions.theme === MINIMAL_COLORED_THEME) {
    resolved.theme = createMinimalColoredTheme({
      color: settings.defaultOptions.color,
      colorDepth: settings.defaultOptions.colorDepth,
    });
  }
  view.options = resolved;
  syncBackground(box, view);
}

function mountBlocks() {
  document.querySelectorAll('.markmap-inline:not([data-mm-mounted])').forEach((box) => {
    box.setAttribute('data-mm-mounted', '1');
    applyCustomCss(box.dataset.customCss);
    const height = Number(box.dataset.height) || 420;
    box.style.setProperty('--markmap-inline-height', height + 'px');

    const script = box.querySelector('script[type="text/markdown"]');
    const markdown = script ? script.textContent : '';
    const settings = {
      colorScheme: box.dataset.colorScheme || 'auto',
      defaultOptions: readJsonAttr(box, 'options', {}),
      toolbarItems: readJsonAttr(box, 'toolbarItems', DEFAULT_TOOLBAR_ITEMS),
    };
    if (!settings.defaultOptions.theme) {
      settings.defaultOptions = {
        ...settings.defaultOptions,
        theme: box.dataset.theme || 'minimal',
      };
    }

    const view = document.createElement('markmap-view');
    if (script) view.append(script.cloneNode(true));
    applyBaseOptions(box, view, settings);
    view.toolbar = box.dataset.toolbar === 'true';
    const copyItems = createCopyItems(view, box);
    view.toolbarItems = Array.isArray(settings.toolbarItems)
      ? settings.toolbarItems
          .map((item) => typeof item === 'string' ? (copyItems[item] || item) : item)
          .filter((item) => typeof item === 'object' || builtinButtons[item] || item === 'fold-level')
      : DEFAULT_TOOLBAR_ITEMS;
    box._mmSettings = settings;
    view.addEventListener('render', () => {
      syncBackground(box, view);
      preparePng(view).catch(() => {});
    });
    box.append(view);
  });
}

new MutationObserver(mountBlocks).observe(document.body, { childList: true, subtree: true });
new MutationObserver(() => {
  document.querySelectorAll('.markmap-inline[data-mm-mounted]').forEach((box) => {
    const view = box.querySelector('markmap-view');
    if (view && box._mmSettings) applyBaseOptions(box, view, box._mmSettings);
  });
}).observe(document.body, { attributes: true, attributeFilter: ['class'] });
mountBlocks();
