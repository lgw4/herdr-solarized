# Solarized for Herdr

A Herdr layout built around Ethan Schoonover's [Solarized](https://ethanschoonover.com/solarized/) palette. It ships a matched light and dark theme, follows the system appearance, and swaps between them live. The layout uses Herdr's default sidebar and tab chrome, with a 46 px tab bar, an inset terminal with a blue focus outline in splits, a collapsible Files/Changes panel, and a 28 px status strip under the work column.

| Light | Dark |
|---|---|
| ![Solarized light](preview.png) | ![Solarized dark](preview-dark.png) |

The terminal previews show illustrative content. A fresh install shows whatever shell or agent is running.

## Features

- **Light and dark as a pair.** `solarized-light` and `solarized-dark` switch with the system appearance, or with `appearance` in `settings.json`. No restart.
- **The default layout's options.** Pane gaps, Sidebar button, Space marks, and Helpers appear in **Settings → Look** and work as they do in Herdr's default layout.
- **Default sidebar and tabs.** The shipped `sheet-side` and `sheet-tabs` mods provide the search field, sidebar toggle, machine grouping, helpers, tab menu, and Files/Changes buttons. Spaces is capped at 220 px so Agents gets the remaining sidebar height.
- **Typography you can change.** Solarized defaults to JetBrains Mono 13 px, weight 400, 115% line height, and cell width 1. A Typography option switches to your own **Size and fonts** settings.
- **Canonical palette.** The full 16-color Solarized ANSI palette and canonical base tones, with accessible UI tints where small text needs more contrast. Geist for the UI.
- **One blue accent.** Focus, selection, working status, and interactive controls use Solarized blue or its accessible tint; everything else stays in the base tones.
- **Quiet panes.** Every pane has a 30 px header and a 10 px inset. A lone pane has no outline; in a split, the focused pane gets a 1 px blue outline and unfocused panes are veiled 28%.
- **Clear selection.** Selected rows use a stronger blue wash, terminal selection has a distinct blue-tinted background, and Space marks defaults to Letter so spaces do not rely on color alone.
- **Files and Changes.** A resizable side panel using Herdr's shipped `files` and `changes` mods in bare mode.
- **Status strip.** Machine, git branch, agent count, blocked count, and the command palette hint, under the work column beside the sidebar footer.

## Requirements

- Herdr 0.1.21 or newer. The layout was built and checked against 0.1.21.
- The mods Herdr ships: `sheet-side`, `sheet-tabs`, `pane`, `files`, `changes`, and `workspace-status`.
- JetBrains Mono and Geist, both bundled with Herdr.

## Install

### Through Herdr

Ask Herdr's agent:

```
Read ~/.config/herdr-app/AGENTS.md, then add this layout: https://github.com/lgw4/herdr-solarized/tree/main
```

Solarized uses only shipped mods, but the generic install does not copy themes. If the two Solarized theme files are missing afterward, copy them yourself (see below).

### Manually

```sh
git clone https://github.com/lgw4/herdr-solarized.git
cd herdr-solarized

HERDR_HOME="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"

cp layouts/solarized.json "$HERDR_HOME/layouts/"
cp themes/solarized-light.json themes/solarized-dark.json "$HERDR_HOME/themes/"

herdr-app do layout.switch --name solarized
```

The layout appears immediately; no restart is needed.

> **Name clashes:** do not overwrite existing `solarized-light` or `solarized-dark` theme files. Rename the copies and update the `theme` values in `layouts/solarized.json` first. `RECIPE.md` lists every reference to change.

## Layout options

The layout declares the same four options as Herdr's default layout, plus a Solarized-only Typography option. They appear in **Settings → Look** while Solarized is active.

| Option | Choices | Default | Effect |
|---|---|---|---|
| Pane gaps | Off, 4, 8, 12 | Off | Space between split panes. |
| Sidebar button | Fold to rail, Hide | Fold to rail | What the sidebar toggle does. Hide adds a restore button to the tab bar. |
| Space marks | Color, Letter | Letter | Whether spaces show a color dot or a lettered square. |
| Helpers | Show, Folded | Show | Whether an agent's helpers start shown or folded. Your own folds are kept. |
| Typography | Solarized, My settings | Solarized | **Solarized** keeps JetBrains Mono 13, weight 400, 115% line height, and cell width 1. **My settings** releases those fields to the global **Size and fonts** controls. |

## Choose the appearance

By default the layout follows the system. To pin one half, edit `settings.json`:

```json
{ "appearance": "dark" }
```

Use `"light"` for the light half, or remove the key to follow the system again. The theme picker overrides the pair temporarily and stays on the layout.

## What's in this repository

| Path | Purpose |
|---|---|
| `layouts/solarized.json` | The layout: node tree, options, sizes, pane frame, fonts, and theme pair. |
| `themes/solarized-light.json` | Light theme colors and ANSI palette. |
| `themes/solarized-dark.json` | Dark theme colors and ANSI palette. |
| `RECIPE.md` | The full build recipe: every size, color, behavior, and caveat. |
| `preview.png`, `preview-dark.png` | Screenshots, light and dark. |

There is no `keys.json` and no custom mod; the layout adds no shortcuts.

## Uninstall

Switch to another layout, then remove the installed pieces:

```sh
HERDR_HOME="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"
rm "$HERDR_HOME/layouts/solarized.json"
rm "$HERDR_HOME/themes/solarized-light.json" "$HERDR_HOME/themes/solarized-dark.json"
```

If an older install copied `mods/solarized-head`, remove it too:

```sh
rm -R "$HERDR_HOME/mods/solarized-head"
```

## Credits

The palette is [Solarized](https://ethanschoonover.com/solarized/) by Ethan Schoonover. Built for [Herdr](https://herdr.dev).

## License

MIT. See [LICENSE](LICENSE).
