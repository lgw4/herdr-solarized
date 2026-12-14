# Solarized

A Herdr layout that follows the system appearance with a matched pair of Ethan Schoonover's Solarized themes. It keeps Herdr's default sidebar and tab chrome, so the default four layout options plus a Solarized Typography choice work here: the shipped `sheet-side` and `sheet-tabs` mods, skinned in Solarized. The structure is the same in both halves: a teal or sand chrome frame around one quiet terminal surface, a 260 px sidebar with spaces and agents on the left, a 46 px tab bar across the work column, a terminal inset 10 px with a 30 px pane header and a blue focus outline in splits, and a 28 px status strip under the work column. The terminal uses the canonical Solarized ANSI colors; its type defaults to JetBrains Mono 13 px and can follow the person's Size and fonts settings through the Typography option. The UI keeps to the Solarized base tones, with an accessible Solarized-blue tint as the only interactive accent and accessible tints for status text where canonical accents fall below 4.5:1. The layout's own files are one JSON file and two theme files; it reuses six shipped mods.

![Solarized](preview.png)

The first image is the light appearance. The dark appearance is the same window with the other half of the theme pair:

![Solarized dark](preview-dark.png)

The palette is [Solarized](https://ethanschoonover.com/solarized/) by Ethan Schoonover. The previews' terminal content is illustrative, not part of the layout: see Watch out.

**What you see:**

- **Window.** No system title bar. On macOS the native traffic lights sit at (14, 16) over the sidebar top; the shipped sidebar top keeps its controls on the right, clear of them. The root is a column holding a body row that fills the height. The body row is the 260 px sidebar and the work column, divided by 1 px of `border` (`#93a1a1` light, `#586e75` dark). The work column stacks the 46 px tab bar, the work body, and the 28 px status strip; the sidebar runs down to a 28 px footer aligned with the strip. The sidebar can be dragged between 44 and 420 px.
- **Appearance.** The light half uses base3 `#fdf6e3` for the canvas and terminal, base2 `#eee8d5` for chrome and bars, base1 `#93a1a1` for borders, base03 `#002b36` for foreground, base02 `#073642` for muted labels, dim metadata, and terminal text, and base01 `#586e75` for the idle ring. The dark half uses base03 `#002b36` for the canvas and terminal, base02 `#073642` for chrome and bars, base01 `#586e75` for borders, base2 `#eee8d5` for foreground and terminal text, base1 `#93a1a1` for muted labels and dim metadata, and base0 `#839496` for the idle ring and input border. The ANSI palette is canonical and identical in both. UI accent and status roles (`accent`, `solid`, `working`, `blocked`, `done`, `unknown`) use accessible tints of the Solarized accents; the light tints are darker and the dark tints lighter than the canonical accents, and dark `accent_foreground` and `solid_foreground` use base03. `foreground`, `muted`, `dim`, `accent`, `solid`, `working`, `blocked`, `done`, and `unknown` clear 4.5:1 on `canvas`, `chrome`, and `raised`; terminal text clears 4.5:1 on the terminal background and on the terminal selection background; and `blocked` text clears 4.5:1 on its 15% tinted pill over `canvas`, `chrome`, `raised`, and `hover` (4.2:1 light and 4.0:1 dark over the stronger `selected` wash). Terminal selection uses a 30% Solarized-blue tint over the terminal background (`#bcd6de` light, `#0b4865` dark): 1.41:1 and 1.52:1 against the background, with terminal text at 8.55:1 and 8.05:1. The `selected` row wash is 30% blue (`#268bd24d`), compositing to `#b2ccd4` light and `#10506d` dark over chrome, clearly stronger than the hover washes.
- **Sidebar top.** 46 px tall, `chrome`, and the window drag handle. The shipped `sheet-side` top draws a 28 px search field (`Search or run`, with the command-palette shortcut when the width allows) and a 26 px sidebar toggle at the right. The toggle's icon and tooltip follow the Sidebar button option: Expand sidebar in the rail, Fold sidebar or Hide sidebar when open. On windowed macOS with native traffic lights and `titlebar: none`, the row is clear on the left so the lights show; the search field moves to the top of the Spaces list. In the rail on windowed macOS the row is blank; on other systems it centers the toggle.
- **Spaces.** The shipped `sheet-side` Spaces list, sharing the sidebar height with Agents behind a 1 px `border` divider. Spaces has weight 1 and is capped at 220 px, enough for its heading and about six rows; Agents has weight 2 and takes the remaining sidebar height. Both keep a 90 px minimum, and the divider stays draggable. A 30 px heading row has an 11.5 px `dim` "Spaces" label and a 26 px + button. Rows are 30 px (28 px for worktrees), 8 px horizontal padding, radius 7, gap 9. The active row is the 30% blue `selected` wash; hover is the lighter `hover` wash. Space marks defaults to Letter, showing an 18 px radius-5 letter square with the space's first letter (or emoji); choosing Color shows a 9 px rounded-3 color dot (or a 13 px emoji when the name starts with one). A worktree row is indented 22 px with a 13 px branch icon. Spaces on other machines get 26 px machine headers with a 13 px monitor or server icon, a 6 px connection dot, and add or login controls.
- **Agents.** The shipped `sheet-side` Agents list. A 30 px heading row has an 11.5 px "Agents" label in `dim`, a live count, and a 14 px sort button. Rows are 30 px, 8 px horizontal padding, radius 7, gap 9. A row is a 16 px program icon, the space and title in 13 px (`foreground`, `muted` for idle), and the status mark described below. Group headings ("Working 1", "Needs you 1", "Done 1", "Idle 1") are 11 px medium and colored by status: blue, orange, green, dim. A parent with helpers has a fold chevron; Helpers sets whether they start open, and your own folds are kept.
- **Sidebar footer.** 28 px, `chrome`, 1 px `border` top rule, 8 px horizontal padding: a 15 px machine icon, "This computer" or the machine name, a 13 px chevron, and a 26 px settings button. In the rail it is two 22 px icon buttons. It aligns with the status strip in the work column, so the bottom chrome is one row across the window, not two stacked bars under the sidebar.
- **Tab bar.** 46 px tall across the work column, `chrome`, and a window drag handle. The shipped `sheet-tabs` draws 35 px tabs bottom-aligned with 13 px horizontal padding, gap 7, radius 9 at the top corners, and 12.5 px text. The active tab is `background` (`#fdf6e3` light, `#002b36` dark) with `foreground` text; inactive tabs are `chrome` with `muted` text. A tab shows a 14 px program icon, its live or given name, a working spinner or status dot, and a close x. The + button is 26 px. Files and Changes are 28 px buttons with 14 px icons: transparent chrome when closed, `selected` (`#268bd24d`) with `foreground` text when open. When the sidebar is hidden, a 28 px Show sidebar button sits at the left. On Windows and Linux the bar draws minimize, maximize and close at the right; on macOS the native traffic lights are over the sidebar.
- **Terminal.** The work body is `canvas`, with a 10 px margin around the active tab's panes. Each pane has a radius-9 background and a 1 px resting border in `background`, so a lone pane looks outline-free. Split panes are separated by the Pane gaps value: 0, 4, 8 or 12 px of `canvas`. In a split, the focused pane draws a 1 px `accent` outline in place of the resting border, and unfocused panes are veiled 28% toward the terminal background; `focus_lone` is false, so a lone or zoomed pane keeps no accent outline. A lone pane keeps the inset and header.
- **Pane header.** 30 px on top of each pane: `background`, 1 px `border` bottom rule, 10 px horizontal padding, 8 px gap, 12 px text. It shows the program icon and name in `foreground`, the folder in `dim`, and the status mark. On hover it adds split-right, split-down, zoom and close buttons (14 px icons, 3 px padding, radius 4). Clicking the header focuses that pane.
- **Terminal type.** JetBrains Mono 13 px, weight 400 (bold 700), line height 1.25, cell width 1, padding 8 px vertical and 16 px horizontal. The terminal background is `background`; the text is `terminal_foreground` (`#073642` light, `#eee8d5` dark). Terminal selection uses `selection` (`#bcd6de` light, `#0b4865` dark). The UI font is Geist; the mods keep their own sizes. These are the Solarized defaults: with Typography → My settings, the font family, size, weight, line height, cell width, and UI font follow Settings → Size and fonts. The 8/16 padding stays.
- **Files and Changes panel.** Hidden by default. When opened it is a 340 px column (min 280, max 760) of `chrome` with 10 px padding, behind a 1 px `border` divider. It is a stack: Files first, Changes second. Both are the shipped mods with `{ "bare": true }`, so the panel chrome shows through and the mods draw a 32 px header. Clicking the open button again hides the column.
- **Status strip.** 28 px, `chrome`, 1 px `border` top rule, 14 px horizontal padding, 16 px gaps, 11.8 px `muted`. It is the bottom child of the work column, so it spans only the work area and sits beside the sidebar footer. From the left: a monitor or server icon and "This computer" or the machine name; a branch icon and branch when the space has one; a 6 px dot and "N agents"; when any agent is blocked, "· N needs you" in `blocked`. On the right, the command-palette shortcut in `dim`; clicking it opens the palette.

**The palette:**

Base tones and accents are the same in both appearances. The ANSI array and base tones stay canonical; the UI accent and status roles are accessible tints derived from the canonical accents:

| Name | Hex | Use |
|---|---|---|
| base03 | `#002b36` | dark canvas and terminal; light foreground |
| base02 | `#073642` | dark chrome and bars; light muted and dim text, terminal text |
| base01 | `#586e75` | dark borders; light idle ring |
| base00 | `#657b83` | ANSI bright black; light input border |
| base0 | `#839496` | dark idle ring and input border |
| base1 | `#93a1a1` | light borders; dark muted and dim text; dark cursor |
| base2 | `#eee8d5` | light chrome and bars; dark foreground and terminal text |
| base3 | `#fdf6e3` | light canvas and terminal; dark accent foreground |
| yellow | `#b58900` | ANSI yellow |
| orange | `#cb4b16` | ANSI bright red; canonical orange, source of the `blocked` tint |
| red | `#dc322f` | ANSI red |
| magenta | `#d33682` | ANSI magenta |
| violet | `#6c71c4` | ANSI bright magenta; canonical violet, source of the `unknown` tint |
| blue | `#268bd2` | ANSI blue; canonical accent, source of the `accent`, `solid`, and `working` tints |
| cyan | `#2aa198` | ANSI cyan, default space avatar |
| green | `#859900` | ANSI green; canonical green, source of the `done` tint |

The theme roles:

| Role | Light | Dark |
|---|---|---|
| `background`, `canvas` | `#fdf6e3` | `#002b36` |
| `chrome`, `surface`, `popover` | `#eee8d5` | `#073642` |
| `raised` | `#fdf6e3` | `#002b36` |
| `border` | `#93a1a1` | `#586e75` |
| `input` | `#657b83` | `#839496` |
| `foreground` | `#002b36` | `#eee8d5` |
| `terminal_foreground` | `#073642` | `#eee8d5` |
| `muted` | `#073642` | `#93a1a1` |
| `dim` | `#073642` | `#93a1a1` |
| `accent`, `solid` | `#176492` | `#5aa8dc` |
| `accent_foreground`, `solid_foreground` | `#fdf6e3` | `#002b36` |
| `selection` | `#bcd6de` | `#0b4865` |
| `working` | `#176492` | `#5aa8dc` |
| `blocked` | `#82300e` | `#ecbd9e` |
| `done` | `#48610c` | `#99ab1c` |
| `idle` | `#586e75` | `#839496` |
| `unknown` | `#49549b` | `#9c9ed4` |
| `hover` | `#586e7514` | `#93a1a11a` |
| `selected` | `#268bd24d` | `#268bd24d` |
| `cursor` | `#586e75` | `#93a1a1` |

The ANSI array is the same in both themes:

```
ansi0  #073642   ansi1  #dc322f   ansi2  #859900   ansi3  #b58900
ansi4  #268bd2   ansi5  #d33682   ansi6  #2aa198   ansi7  #eee8d5
ansi8  #002b36   ansi9  #cb4b16   ansi10 #586e75   ansi11 #657b83
ansi12 #839496   ansi13 #6c71c4   ansi14 #93a1a1   ansi15 #fdf6e3
```

**How it behaves:**

- **Light and dark.** The layout's `theme` object names `solarized-light` and `solarized-dark`; the system appearance (or `settings.json`'s `appearance`) picks the half. The swap is live and needs no restart. The theme picker overrides the pair and stays on the layout.
- **Layout options.** Pane gaps, Sidebar button, Space marks, Helpers, and Typography appear under Settings → Look while Solarized is active. Pane gaps patches the `main` pane frame's `gap` to 0, 4, 8 or 12. Sidebar button and Helpers are read by `sheet-side`, and Space marks by its Spaces list. Typography's `solarized` value keeps the authored type; `settings` clears the font, size, weight, line height, cell width, and UI font fields so Size and fonts applies. Changing an option applies at once and writes the value to `settings.json` under `layouts.solarized`.
- **Working.** A 12 px spinner in `working` (`#176492` light, `#5aa8dc` dark) in the agent row and pane header, spinning once per 900 ms. The group heading is "Working N" in `working`.
- **Blocked.** An 18 px `Needs you` pill in the agent row and pane header: 6 px horizontal padding, radius 5, background `blocked + 26` (a 15% tint), text `blocked` (`#82300e` light, `#ecbd9e` dark) at 10.5 px semibold. In the compact rail it becomes a 14 px `!` badge. The group heading is "Needs you N" in `blocked`, and the status strip adds "· N needs you" in `blocked`.
- **Done.** A 7 px `done` (`#48610c` light, `#99ab1c` dark) dot in the agent row and pane header. The group heading is "Done N" in `done`. Looking at a done agent turns it idle.
- **Idle.** A 7 px hollow ring with a 1.5 px `idle` border and no fill. The group heading is "Idle N" in `muted`. The pane header shows no status mark for idle.
- **Spaces.** Click a row to select that space; right-click for its menu; drag a row to reorder within its machine. A 2 px `accent` line shows the drop. The + button makes a new space; a machine header's + makes one on that machine. Click a machine header to fold its group. A worktree is indented under its checkout. Hovering a row washes it with `hover`.
- **Agents.** Click a row to focus its pane. Click a group heading to fold it. A parent with helpers has a 14 px chevron; click it to show or hide that agent's helpers. The sort button opens Priority or Grouped by space. Hover a row for the pin control. Hovering a row washes it with `hover`.
- **Tabs.** Click to select, double-click to rename, drag to reorder, right-click for the tab menu, and click the x to close. The + button opens the new-tab menu at 250 x 512 px. Files and Changes show the panel and select that stack child; clicking the active one hides the panel. `sheet-tabs` remembers the open panel per space. Tabs that do not fit collect under the ‹ and › buttons.
- **Panes.** Click a pane header to focus it. Hover the header for split-right, split-down, zoom and close. Drag a pane by the app's top-center grip to move or swap it; Escape or dropping outside cancels. In a split, the focused pane has a 1 px `accent` outline and unfocused panes are veiled 28%; a lone or zoomed pane has no accent outline.
- **Sidebar width.** Drag the boundary between the sidebar and the work column. Below 160 px the Spaces and Agents lists switch to the rail: the top is blank on windowed macOS and otherwise centers the toggle; the footer becomes two icon buttons; Agents gets a `»` expand button. Drag back above 160 px for the full sidebar. The sidebar toggle folds to a 76 px rail on macOS or 44 px elsewhere. With Sidebar button set to Hide, the toggle hides the sidebar instead, an 8 px margin takes its place, and a 28 px Show sidebar button appears at the left of the tab bar. If the person has `layout.toggle {id: "sidebar"}` bound, it hides and shows the whole sidebar.
- **Panel width.** Drag the divider between the terminal and the Files/Changes panel. The panel stays between 280 and 760 px. The sidebar stays between 44 and 420 px.
- **Window.** Drag the sidebar top or the tab bar to move the window; double-click either to maximize. The native traffic lights work on macOS; the tab bar draws minimize, maximize and close on Windows and Linux.
- **Status strip.** It updates live: the active space's machine and branch, the agent count, and the blocked count. Clicking the shortcut hint opens the command palette.

