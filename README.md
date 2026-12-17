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

An OpenCode V2 CLI theme lives in [`opencode-theme/voltdark.json`](opencode-theme/voltdark.json).
It maps the VS Code palette to OpenCode's semantic tokens, with dark and light modes.
The theme file is also attached to each GitHub Release.

**Install globally:**

```bash
mkdir -p ~/.config/opencode/themes
cp opencode-theme/voltdark.json ~/.config/opencode/themes/voltdark.json
# Then in OpenCode: /themes → voltdark
# Or run: ./opencode-theme/install.sh --use
```

**Install per-project:**

```bash
mkdir -p .opencode/themes
cp opencode-theme/voltdark.json .opencode/themes/voltdark.json
# Then select voltdark with /themes
```

OpenCode V2 stores theme selection globally in `~/.config/opencode/cli.json`;
project-local theme files make a theme available but do not select it automatically.
The installer preserves existing CLI settings; choose the theme with `/themes` if needed.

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

See the [Rex theme settings](https://www.superlogical.com/rex/docs/reference/mac-settings#themes) for details. The Ghostty theme is also attached to each GitHub Release.

## Releasing

Pushing a `v*` tag publishes to the VS Code Marketplace. The version in
`package.json` must be new to the Marketplace, and the GitHub Actions repository
secret `VSCE_PAT` must be configured. After publishing, the workflow creates a
GitHub Release with the VSIX and the OpenCode and Ghostty/Rex theme files.

Microsoft plans to retire global Azure DevOps PATs on January 27, 2027; the
VS Code job will need [trusted publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#publish-with-github-actions-and-trusted-publishing) before then.

## Feedback & Contributions

If you find any issues or have suggestions for improvements, please open an issue on the [GitHub repository](https://github.com/milinbhakta/voltdark).

## License

This project is licensed under the MIT License.

**Enjoy coding with VoltDark!**
