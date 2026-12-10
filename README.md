# Solarized for Herdr

A Herdr layout built around Ethan Schoonover's [Solarized](https://ethanschoonover.com/solarized/) palette. It ships a matched light and dark theme, follows the system appearance, and swaps between them live. The window is a 260 px sidebar for spaces and agents, a 46 px tab bar, a framed terminal card, a collapsible Files/Changes panel, and a 28 px status strip.

| Light | Dark |
|---|---|
| ![Solarized light](preview.png) | ![Solarized dark](preview-dark.png) |

The terminal previews show an illustrative palette. A fresh install shows whatever shell or agent is running.

## Features

- **Light and dark as a pair.** `solarized-light` and `solarized-dark` switch with the system appearance, or with `appearance` in `settings.json`. No restart.
- **Canonical colors.** Solarized base tones and the full 16-color ANSI palette, at JetBrains Mono 13 px. Geist for the UI.
- **One blue accent.** Focus, selection, working status, and interactive controls use Solarized blue; everything else stays in the base tones.
- **Live sidebar.** Spaces, agent groups, working/blocked/done/idle marks, pinning, reordering, and a compact rail below 160 px.
- **Framed panes.** Every pane is a rounded card with a 30 px header. The focused pane gets a blue border; the others are veiled.
- **Files and Changes.** A resizable side panel using Herdr's shipped `files` and `changes` mods in bare mode.
- **Status strip.** Machine, git branch, agent count, blocked count, and the command palette hint.

## Requirements

- Herdr 0.1.21 or newer. The layout was built and checked against 0.1.21.
- The seven mods Herdr already ships: `spaces`, `agents`, `tabs`, `pane`, `files`, `changes`, and `workspace-status`.
- JetBrains Mono and Geist, both bundled with Herdr.

## Install

### Through Herdr

Ask Herdr's agent to add this layout:

```
herdr.dev/layouts/lgw4/solarized
```

or install from the GitHub URL. Herdr's generic installer copies the layout file and mod folders but not `themes/`, so copy both theme files yourself (see below) if they are missing afterward.

### Manually

```sh
git clone https://github.com/lgw4/herdr-solarized.git
cd herdr-solarized

HERDR_HOME="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"

cp layouts/solarized.json "$HERDR_HOME/layouts/"
cp -R mods/solarized-head "$HERDR_HOME/mods/"
cp themes/solarized-light.json themes/solarized-dark.json "$HERDR_HOME/themes/"

herdr-app check "$HERDR_HOME/mods/solarized-head"
herdr-app do layout.switch --name solarized
```

The layout appears immediately; no restart is needed.

> **Name clashes:** do not overwrite an existing `solarized-head` mod or `solarized-light` / `solarized-dark` theme. Rename the copies and update the `mod` and `theme` values in `layouts/solarized.json` first. `RECIPE.md` lists every reference to change.

## Choose the appearance

By default the layout follows the system. To pin one half, edit `settings.json`:

```json
{ "appearance": "dark" }
```

Use `"light"` for the light half, or remove the key to follow the system again. The theme picker overrides the pair temporarily and stays on the layout.

## What's in this repository

| Path | Purpose |
|---|---|
| `layouts/solarized.json` | The layout: node tree, sizes, pane frame, fonts, and theme pair. |
| `mods/solarized-head/` | The one custom mod: sun mark, `SOLARIZED` wordmark, and eight accent chips. |
| `themes/solarized-light.json` | Light theme colors and ANSI palette. |
| `themes/solarized-dark.json` | Dark theme colors and ANSI palette. |
| `RECIPE.md` | The full build recipe: every size, color, behavior, and caveat. |
| `preview.png`, `preview-dark.png` | Screenshots, light and dark. |

There is no `keys.json`; the layout adds no shortcuts.

## Uninstall

Switch to another layout, then remove the three installed pieces:

```sh
HERDR_HOME="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"
rm "$HERDR_HOME/layouts/solarized.json"
rm -R "$HERDR_HOME/mods/solarized-head"
rm "$HERDR_HOME/themes/solarized-light.json" "$HERDR_HOME/themes/solarized-dark.json"
```

## Credits

The palette is [Solarized](https://ethanschoonover.com/solarized/) by Ethan Schoonover. Built for [Herdr](https://herdr.dev).

## License

MIT. See [LICENSE](LICENSE).
