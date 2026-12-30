const DEFAULT_THEME = 'minimal';
const DEFAULT_HEIGHT = 420;
const DEFAULT_TOOLBAR_ITEMS = [
  'zoom-in',
  'zoom-out',
  'fit',
  'expand-all',
  'fold-level',
  'copy-png',
  'copy-svg',
  'copy-markdown',
];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getPlainObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function getStringArray(value, fallback) {
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : fallback;
}

function readSettings(getConfig) {
  const cfg = getConfig();
  const options = { ...getPlainObject(cfg.get('defaultOptions', {})) };
  if (!options.theme) options.theme = cfg.get('defaultTheme', DEFAULT_THEME);
  const customCss = cfg.get('customCss', '');
  return {
    theme: options.theme,
    height: Math.max(1, Number(cfg.get('height', DEFAULT_HEIGHT)) || DEFAULT_HEIGHT),
    toolbar: cfg.get('toolbar', true) ? 'true' : 'false',
    colorScheme: ['auto', 'light', 'dark'].includes(cfg.get('colorScheme'))
      ? cfg.get('colorScheme')
      : 'auto',
    customCss: typeof customCss === 'string' ? customCss : '',
    options,
    toolbarItems: getStringArray(cfg.get('toolbarItems'), DEFAULT_TOOLBAR_ITEMS),
  };
}

function createMarkdownItPlugin(getConfig, log = () => {}) {
  return (md) => {
    const baseFence = md.renderer.rules.fence ||
      ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));

    md.renderer.rules.fence = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      const info = token.info.trim().split(/\s+/)[0];
      if (info !== 'markmap') {
        return baseFence(tokens, idx, options, env, self);
      }
      const settings = readSettings(getConfig);
      const markdown = token.content.replace(/<\/script/gi, '<\\/script');
      log('render markmap block: theme=' + settings.theme +
        ' colorScheme=' + settings.colorScheme + ' height=' + settings.height);
      return '<div class="markmap-inline"' +
        ' data-theme="' + escapeHtml(settings.theme) + '"' +
        ' data-height="' + settings.height + '"' +
        ' data-toolbar="' + settings.toolbar + '"' +
        ' data-color-scheme="' + settings.colorScheme + '"' +
        ' data-custom-css="' + escapeHtml(settings.customCss) + '"' +
        ' data-options="' + escapeHtml(JSON.stringify(settings.options)) + '"' +
        ' data-toolbar-items="' + escapeHtml(JSON.stringify(settings.toolbarItems)) + '">' +
        '<script type="text/markdown">' + markdown + '</script>' +
        '</div>\n';
    };
    return md;
  };
}

function getExtensionConfig() {
  return require('vscode').workspace.getConfiguration('markmapInline');
}

exports.activate = (context) => {
  const vscode = require('vscode');
  const channel = vscode.window.createOutputChannel('Markmap Inline');
  channel.appendLine('activated');
  context?.subscriptions?.push(
    channel,
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (!e.affectsConfiguration('markmapInline')) return;
      channel.appendLine('settings changed, refreshing markdown preview');
      Promise.resolve()
        .then(() => vscode.commands.executeCommand('markdown.api.reloadPlugins'))
        .catch(() => vscode.commands.executeCommand('markdown.preview.refresh'));
    })
  );

  return {
    extendMarkdownIt(md) {
      channel.appendLine('extendMarkdownIt called');
      return createMarkdownItPlugin(getExtensionConfig, (line) => channel.appendLine(line))(md);
    },
  };
};
exports.createMarkdownItPlugin = createMarkdownItPlugin;
exports.escapeHtml = escapeHtml;
exports.DEFAULT_TOOLBAR_ITEMS = DEFAULT_TOOLBAR_ITEMS;
