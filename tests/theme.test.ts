import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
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
  assert.deepEqual(Object.keys(openCodeTheme).sort(), ['$schema', 'base', 'dark', 'light']);

  for (const mode of ['dark', 'light'] as const) {
    const hues = openCodeTheme[mode].hue;
    for (const name of ['gray', 'blue', 'cyan', 'green', 'yellow', 'red', 'purple']) {
      for (let step = 100; step <= 900; step += 100) {
        assert.match(hues[name][step], hexColor, `Invalid ${mode} hue ${name}.${step}`);
      }
    }
    for (const name of ['orange', 'accent', 'interactive', 'neutral']) {
      const target = /^\$hue\.(\w+)$/.exec(hues[name]);
      assert.ok(target && hues[target[1]], `Invalid ${mode} hue alias ${name}`);
    }
  }

  const dark = openCodeTheme.dark.hue;
  assert.equal(dark.blue[400], voltDarkPalette.primary);
  assert.equal(dark.cyan[400], voltDarkPalette.secondary);
  assert.equal(dark.green[400], voltDarkPalette.accent);
  assert.equal(dark.yellow[400], voltDarkPalette.syntax.function);
  assert.equal(dark.red[400], voltDarkPalette.syntax.keyword);
  assert.equal(dark.purple[400], voltDarkPalette.syntax.number);
  assert.equal(dark.gray[100], voltDarkPalette.ui.foreground);
  assert.equal(dark.gray[200], voltDarkPalette.editor.foreground);
  assert.equal(dark.gray[900], voltDarkPalette.ui.background);

  for (const token of ['comment', 'keyword', 'function', 'variable', 'string', 'number', 'type', 'operator', 'punctuation']) {
    assert.ok(openCodeTheme.base.syntax[token], `Missing syntax token ${token}`);
  }
  assert.equal(openCodeTheme.base.background.base, '$hue.neutral.900');
  assert.equal(openCodeTheme.base.syntax.string, '$hue.green.400');
});

test('OpenCode installer activates V2 without overwriting existing settings', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'voltdark-installer-'));
  try {
    const env = { ...process.env, HOME: dir, XDG_CONFIG_HOME: path.join(dir, 'config') };
    const script = path.join(root, 'opencode-theme', 'install.sh');
    const config = path.join(dir, 'config', 'opencode', 'cli.json');
    const run = () => {
      const result = spawnSync('bash', [script, '--use'], { env, encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
    };

    run();
    assert.deepEqual(JSON.parse(fs.readFileSync(config, 'utf8')).theme, { name: 'voltdark', mode: 'dark' });
    assert.ok(fs.existsSync(path.join(dir, 'config', 'opencode', 'themes', 'voltdark.json')));

    const existing = '{"theme":{"name":"another"},"animations":false}\n';
    fs.writeFileSync(config, existing);
    run();
    assert.equal(fs.readFileSync(config, 'utf8'), existing);

    fs.unlinkSync(config);
    const legacy = path.join(dir, 'config', 'opencode', 'tui.json');
    fs.writeFileSync(legacy, '{"theme":"old"}\n');
    run();
    assert.equal(fs.existsSync(config), false);
    assert.equal(fs.readFileSync(legacy, 'utf8'), '{"theme":"old"}\n');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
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