**Built from:**

```
layouts/solarized.json
themes/solarized-light.json
themes/solarized-dark.json
```

No `keys.json` and no custom mod. The layout uses six shipped mods: `sheet-side`, `sheet-tabs`, `pane`, `files`, `changes`, and `workspace-status`.

The node tree:

```
root (column, title "Solarized", titlebar "none", traffic_lights [14, 16],
      theme { light: "solarized-light", dark: "solarized-dark" },
      options { pane_gaps, sidebar_button, space_marks, helpers })
├─ body (row, weight 1, divider 1px border)
│  ├─ sidebar (column, 260px, min 44, max 420, background chrome)
│  │  ├─ sidebar-top (block, 46px, window_drag true)   -> sheet-side { part: "top" }
│  │  ├─ sidebar-lists (column, divider 1px border, hover/accent)
│  │  │  ├─ spaces (block, weight 1, min 90, max 220)  -> sheet-side { part: "spaces" }
│  │  │  └─ agents (block, weight 2, min 90)           -> sheet-side { part: "agents" }
│  │  └─ sidebar-footer (block, 28px)                  -> sheet-side { part: "foot" }
│  └─ work (column, resizable false, background canvas)
│     ├─ tabs (block, 46px, window_drag true)          -> mod sheet-tabs
│     ├─ work-body (row, weight 1, divider 1px border, background canvas)
│     │  ├─ sheet-left-margin (row, 8px, hidden true)
│     │  ├─ main (block, weight 1, padding [10, 10], background canvas)
│     │  │  └─ content { tab: "active", pane: {...} }
│     │  └─ panel (column, hidden true, 340px, min 280, max 760,
│     │            background chrome, padding [10, 10])
│     │     └─ panel-body (stack, active "files")
│     │        ├─ files (block)   -> mod files,   props { bare: true }
│     │        └─ changes (block) -> mod changes, props { bare: true }
│     └─ status (block, 28px)                         -> mod workspace-status
```

