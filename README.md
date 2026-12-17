# VoltDark Theme

VoltDark is a sleek, modern dark theme for Visual Studio Code that blends deep black backgrounds with vibrant, high-contrast syntax highlighting. Designed for developers who prefer a bold and focused workspace, it features electric blue accents and luminous lime-yellow strings (#cdff5c) that make code elements pop without overwhelming the eyes.

## Features

- **Deep Black Background**: Pure black base for reduced eye strain and OLED display optimization
- **High-Contrast Syntax**: Carefully selected color palette for maximum readability
- **Electric Blue Accents**: Distinctive blue highlights (#87B1C8) for interface elements 
- **Vibrant Strings**: Luminous lime-yellow (#cdff5c) strings that stand out beautifully
- **Semantic Highlighting**: Enhanced code comprehension with semantic token coloring

## Inspiration

VoltDark draws inspiration from:
- The [Syntax.fm VS Code Theme](https://marketplace.visualstudio.com/items?itemName=sarah.syntax-highlight) and its vibrant color palette from the popular web development podcast
- The [JustBlack VS Code Theme](https://marketplace.visualstudio.com/items?itemName=nur.just-black), with its minimalist approach and true black backgrounds

## Installation

1. Launch Visual Studio Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "VoltDark"
4. Click Install
5. Select the theme via:
   - File > Preferences > Color Theme (or Ctrl+K Ctrl+T)
   - Select "Volt Dark" from the dropdown

## Screenshots

*Screenshots coming soon*

## VoltDark for opencode

An opencode TUI port of VoltDark lives in [`opencode-theme/voltdark.json`](opencode-theme/voltdark.json).
It maps the VS Code palette (pure-black `#000000` background, electric-blue
`#87B1C8` accents, lime-yellow `#cdff5c` strings, cyan `#6dfff8` types,
gold `#fabf46` functions, red `#eb5757` keywords, pink `#cf256d` numbers) to
all 50 opencode theme tokens, with a readable light-mode fallback.

**Use in this project:** already wired via `.opencode/themes/voltdark.json` +
`.opencode/tui.json` (`{ "theme": "voltdark" }`). Launch `opencode` here and
run `/themes` → `voltdark`.

**Install globally:**

```bash
mkdir -p ~/.config/opencode/themes
cp opencode-theme/voltdark.json ~/.config/opencode/themes/voltdark.json
# then in opencode TUI: /themes → voltdark
# or: ./opencode-theme/install.sh --use
```

**Install per-project:**

```bash
mkdir -p .opencode/themes
cp opencode-theme/voltdark.json .opencode/themes/voltdark.json
# optional: echo '{ "$schema": "https://opencode.ai/tui.json", "theme": "voltdark" }' > .opencode/tui.json
```

## VoltDark for Ghostty

A Ghostty theme is available at [`ghostty-theme/VoltDark`](ghostty-theme/VoltDark).
Install it in Ghostty's user themes directory and select it by name:

```bash
mkdir -p ~/.config/ghostty/themes
cp ghostty-theme/VoltDark ~/.config/ghostty/themes/VoltDark
```

Add `theme = VoltDark` to your Ghostty configuration, then reload the
configuration.

## VoltDark for Rex

Rex can import the existing [Ghostty theme](ghostty-theme/VoltDark) directly:

1. Open Rex Settings > Themes > Import Theme.
2. Select `ghostty-theme/VoltDark` from this repository.
3. Under Settings > Themes > Dark Mode, select VoltDark.

See the [Rex theme settings](https://www.superlogical.com/rex/docs/reference/mac-settings#themes) for details.

## Feedback & Contributions

If you find any issues or have suggestions for improvements, please open an issue on the [GitHub repository](https://github.com/milinbhakta/voltdark).

## License

This project is licensed under the MIT License.

**Enjoy coding with VoltDark!**
