import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { voltDarkPalette } from '../scripts/palette.js';
import { buildTheme } from '../scripts/theme-builder.js';

const root = path.resolve(process.cwd());

const hexColor = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i;

const collectStrings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
};

test('generated Volt Dark theme is synchronized with source', () => {
  const generated = buildTheme({
    name: 'Volt Dark',
    type: 'dark',
    palette: voltDarkPalette,
    semanticHighlighting: true,
  });
  const committed = JSON.parse(
    fs.readFileSync(path.join(root, 'themes', 'volt-dark.json'), 'utf8'),
  );

  assert.deepEqual(committed, generated);
});

test('Volt Dark theme uses valid color values', () => {
  const generated = buildTheme({
    name: 'Volt Dark',
    type: 'dark',
    palette: voltDarkPalette,
  });

  for (const value of collectStrings(generated)) {
    if (value.startsWith('#')) assert.match(value, hexColor, `Invalid color: ${value}`);
  }
});

test('Volt Dark public theme files are valid JSON', () => {
  for (const file of ['themes/volt-dark.json', 'opencode-theme/voltdark.json']) {
    assert.doesNotThrow(() => {
      JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
    }, `${file} must contain valid JSON`);
  }
});

test('OpenCode theme maps VoltDark palette values', () => {
  const file = path.join(root, 'opencode-theme', 'voltdark.json');
  const openCodeTheme = JSON.parse(fs.readFileSync(file, 'utf8'));

  assert.equal(openCodeTheme.$schema, 'https://opencode.ai/theme.json');
  assert.equal(openCodeTheme.defs.volt_blue, voltDarkPalette.primary);
  assert.equal(openCodeTheme.defs.volt_cyan, voltDarkPalette.secondary);
  assert.equal(openCodeTheme.defs.volt_lime, voltDarkPalette.accent);
  assert.equal(openCodeTheme.defs.volt_gold, voltDarkPalette.syntax.function);
  assert.equal(openCodeTheme.defs.volt_red, voltDarkPalette.syntax.keyword);
  assert.equal(openCodeTheme.defs.volt_pink, voltDarkPalette.syntax.number);
  assert.equal(openCodeTheme.defs.volt_white, voltDarkPalette.ui.foreground);
  assert.equal(openCodeTheme.defs.volt_fg, voltDarkPalette.editor.foreground);
  assert.equal(openCodeTheme.defs.volt_bg, voltDarkPalette.ui.background);

  const requiredTokens = [
    'primary', 'secondary', 'accent', 'error', 'warning', 'success', 'info',
    'text', 'textMuted', 'background', 'diffAdded', 'diffRemoved',
    'markdownText', 'syntaxComment', 'syntaxKeyword', 'syntaxFunction',
    'syntaxVariable', 'syntaxString', 'syntaxNumber', 'syntaxType',
  ] as const;

  for (const token of requiredTokens) {
    assert.ok(openCodeTheme.theme[token]?.dark, `Missing dark value for ${token}`);
    assert.ok(openCodeTheme.theme[token]?.light, `Missing light value for ${token}`);
  }

  assert.deepEqual(openCodeTheme.theme.background, {
    dark: 'volt_bg',
    light: '#ffffff',
  });
  assert.deepEqual(openCodeTheme.theme.syntaxString, {
    dark: 'volt_lime',
    light: '#4a7a00',
  });
});

test('Ghostty theme maps VoltDark terminal and editor colors', () => {
  const file = path.join(root, 'ghostty-theme', 'VoltDark');
  const settings = new Map<string, string>();

  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const paletteMatch = /^palette = (\d+)=(#[0-9a-f]{6})$/i.exec(line);
    if (paletteMatch) {
      settings.set(`palette = ${paletteMatch[1]}`, paletteMatch[2]);
      continue;
    }

    const settingMatch = /^([^=]+) = (#[0-9a-f]{6})$/i.exec(line);
    if (settingMatch) settings.set(settingMatch[1], settingMatch[2]);
  }

  const terminal = voltDarkPalette.terminal;
  const expectedPalette: Record<number, string> = {
    0: terminal.black,
    1: terminal.red,
    2: terminal.green,
    3: terminal.yellow,
    4: terminal.blue,
    5: terminal.magenta,
    6: terminal.cyan,
    7: terminal.white,
    8: terminal.brightBlack,
    9: terminal.brightRed,
    10: terminal.brightGreen,
    11: terminal.brightYellow,
    12: terminal.brightBlue,
    13: terminal.brightMagenta,
    14: terminal.brightCyan,
    15: terminal.brightWhite,
  };

  for (const [index, color] of Object.entries(expectedPalette)) {
    assert.equal(settings.get(`palette = ${index}`), color);
  }

  assert.equal(settings.get('background'), voltDarkPalette.editor.background);
  assert.equal(settings.get('foreground'), voltDarkPalette.editor.foreground);
  assert.equal(settings.get('cursor-color'), voltDarkPalette.editor.cursor);
  assert.equal(settings.get('cursor-text'), voltDarkPalette.editor.cursorBackground);
  assert.equal(settings.get('selection-foreground'), voltDarkPalette.ui.foreground);
});