The root look:

```json
{
  "title": "Solarized",
  "titlebar": "none",
  "traffic_lights": [14, 16],
  "theme": { "light": "solarized-light", "dark": "solarized-dark" },
  "background": "canvas",
  "font": "JetBrains Mono",
  "font_size": 13,
  "font_weight": 400,
  "font_weight_bold": 700,
  "ui_font": "Geist",
  "terminal_padding": [8, 16],
  "terminal_line_height": 1.25,
  "terminal_cell_width": 1
}
```

The root declares the default layout's four options plus a Solarized-only `typography` choice. Copy the first four declarations from Herdr's `layouts/main.json`, keeping the labels and descriptions: `pane_gaps` is a choice with default `"off"` and choices Off, 4, 8, 12; `sidebar_button` is a choice with default `"rail"` and choices `rail` ("Fold to rail") and `hide` ("Hide"); `space_marks` is a choice with choices `color` ("Color") and `letter` ("Letter"), defaulting to `"letter"` in Solarized so spaces do not rely on color alone; `helpers` is a choice with default `"show"` and choices `show` ("Show") and `folded` ("Folded").

Solarized's `pane_gaps` adds a `set` block that patches the `main` pane gap:

```json
"set": {
  "off": { "main": { "content": { "pane": { "gap": 0 } } } },
  "4":   { "main": { "content": { "pane": { "gap": 4 } } } },
  "8":   { "main": { "content": { "pane": { "gap": 8 } } } },
  "12":  { "main": { "content": { "pane": { "gap": 12 } } } }
}
```

