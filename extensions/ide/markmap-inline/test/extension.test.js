const test = require('node:test');
const assert = require('node:assert/strict');
const { createMarkdownItPlugin, DEFAULT_TOOLBAR_ITEMS } = require('../src/extension.js');

function createMockMd(config = {}) {
  const md = {
    renderer: {
      rules: {
        fence(tokens, idx) {
          return `<pre>${tokens[idx].content}</pre>`;
        },
      },
    },
  };
  createMarkdownItPlugin(() => ({
    get(key, fallback) {
      return key in config ? config[key] : fallback;
    },
  }))(md);
  return md;
}

function render(md, content, info = 'markmap') {
  return md.renderer.rules.fence([{ info, content }], 0, {}, {}, {});
}

function parseAttrs(html) {
  const tag = /^<div class="markmap-inline"([^>]*)>/.exec(html);
  assert.ok(tag, 'container tag should be rendered');
  const attrs = {};
  for (const [, key, value] of tag[1].matchAll(/ ([a-z-]+)="([^"]*)"/g)) {
    attrs[key] = value.replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  }
  return attrs;
}

test('non-markmap fences keep the original renderer', () => {
  const md = createMockMd();
  assert.equal(render(md, 'const a = 1;', 'js'), '<pre>const a = 1;</pre>');
  assert.equal(render(md, 'plain', ''), '<pre>plain</pre>');
});

test('markmap fence renders container with default options', () => {
  const html = render(createMockMd(), '# Root\n## Branch');
  const attrs = parseAttrs(html);
  assert.equal(attrs['data-theme'], 'minimal');
  assert.equal(attrs['data-height'], '420');
  assert.equal(attrs['data-toolbar'], 'true');
  assert.equal(attrs['data-color-scheme'], 'auto');
  assert.deepEqual(JSON.parse(attrs['data-options']), { theme: 'minimal' });
  assert.deepEqual(JSON.parse(attrs['data-toolbar-items']), DEFAULT_TOOLBAR_ITEMS);
  assert.ok(html.includes('<script type="text/markdown"># Root\n## Branch</script>'));
});

test('markmap fence applies settings, defaultOptions and escapes attributes', () => {
  const config = {
    defaultTheme: 'classic',
    height: 600,
    toolbar: false,
    colorScheme: 'dark',
    defaultOptions: { color: ['#0056ff', '#26cd6d'], colorDepth: 2 },
    toolbarItems: ['fit', 'copy-png'],
  };
  const attrs = parseAttrs(render(createMockMd(config), '# Root'));
  assert.equal(attrs['data-theme'], 'classic');
  assert.equal(attrs['data-height'], '600');
  assert.equal(attrs['data-toolbar'], 'false');
  assert.equal(attrs['data-color-scheme'], 'dark');
  assert.deepEqual(JSON.parse(attrs['data-options']), {
    color: ['#0056ff', '#26cd6d'], colorDepth: 2, theme: 'classic',
  });
  assert.deepEqual(JSON.parse(attrs['data-toolbar-items']), ['fit', 'copy-png']);
  const escaped = parseAttrs(render(createMockMd({ defaultTheme: '" onload="x' }), '# Root'));
  assert.equal(escaped['data-theme'], '" onload="x');
});

test('customCss is serialized and escaped for preview token overrides', () => {
  const css = '.markmap-inline markmap-view { --mm-edge: #0056ff; }';
  const attrs = parseAttrs(render(createMockMd({ customCss: css }), '# Root'));
  assert.equal(attrs['data-custom-css'], css);
  const escaped = parseAttrs(render(createMockMd({ customCss: '" onload="x' }), '# Root'));
  assert.equal(escaped['data-custom-css'], '" onload="x');
});

test('raw markdown is not HTML-escaped but closing script tags are neutralized', () => {
  const html = render(createMockMd(), '# A & B\n<script>bad</script>');
  assert.ok(html.includes('# A & B'));
  assert.ok(html.includes('<\\/script>'));
  assert.ok(!html.includes('</script>bad'));
});

test('activation exports a factory', () => {
  const ext = require('../src/extension.js');
  assert.equal(typeof ext.activate, 'function');
  assert.equal(typeof ext.createMarkdownItPlugin, 'function');
  assert.ok(DEFAULT_TOOLBAR_ITEMS.includes('copy-png'));
  assert.ok(DEFAULT_TOOLBAR_ITEMS.includes('copy-svg'));
  assert.ok(DEFAULT_TOOLBAR_ITEMS.includes('copy-markdown'));
  assert.ok(!DEFAULT_TOOLBAR_ITEMS.some((item) => item.startsWith('download-')));
});

