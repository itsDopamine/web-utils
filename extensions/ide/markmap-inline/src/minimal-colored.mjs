import { validators } from '@markmap/core';
import { minimalTheme } from '@markmap/render';

export const MINIMAL_COLORED_THEME = 'minimal-colored';
export const DEFAULT_PALETTE = ['#0056ff', '#26cd6d', '#ff9501', '#a855f7', '#00b4d8', '#e11d48'];

function branchTokens(colors) {
  return Object.fromEntries(colors.map((color, index) => [`mm-branch-${index}`, color]));
}

function sequentialColorOf(colors, colorDepth) {
  const assigned = new Map();
  return (path) => {
    const depth = colorDepth > 0 ? Math.min(colorDepth, path.length) : path.length;
    const key = path.slice(0, depth).join('\0');
    let index = assigned.get(key);
    if (index === undefined) {
      index = assigned.size % colors.length;
      assigned.set(key, index);
    }
    return `var(--mm-branch-${index})`;
  };
}

export function createMinimalColoredTheme(options = {}) {
  const colors = Array.isArray(options.color) && options.color.length
    ? options.color
    : DEFAULT_PALETTE;
  const colorDepth = options.colorDepth ?? 2;
  const colorOf = sequentialColorOf(colors, colorDepth);
  const tokens = {
    ...minimalTheme.tokens,
    ...branchTokens(colors),
    'mm-edge': colors[0],
    'mm-toggle-bg': '#fff',
  };
  const darkTokens = {
    ...minimalTheme.darkTokens,
    ...branchTokens(colors),
    'mm-edge': colors[0],
    'mm-toggle-bg': '#fff',
  };
  return {
    name: MINIMAL_COLORED_THEME,
    tokens,
    darkTokens,
    options: {
      color: validators.colors(),
      colorDepth: validators.number(0, true),
    },
    configure: (next) => createMinimalColoredTheme({ ...options, ...next }),
    font: minimalTheme.font,
    codeFontFamily: minimalTheme.codeFontFamily,
    textFill: 'var(--mm-text)',
    node: {
      ...minimalTheme.node,
      render(node, box, ctx) {
        return minimalTheme.node.render(node, box, ctx).map((shape) => ({
          ...shape,
          fill: ctx.folded ? colorOf(ctx.path) : 'var(--mm-toggle-bg)',
          stroke: colorOf(ctx.path),
        }));
      },
    },
    edge: {
      render(from, to, ctx) {
        return minimalTheme.edge.render(from, to, ctx).map((shape) => ({
          ...shape,
          stroke: colorOf(ctx.node.path),
        }));
      },
    },
  };
}