The `typography` choice has default `"solarized"` and choices `solarized` ("Solarized") and `settings` ("My settings"). Its `settings` value clears the layout's type fields with `null`, which hands them to Settings → Size and fonts:

```json
"set": {
  "settings": {
    "root": {
      "font": null,
      "font_size": null,
      "font_weight": null,
      "font_weight_bold": null,
      "ui_font": null,
      "terminal_line_height": null,
      "terminal_cell_width": null
    }
  }
}
```

`null` is how a patch clears an optional field. The authored values stay in the file, so switching back to `solarized` restores them. `terminal_padding` is not in the Size and fonts group and stays with the layout.

The other three options have no `set` block: `sheet-side` reads them through `layoutOptions()`, and changing one re-renders its lists. `typography` is read by the app, not a mod.

The `font`, `font_size`, `font_weight`, `font_weight_bold`, `ui_font`, `terminal_line_height`, and `terminal_cell_width` values above are Solarized's defaults, not permanent overrides. The Typography option decides whether they win.

There is no `colors` object at the root. Every role color lives in the two theme files so the light and dark halves can differ.

`themes/solarized-light.json`:

```json
{
  "background": "#fdf6e3",
  "foreground": "#073642",
  "selection": "#bcd6de",
  "cursor": "#586e75",
  "ansi": [
    "#073642", "#dc322f", "#859900", "#b58900",
    "#268bd2", "#d33682", "#2aa198", "#eee8d5",
    "#002b36", "#cb4b16", "#586e75", "#657b83",
    "#839496", "#6c71c4", "#93a1a1", "#fdf6e3"
  ],
  "colors": {
    "background": "#fdf6e3",
    "canvas": "#fdf6e3",
    "chrome": "#eee8d5",
    "surface": "#eee8d5",
    "popover": "#eee8d5",
    "raised": "#fdf6e3",
    "hover": "#586e7514",
    "selected": "#268bd24d",
    "border": "#93a1a1",
    "input": "#657b83",
    "foreground": "#002b36",
    "terminal_foreground": "#073642",
    "muted": "#073642",
    "dim": "#073642",
    "accent": "#176492",
    "accent_foreground": "#fdf6e3",
    "solid": "#176492",
    "solid_foreground": "#fdf6e3",
    "selection": "#bcd6de",
    "working": "#176492",
    "blocked": "#82300e",
    "done": "#48610c",
    "idle": "#586e75",
    "unknown": "#49549b"
  }
}
```