test('settings schema covers markmap options and toolbar items', () => {
  const manifest = require('../package.json');
  const props = manifest.contributes.configuration.properties;
  const optionKeys = [
    'foldLevel', 'wrapWidth', 'levelGap', 'siblingGap', 'zoom', 'pan',
    'fitPadding', 'fitMaxScale', 'minScale', 'maxScale', 'duration',
    'layout', 'direction', 'color', 'colorDepth',
  ];
  for (const key of optionKeys) {
    assert.ok(props['markmapInline.defaultOptions'].properties[key], `missing defaultOptions.${key}`);
  }
  for (const key of DEFAULT_TOOLBAR_ITEMS) {
    assert.ok(props['markmapInline.toolbarItems'].items.enum.includes(key), `missing toolbar item ${key}`);
  }
  assert.deepEqual(props['markmapInline.toolbarItems'].default, DEFAULT_TOOLBAR_ITEMS);
  assert.equal(props['markmapInline.customCss'].type, 'string');
  assert.ok(props['markmapInline.defaultTheme'].enum.includes('minimal-colored'));
  assert.ok(props['markmapInline.defaultOptions'].properties.theme.enum.includes('minimal-colored'));
});

test('minimal-colored theme assigns branch colors in document order', async () => {
  const { createMinimalColoredTheme, MINIMAL_COLORED_THEME, DEFAULT_PALETTE } =
    await import('../src/minimal-colored.mjs');
  const theme = createMinimalColoredTheme({ color: ['#0056ff', '#26cd6d', '#ff9501'] });
  assert.equal(theme.name, MINIMAL_COLORED_THEME);
  assert.equal(theme.tokens['mm-branch-0'], '#0056ff');
  assert.equal(theme.tokens['mm-toggle-bg'], '#fff');
  assert.deepEqual(createMinimalColoredTheme().tokens['mm-branch-0'], DEFAULT_PALETTE[0]);
  const stroke = (path) => theme.edge.render(
    { x: 0, y: 0 }, { x: 10, y: 10 }, { node: { path } }
  )[0].stroke;
  assert.equal(stroke(['root', 'A', 'A1']), 'var(--mm-branch-0)');
  assert.equal(stroke(['root', 'B', 'B1']), 'var(--mm-branch-1)');
  assert.equal(stroke(['root', 'C']), 'var(--mm-branch-2)');
  assert.equal(stroke(['root', 'A', 'A2']), 'var(--mm-branch-0)');
  const circle = theme.node.render({}, { width: 40, height: 20 }, {
    path: ['root', 'A'], direction: 'right', folded: false, hasChildren: true,
  })[0];
  assert.equal(circle.fill, 'var(--mm-toggle-bg)');
  assert.equal(circle.stroke, 'var(--mm-branch-0)');
  assert.equal(theme.configure({ color: ['#f00', '#0f0'] }).tokens['mm-branch-1'], '#0f0');
});

test('changing markmapInline settings refreshes the Markdown preview', async () => {
  const Module = require('node:module');
  const extPath = require.resolve('../src/extension.js');
  const commands = [];
  let configListener;
  const vscode = {
    window: { createOutputChannel: () => ({ appendLine() {}, dispose() {} }) },
    workspace: {
      getConfiguration: () => ({ get: (_k, fallback) => fallback }),
      onDidChangeConfiguration: (fn) => { configListener = fn; return { dispose() {} }; },
    },
    commands: { executeCommand: async (id) => { commands.push(id); } },
  };
  const origLoad = Module._load;
  const origExt = require.cache[extPath];
  delete require.cache[extPath];
  Module._load = function (request, ...args) {
    return request === 'vscode' ? vscode : origLoad.call(this, request, ...args);
  };
  try {
    require(extPath).activate({ subscriptions: [] });
    configListener({ affectsConfiguration: (key) => 'markmapInline.toolbar'.startsWith(key) });
    configListener({ affectsConfiguration: () => false });
    await new Promise((resolve) => setImmediate(resolve));
    assert.deepEqual(commands, ['markdown.api.reloadPlugins']);
  } finally {
    Module._load = origLoad;
    delete require.cache[extPath];
    if (origExt) require.cache[extPath] = origExt;
  }
});