`themes/solarized-dark.json`:

```json
{
  "background": "#002b36",
  "foreground": "#eee8d5",
  "selection": "#0b4865",
  "cursor": "#93a1a1",
  "ansi": [
    "#073642", "#dc322f", "#859900", "#b58900",
    "#268bd2", "#d33682", "#2aa198", "#eee8d5",
    "#002b36", "#cb4b16", "#586e75", "#657b83",
    "#839496", "#6c71c4", "#93a1a1", "#fdf6e3"
  ],
  "colors": {
    "background": "#002b36",
    "canvas": "#002b36",
    "chrome": "#073642",
    "surface": "#073642",
    "popover": "#073642",
    "raised": "#002b36",
    "hover": "#93a1a11a",
    "selected": "#268bd24d",
    "border": "#586e75",
    "input": "#839496",
    "foreground": "#eee8d5",
    "terminal_foreground": "#eee8d5",
    "muted": "#93a1a1",
    "dim": "#93a1a1",
    "accent": "#5aa8dc",
    "accent_foreground": "#002b36",
    "solid": "#5aa8dc",
    "solid_foreground": "#002b36",
    "selection": "#0b4865",
    "working": "#5aa8dc",
    "blocked": "#ecbd9e",
    "done": "#99ab1c",
    "idle": "#839496",
    "unknown": "#9c9ed4"
  }
}
```

The `main` block's pane frame:

```json
{
  "gap": 0,
  "radius": 9,
  "background": "background",
  "border": {
    "width": 1,
    "color": "background"
  },
  "focus": {
    "width": 1,
    "color": "accent"
  },
  "focus_lone": false,
  "veil": 0.28,
  "lone": true,
  "header": {
    "content": { "mod": "pane" },
    "height": 30,
    "position": "top"
  }
}
```

The shipped mods and their roles:

- `sheet-side`, props `{ "part": "top" }`: the sidebar top. It draws the 28 px search field that opens `app.palette`, and the 26 px sidebar toggle. The toggle reads `layoutOptions().sidebar_button`: `rail` calls `layout.resize` to 76 px on macOS or 44 px elsewhere; `hide` calls `layout.hide` on `sidebar` and `layout.show` on `sheet-left-margin`. It runs no network commands.
- `sheet-side`, props `{ "part": "spaces" }`: the machine-grouped space list, avatars or letter marks, worktrees, right-click menu, drag reorder, and branch and ahead/behind. It reads `layoutOptions().space_marks`, calls `space.select`, `space.new`, `space.move`, and the space menu's commands. It runs `git` in space folders. On remote spaces it uses `hc` and `exec` through the machine, so it can reach another machine.
- `sheet-side`, props `{ "part": "agents" }`: the agent list, priority or grouped-by-space sections, helper trees, pinning, and sort. It reads `layoutOptions().helpers` for the starting fold, calls `setAgentOrder`, `pane.focus`, and `terminal.pin`, and opens the `agents` popup for the sort menu.
- `sheet-side`, props `{ "part": "foot" }`: the sidebar footer. A machine button opens the `sheet-side` machines popup; the 26 px settings button calls `app.settings`.
- `sheet-tabs`, no props: the tab pills, the + menu, and the Files/Changes buttons. It calls `tab.select`, `tab.rename`, `tab.move`, `tab.close`, `layout.show`, `layout.hide`, `layout.select`, and opens the `new-menu` popup. It remembers the open panel per space. It reads `layoutOptions().sidebar_button`, keeps `sheet-left-margin` in step with the sidebar, and draws the 28 px Show sidebar button when the sidebar is hidden.
- `pane`, no props at the layout level; the app gives each copy `{ pane, terminal }`: the pane header. It calls `pane.focus`, `pane.split`, `pane.zoom`, and `pane.close`.
- `files` and `changes`, props `{ "bare": true }`: the side panel. They read the focused folder and run `git` for changes. They do not reach the network.
- `workspace-status`, no props: the status strip. It reads `spaces`, `agents`, `keys` and `window`, and calls `app.palette`.

Show the layout with `layout.switch { name: "solarized" }`. The sidebar top and tab bar opt into `window_drag`, so dragging them moves the window and double-clicking maximizes it. The pane headers call `pane.focus`, `pane.split`, `pane.zoom` and `pane.close`; the tab bar calls the tab, panel and sidebar commands. The tab bar's Files/Changes buttons rely on `workspace.panels` containing `files` and `changes`; the panel is already in the layout.

**Watch out:**

- **The theme files must travel with the layout.** The generic install step for a shared layout copies the layout file and whichever mod folders it needs; it does not mention `themes/`. This layout names two theme files, so copy `themes/solarized-light.json` and `themes/solarized-dark.json` into `themes/` as well. Without them the theme names dangle. If either name is taken, rename the file and the matching value in the layout's `theme` object.
- **Do not put `colors` back on the layout root.** A layout's `colors` overrides apply in both appearances, which would erase the light/dark difference. Every role color lives in the two theme files. To tune one appearance, edit that theme file only.
- **The previews' terminal content is not the layout.** They show a live OpenCode session with the Files panel open. A fresh build will show whatever shell or agent is running. Do not add a palette mod or hard-code that text.
- **Keep the node ids.** `sheet-side` and `sheet-tabs` read the `sidebar` node's width to choose the rail (<160 px) and to remember it. Hide needs the `sheet-left-margin` node to take the sidebar's place; the tab bar's restore button lives in `sheet-tabs`. `sheet-side` looks for `panel` and `panel-body` when `workspace.panels` lists `files` and `changes`. Rename or remove those nodes and the rail stops folding, Hide strands the sidebar, or the Files/Changes buttons run commands against missing ids. The `pane_gaps` option patches the `main` node by id.
- **If `workspace.panels` does not list Files and Changes, the buttons do not appear.** The panel is still in the layout; `layout.show { id: "panel" }` opens it. The welcome normally sets this shared value.
- **Name clashes.** If `solarized-light` or `solarized-dark` already exists, rename the theme file and the layout's theme value. Do not overwrite an existing theme.
- **The custom header is gone.** The earlier build used a `solarized-head` mod with a sun, wordmark, and eight chips. This build uses `sheet-side`'s top instead, so the layout no longer references that mod. An older install may still have `mods/solarized-head`; the layout ignores it and it can be deleted.
- **Hide needs both halves.** Sidebar button → Hide works only with the hidden `sheet-left-margin` row and `sheet-tabs`. Without the margin, `layout.show` reports a missing id; without `sheet-tabs`, there is no restore button. Keep both.
- **Options own their fields.** Pane gaps sets `main.content.pane.gap`, so show, hide, and resize commands reject changes to that gap while an option value is selected. Choosing a value writes it to `settings.json` under `layouts.solarized`; the layout file and saved clicks stay separate.
- **Typography is option-owned.** While Typography is Solarized, the layout's font fields win and the Size and fonts rows say the layout sets its own. Choosing My settings clears those fields, and the rows edit the person's global settings at once; those settings also apply to other layouts that do not set their own. Switching back restores the authored values and leaves the settings as they are. `terminal_padding` stays with the layout because it is not in the Size and fonts group.
- **Traffic lights.** The layout puts them at (14, 16). `sheet-side`'s top keeps the search field and toggle on the right, so no extra left pad is needed. If you add left-side content to the top, reserve the traffic lights' width on windowed macOS. On macOS fullscreen and on other platforms there are no native lights.
- **The active tab is `background`, not `raised`.** `sheet-tabs` paints the active tab with the theme's `background`, so it meets the terminal sheet below it. The tab bar is `chrome`; that contrast is what separates the active tab. If you repaint the tab bar canvas, the active tab stops standing out.
- **Alpha in theme colors.** The theme files use `#rrggbbaa` for `hover` and `selected`. Herdr 0.1.21 accepts them. If a future version rejects alpha in theme files, replace them with solid approximations or move the values back into a layout `colors` object, accepting that both appearances then share them.
- **Accessible accents are tints.** The ANSI array and base tones stay canonical, but the UI accent and status roles are not the raw Solarized accent hexes: `accent`, `solid`, and `working` use a darker blue in light and a lighter blue in dark; `blocked`, `done`, and `unknown` are tinted for contrast on their surfaces. If you edit a role, check it against both `chrome` and `canvas`, and for `blocked` also check its 15% tinted pill background. Keep `accent_foreground` and `solid_foreground` on base03 in the dark theme and base3 in the light theme.
- **Sizes and limits.** Sidebar 44 to 420 px; Spaces has weight 1, 90 px minimum, 220 px maximum; Agents has weight 2, 90 px minimum, and takes the remaining sidebar height; sidebar top 46 px; sidebar footer 28 px; tab bar 46 px with 35 px tabs; status 28 px under the work column; pane header 30 px; pane radius 9 px; pane gap 0, 4, 8 or 12 px from the option, default 0. The panel stays between 280 and 760 px. Sizes are written at zoom 1 and scale with the app zoom.
- **Fonts.** The terminal font is JetBrains Mono 13 px at zoom 1; the UI font is Geist. Both ship with Herdr 0.1.21. A missing font falls back to JetBrains Mono. The build was checked on Herdr 0.1.21.
- **What runs.** No custom mod. `sheet-tabs`, `pane`, and `workspace-status` run no programs. `files` and `changes` read the focused folder and run `git`. `sheet-side` runs `git` in space folders; for remote spaces it uses `hc` and `exec` through the machine, so it can reach another machine. The layout starts no programs.
- **`lone: true`.** It keeps the inset and header on a single pane. Set it false and a tab with one pane loses them until it is split.
- **The tab title is live.** `sheet-tabs` and `sheet-side` use the agent's live title or the tab name. The previews' "OC" tab is a temporary name, not part of the layout.
- **No keys are shipped.** The preview's `⌘P commands` hint comes from `workspace-status` and uses the actual binding. The layout adds no shortcuts; `layout.toggle { id: "sidebar" }` works only if the person has it bound.

**Done when:**

- After copying `layouts/solarized.json` and both `themes/*.json`, `herdr-app do layout.switch --name solarized` succeeds and `herdr-app status` reports `"layout": "solarized"`, `"font_size": 13.0`, and `"errors": []`.
- Settings → Look shows the Solarized card with Pane gaps, Sidebar button, Space marks, Helpers, and Typography, in that order. The first four have the same labels, descriptions, and choices as the default Herdr layout; Space marks defaults to Letter in Solarized, and Typography defaults to Solarized.
- With Pane gaps on its default Off, splitting a pane gives two cards that touch with no canvas gap; choosing 8 restores an 8 px gap.
- Sidebar button → Fold to rail makes the top toggle shrink the sidebar to 76 px on macOS or 44 px elsewhere, with the rail lists and the `»` expand button. Hide makes the sidebar disappear, shows the 8 px margin, and puts a 28 px Show sidebar button at the left of the tab bar; that button restores the sidebar.
- With Space marks on its default Letter, spaces show an 18 px square with the first letter or emoji; Color shows the color dot. Helpers → Folded starts each agent's helpers folded; Show starts them open. Your own per-agent fold is kept.
- With the system in light mode (or `settings.json`'s `appearance` set to `"light"`), the sidebar is `#eee8d5`, the terminal and canvas are `#fdf6e3`, borders are `#93a1a1`, foreground text is `#002b36`, muted and dim text are `#073642`, and terminal text is `#073642`; terminal selection is `#bcd6de` and the selected-row wash is 30% blue.
- Set `settings.json`'s `appearance` to `"dark"`: without a restart, the sidebar turns `#073642`, the terminal and canvas turn `#002b36`, borders turn `#586e75`, foreground text turns `#eee8d5`, muted and dim text turns `#93a1a1`, terminal text is `#eee8d5`, terminal selection is `#0b4865`, the selected-row wash is 30% blue, and `raised` is `#002b36`. Remove the key to return to the system appearance.
- With Typography on Solarized, the terminal is JetBrains Mono at 13. `herdr-app status` shows `"font_size": 13.0`; the terminal text is visibly smaller than the old 14 px build.
- Typography → My settings removes the "This layout sets its own" note from the Size and fonts rows. Changing Terminal font, Terminal font weight, Terminal line height, Terminal cell width, or Interface font changes this layout at once. `herdr-app status` reflects a changed font size. Switching back to Solarized restores 13 / 400 / 125% / cell width 1 and leaves the person's settings untouched.
- Size and fonts also shows Zoom and Terminal scroll speed; both already follow settings with either Typography value.
- The window shows a 260 px sidebar with the search field and sidebar toggle at the top, Spaces capped at 220 px and Agents taking the remaining height, and the 28 px footer; a 46 px tab bar; a 28 px status strip under the work column only, aligned with the sidebar footer; and a terminal inset 10 px with a 9 px radius and no outline on a lone pane.
- Splitting the pane (`pane.split:right`) gives two panes with a 30 px header each and the Pane gaps value between them. The focused pane gets a 1 px `accent` outline, and the unfocused pane is veiled 28%. Hovering a pane header shows split-right, split-down, zoom and close.
- Clicking Files opens the 340 px panel on the right behind a 1 px divider; clicking Changes switches the stack; clicking the open button hides it again. The tab bar remembers the open panel per space.
- Dragging the sidebar boundary below 160 px folds Spaces and Agents to the rail and makes the top blank on windowed macOS; dragging back above 160 px restores the full sidebar. The toggle folds to the rail or hides, per the option.
- An agent in each state shows the right mark: blue spinner for working, orange `Needs you` pill for blocked, green dot for done, hollow ring for idle. A blocked agent also adds the orange count to the status strip.
- Dragging the sidebar top or tab bar moves the window; double-clicking maximizes it.
- With the system in light mode (or `settings.json`'s `appearance` set to `"light"`), `herdr-app shot preview.png`; with `appearance` set to `"dark"`, `herdr-app shot preview-dark.png`. Both should show the same window state and differ only in the theme.
