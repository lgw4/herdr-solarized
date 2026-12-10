# Solarized

A Herdr layout that follows the system appearance with a matched pair of Ethan Schoonover's Solarized themes. The structure is the same in both halves: a teal or sand chrome frame around one quiet terminal card, a 260 px sidebar with spaces and agents on the left, a 46 px tab bar across the work column, a framed terminal with a 30 px pane header, and a 28 px status strip at the bottom. The terminal uses the canonical Solarized ANSI colors at JetBrains Mono 13 px; the UI keeps to the Solarized base tones, with Solarized blue as the only interactive accent. The layout's own files are one JSON file, one small header mod, and two theme files; it reuses seven shipped mods.

![Solarized](preview.png)

The first image is the light appearance. The dark appearance is the same window with the other half of the theme pair:

![Solarized dark](preview-dark.png)

The palette is [Solarized](https://ethanschoonover.com/solarized/) by Ethan Schoonover. The previews' terminal content is illustrative, not part of the layout: see Watch out.

**What you see:**

- **Window.** No system title bar. On macOS the native traffic lights sit at (14, 16) over the sidebar header; the header reserves 76 px for them when the window is not fullscreen. The root is a column: a body row fills the height, and a 28 px status strip sits under it. The body row is the 260 px sidebar and the work column, divided by 1 px of `border` (`#93a1a1` light, `#586e75` dark). The sidebar can be dragged between 44 and 420 px.
- **Appearance.** The light half uses base3 `#fdf6e3` for the canvas and terminal, base2 `#eee8d5` for chrome and bars, base1 `#93a1a1` for borders, base01 `#586e75` for foreground, and base00 `#657b83` for body and terminal text. The dark half swaps those roles to base03 `#002b36`, base02 `#073642`, base01 `#586e75`, base1 `#93a1a1`, and base0 `#839496`. The accents stay the same in both.
- **Sidebar header.** 46 px tall, `chrome`, and the window drag handle. From the left: a 17 px sun (eight 1.2 px round-cap rays in `#b58900`, a 3.1 px core in `#cb4b16`, a 1.15 px center in `#fdf6e3`), then `SOLARIZED` in 10.5 px Geist semibold `foreground`, then a flexible gap, then eight 4 x 4 px radius-1 chips with 3 px gaps in `#b58900`, `#cb4b16`, `#dc322f`, `#d33682`, `#6c71c4`, `#268bd2`, `#2aa198`, `#859900`. A 1 px `border` line closes the header.
- **Spaces.** A fixed 220 px block under the header. An 11.5 px `dim` "Spaces" label sits 16 px from the left, with a 26 px + button on the right. Rows are 30 px, 8 px horizontal padding, radius 8. The active row is a `#268bd22e` wash over the chrome. Each row has an 18 px radius-5 avatar (the space's stored color, default `#2aa198`, with a 10.5 px bold white letter) and a 13 px `foreground` name.
- **Agents.** Fills the rest of the sidebar. A 1 px `border` top rule, an 11.5 px "Agents" heading in `dim`, and a 14 px sort icon. Rows are 30 px, 8 px horizontal padding, radius 8, gap 9. A row is a 16 px program icon, the space and title in 13 px (`foreground`, `muted` for idle), and the status mark described below. Group headings ("Working 1", "Needs you 1", "Done 1", "Idle 1") are 11 px medium and colored by status: blue, orange, green, dim.
- **Tab bar.** 46 px tall across the work column, `chrome`, with a 1 px `border` bottom rule. It is also a window drag handle. Tabs are 29 px pills with 10 px horizontal padding, radius 7 and 12.8 px text. The active tab is `raised` (`#fdf6e3` light, `#0a4551` dark) with a `border` and `foreground` text; inactive tabs are chrome with `muted` text. A tab shows a 14 px program icon, its name, a working spinner or status dot, and a 12 px close x on the active tab. The + button is 26 px. Files and Changes are 26 px buttons with 14 px icons and 12 px labels: chrome when closed, `#268bd22e` with `foreground` text when open. On Windows and Linux the bar draws minimize, maximize and close at the right; on macOS the native traffic lights are over the sidebar.
- **Terminal.** The work body is `canvas`, with a 10 px margin around the active tab's panes. Each pane is a radius-9 card on `background` with a 1 px `border`; the focused pane's border becomes 1 px `#268bd2`. Split panes are separated by 8 px of `canvas`; unfocused panes are veiled 16% toward the terminal background. A lone pane is still framed.
- **Pane header.** 30 px on top of each pane: `background`, 1 px `border` bottom rule, 10 px horizontal padding, 8 px gap, 12 px text. It shows the program icon and name in `foreground`, the folder in `dim`, and the status mark. On hover it adds split-right, split-down, zoom and close buttons (14 px icons, 3 px padding, radius 4). Clicking the header focuses that pane.
- **Terminal type.** JetBrains Mono 13 px, weight 400 (bold 700), line height 1.15, cell width 1, padding 8 px vertical and 16 px horizontal. The terminal background is `background`; the text is `terminal_foreground` (`#657b83` light, `#839496` dark). The UI font is Geist; the mods keep their own sizes.
- **Files and Changes panel.** Hidden by default. When opened it is a 340 px column (min 280, max 760) of `chrome` with 10 px padding, behind a 1 px `border` divider. It is a stack: Files first, Changes second. Both are the shipped mods with `{ "bare": true }`, so the panel chrome shows through and the mods draw a 32 px header. Clicking the open button again hides the column.
- **Status strip.** 28 px, `chrome`, 1 px `border` top rule, 14 px horizontal padding, 16 px gaps, 11.8 px `muted`. From the left: a monitor or server icon and "This computer" or the machine name; a branch icon and branch when the space has one; a 6 px dot and "N agents"; when any agent is blocked, "· N needs you" in `#cb4b16`. On the right, the command-palette shortcut in `dim`; clicking it opens the palette.

**The palette:**

Base tones and accents are the same in both appearances:

| Name | Hex | Use |
|---|---|---|
| base03 | `#002b36` | dark canvas and terminal |
| base02 | `#073642` | dark chrome and bars |
| base01 | `#586e75` | dark borders and idle |
| base00 | `#657b83` | light terminal text, dark dim text |
| base0 | `#839496` | light dim text, dark terminal text |
| base1 | `#93a1a1` | light borders, dark foreground |
| base2 | `#eee8d5` | light chrome and bars |
| base3 | `#fdf6e3` | light canvas and terminal |
| yellow | `#b58900` | ANSI yellow, sun rays |
| orange | `#cb4b16` | blocked, ANSI bright red, sun core |
| red | `#dc322f` | ANSI red |
| magenta | `#d33682` | ANSI magenta |
| violet | `#6c71c4` | ANSI bright magenta, unknown |
| blue | `#268bd2` | accent, focus, working, ANSI blue |
| cyan | `#2aa198` | ANSI cyan, default space avatar |
| green | `#859900` | done, ANSI green |

The theme roles:

| Role | Light | Dark |
|---|---|---|
| `background`, `canvas` | `#fdf6e3` | `#002b36` |
| `chrome`, `surface`, `popover` | `#eee8d5` | `#073642` |
| `raised` | `#fdf6e3` | `#0a4551` |
| `border` | `#93a1a1` | `#586e75` |
| `input` | `#657b83` | `#657b83` |
| `foreground` | `#586e75` | `#93a1a1` |
| `terminal_foreground` | `#657b83` | `#839496` |
| `muted` | `#657b83` | `#839496` |
| `dim` | `#839496` | `#657b83` |
| `accent`, `solid` | `#268bd2` | `#268bd2` |
| `accent_foreground`, `solid_foreground` | `#fdf6e3` | `#fdf6e3` |
| `selection` | `#eee8d5` | `#073642` |
| `working` | `#268bd2` | `#268bd2` |
| `blocked` | `#cb4b16` | `#cb4b16` |
| `done` | `#859900` | `#859900` |
| `idle` | `#839496` | `#586e75` |
| `unknown` | `#6c71c4` | `#6c71c4` |
| `hover` | `#586e7514` | `#93a1a11a` |
| `selected` | `#268bd22e` | `#268bd22e` |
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
- **Working.** A 12 px spinner in `#268bd2` in the agent row and pane header, spinning once per 900 ms. The group heading is "Working N" in blue.
- **Blocked.** An 18 px `Needs you` pill in the agent row and pane header: 6 px horizontal padding, radius 5, background `#cb4b1626`, text `#cb4b16` at 10.5 px semibold. In the compact rail it becomes a 14 px `!` badge. The group heading is "Needs you N" in orange, and the status strip adds "· N needs you" in orange.
- **Done.** A 7 px `#859900` dot in the agent row and pane header. The group heading is "Done N" in green. Looking at a done agent turns it idle.
- **Idle.** A 7 px hollow ring with a 1.5 px `idle` border and no fill. The group heading is "Idle N" in dim. The pane header shows no status mark for idle.
- **Spaces.** Click a row to select that space; right-click for its menu; drag a row to reorder. A 2 px `#268bd2` line shows the drop. The + button makes a new space. Hovering a row washes it with `hover`.
- **Agents.** Click a row to focus its pane. Click a group heading to fold it. Hover a row for the pin control; click it to pin or unpin. The sort icon opens the agent-sort popup. Hovering a row washes it with `hover`.
- **Tabs.** Click to select, double-click to rename, drag to reorder, right-click for the tab menu, and click the x to close. The + button opens the new-tab menu at 250 x 512 px. Files and Changes show the panel and select that stack child; clicking the active one hides the panel.
- **Panes.** Click a pane header to focus it. Hover the header for split-right, split-down, zoom and close. Drag a pane by the app's top-center grip to move or swap it; Escape or dropping outside cancels. The focused pane gets the blue border; the others are veiled.
- **Sidebar width.** Drag the boundary between the sidebar and the work column. Below 160 px the Spaces and Agents lists switch to the rail: the header shows only the sun (and on windowed macOS the header is blank because the traffic lights need that width). Drag back above 160 px for the wordmark and chips. If the person has `layout.toggle {id: "sidebar"}` bound, it hides and shows the whole sidebar.
- **Panel width.** Drag the divider between the terminal and the Files/Changes panel. The panel stays between 280 and 760 px. The sidebar stays between 44 and 420 px.
- **Window.** Drag the sidebar header or the tab bar to move the window; double-click either to maximize. The native traffic lights work on macOS; the tab bar draws minimize, maximize and close on Windows and Linux.
- **Status strip.** It updates live: the active space's machine and branch, the agent count, and the blocked count. Clicking the shortcut hint opens the command palette.

**Built from:**

```
layouts/solarized.json
mods/solarized-head/mod.json
mods/solarized-head/main.js
mods/solarized-head/sun.svg
themes/solarized-light.json
themes/solarized-dark.json
```

No `keys.json`. The layout is self-contained apart from the seven shipped mods.

The node tree:

```
root (column, title "Solarized", titlebar "none", traffic_lights [14, 16],
      theme { light: "solarized-light", dark: "solarized-dark" })
├─ body (row, weight 1, divider 1px border)
│  ├─ sidebar (column, 260px, min 44, max 420, background chrome)
│  │  ├─ sidebar-head (block, 46px, window_drag true)  -> mod solarized-head
│  │  ├─ spaces (block, 220px, min 90)                 -> mod spaces
│  │  └─ agents (block, weight 1, min 100)             -> mod agents
│  └─ work (column, resizable false, background canvas)
│     ├─ tabs (block, 46px, window_drag true)          -> mod tabs
│     └─ work-body (row, divider 1px border, background canvas)
│        ├─ main (block, weight 1, padding [10, 10], background canvas)
│        │  └─ content { tab: "active", pane: {...} }
│        └─ panel (column, hidden true, 340px, min 280, max 760,
│                  background chrome, padding [10, 10])
│           └─ panel-body (stack, active "files")
│              ├─ files (block)   -> mod files,   props { bare: true }
│              └─ changes (block) -> mod changes, props { bare: true }
└─ status (block, 28px)                                -> mod workspace-status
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
  "terminal_line_height": 1.15,
  "terminal_cell_width": 1
}
```

There is no `colors` object at the root. Every role color lives in the two theme files so the light and dark halves can differ.

`themes/solarized-light.json`:

```json
{
  "background": "#fdf6e3",
  "foreground": "#657b83",
  "selection": "#eee8d5",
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
    "selected": "#268bd22e",
    "border": "#93a1a1",
    "input": "#657b83",
    "foreground": "#586e75",
    "terminal_foreground": "#657b83",
    "muted": "#657b83",
    "dim": "#839496",
    "accent": "#268bd2",
    "accent_foreground": "#fdf6e3",
    "solid": "#268bd2",
    "solid_foreground": "#fdf6e3",
    "selection": "#eee8d5",
    "working": "#268bd2",
    "blocked": "#cb4b16",
    "done": "#859900",
    "idle": "#839496",
    "unknown": "#6c71c4"
  }
}
```

`themes/solarized-dark.json`:

```json
{
  "background": "#002b36",
  "foreground": "#839496",
  "selection": "#073642",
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
    "raised": "#0a4551",
    "hover": "#93a1a11a",
    "selected": "#268bd22e",
    "border": "#586e75",
    "input": "#657b83",
    "foreground": "#93a1a1",
    "terminal_foreground": "#839496",
    "muted": "#839496",
    "dim": "#657b83",
    "accent": "#268bd2",
    "accent_foreground": "#fdf6e3",
    "solid": "#268bd2",
    "solid_foreground": "#fdf6e3",
    "selection": "#073642",
    "working": "#268bd2",
    "blocked": "#cb4b16",
    "done": "#859900",
    "idle": "#586e75",
    "unknown": "#6c71c4"
  }
}
```

The `main` block's pane frame:

```json
{
  "gap": 8,
  "radius": 9,
  "background": "background",
  "border": { "width": 1, "color": "border" },
  "focus": { "width": 1, "color": "accent" },
  "veil": 0.16,
  "lone": true,
  "header": {
    "content": { "mod": "pane" },
    "height": 30,
    "position": "top"
  }
}
```

The custom header mod, `mods/solarized-head/mod.json`:

```json
{ "place": "none", "title": "Solarized header" }
```

`mods/solarized-head/main.js`:

```js
import { View, div, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { layout, theme, window } from "herdr";

const ACCENTS = [
  "#b58900", "#cb4b16", "#dc322f", "#d33682",
  "#6c71c4", "#268bd2", "#2aa198", "#859900",
];

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

const rail = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;

export default class SolarizedHead extends View {
  render() {
    const t = theme();
    const w = window();
    const mac = w?.platform === "macos" && !w?.fullscreen;
    const narrow = rail();

    // The macOS rail is 76 px of traffic lights; nothing else fits there.
    if (narrow && mac) return div().size_full().bg(t.chrome);

    if (narrow) {
      return h_flex()
        .size_full()
        .bg(t.chrome)
        .border_b(1)
        .border_color(t.border)
        .items_center()
        .justify_center()
        .child(image("mods/solarized-head/sun.svg").size(17).flex_none());
    }

    return h_flex()
      .size_full()
      .bg(t.chrome)
      .border_b(1)
      .border_color(t.border)
      .pl(mac ? 76 : 14)
      .pr(14)
      .gap(9)
      .items_center()
      .child(image("mods/solarized-head/sun.svg").size(17).flex_none())
      .child(
        div()
          .text_size(10.5)
          .font_semibold()
          .text_color(t.foreground)
          .child("SOLARIZED"),
      )
      .child(div().flex_1())
      .child(
        h_flex()
          .gap(3)
          .items_center()
          .children(ACCENTS.map((color) => div().size(4).rounded(1).bg(color))),
      );
  }
}
```

`mods/solarized-head/sun.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
  <g stroke="#b58900" stroke-width="1.2" stroke-linecap="round">
    <line x1="8" y1="1" x2="8" y2="3"/>
    <line x1="8" y1="13" x2="8" y2="15"/>
    <line x1="1" y1="8" x2="3" y2="8"/>
    <line x1="13" y1="8" x2="15" y2="8"/>
    <line x1="3.05" y1="3.05" x2="4.46" y2="4.46"/>
    <line x1="11.54" y1="11.54" x2="12.95" y2="12.95"/>
    <line x1="12.95" y1="3.05" x2="11.54" y2="4.46"/>
    <line x1="4.46" y1="11.54" x2="3.05" y2="12.95"/>
  </g>
  <circle cx="8" cy="8" r="3.1" fill="#cb4b16"/>
  <circle cx="8" cy="8" r="1.15" fill="#fdf6e3"/>
</svg>
```

The shipped mods and their roles:

- `spaces`, no props: the space list, avatars, right-click menu and drag reorder. It calls `space.select`, `space.new`, `space.move`, and the space menu's commands; it runs `git` in the space folders for branch and ahead/behind.
- `agents`, no props: the agent list, priority groups, folding, pinning and sort. It calls `setAgentOrder`, `pane.focus`, `terminal.pin`, and opens the `agents` popup for the sort menu.
- `tabs`, no props: the tab pills, the + menu, and the Files/Changes buttons. It calls `tab.select`, `tab.rename`, `tab.move`, `tab.close`, `layout.show`, `layout.hide`, `layout.select`, and opens the `new-menu` popup.
- `pane`, no props at the layout level; the app gives each copy `{ pane, terminal }`: the pane header. It calls `pane.focus`, `pane.split`, `pane.zoom`, and `pane.close`.
- `files` and `changes`, props `{ "bare": true }`: the side panel. They read the focused folder and run `git` for changes. They do not reach the network.
- `workspace-status`, no props: the status strip. It reads `spaces`, `agents`, `keys` and `window`, and calls `app.palette`.
- `solarized-head`: the only custom mod. It reads `theme()`, `window()` and `layout()`, finds the `sidebar` node to test width, and draws the sun, wordmark or eight chips. It runs no commands, has no timers, and stores no state.

Show the layout with `layout.switch { name: "solarized" }`. The header and tab bar opt into `window_drag`, so dragging them moves the window and double-clicking maximizes it. The header buttons call `pane.focus`, `pane.split`, `pane.zoom` and `pane.close`; the tab bar calls the tab and panel commands. The tab bar's Files/Changes buttons rely on `workspace.panels` containing `files` and `changes`; the panel is already in the layout.

**Watch out:**

- **The theme files must travel with the layout.** The generic install step for a shared layout copies the layout file and mod folders; it does not mention `themes/`. This layout names two theme files, so copy `themes/solarized-light.json` and `themes/solarized-dark.json` into `themes/` as well. Without them the theme names dangle. If either name is taken, rename the file and the matching value in the layout's `theme` object.
- **Do not put `colors` back on the layout root.** A layout's `colors` overrides apply in both appearances, which would erase the light/dark difference. Every role color lives in the two theme files. To tune one appearance, edit that theme file only.
- **The previews' terminal content is not the layout.** The palette cards and code were drawn by a temporary tab running a `printf` palette script and `bat --theme=ansi --color=always --paging=never --style=numbers,header --line-range=1:22 mods/solarized-head/main.js`. A fresh build will show whatever shell or agent is running. Do not add a palette mod or hard-code that text.
- **Keep the node ids.** `spaces` and `agents` decide the rail by the `sidebar` node's width (<160 px). `solarized-head` uses the same node. `tabs` looks for `panel` and `panel-body` when `workspace.panels` lists `files` and `changes`. Rename or remove those nodes and the rail stops folding, or the Files/Changes buttons run commands against missing ids.
- **If `workspace.panels` does not list Files and Changes, the buttons do not appear.** The panel is still in the layout; `layout.show { id: "panel" }` opens it. The welcome normally sets this shared value.
- **Name clashes.** If `solarized-head` already exists, rename the folder, the layout's `content.mod`, the `image("mods/solarized-head/sun.svg")` path, and the `mod.json` title. If `solarized-light` or `solarized-dark` already exists, rename the theme file and the layout's theme value. Do not overwrite an existing mod or theme.
- **Traffic lights.** The layout puts them at (14, 16) and the header pads 76 px on windowed macOS. If you move the lights, change that pad or the sun and wordmark will collide. On macOS fullscreen and on other platforms the pad is 14 px.
- **`raised` is derived.** `#0a4551` lifts base02 toward base01 in the dark theme; `#fdf6e3` lifts the light active tab to base3. If you use base02 (or base2) for `raised`, the active tab stops separating from the chrome.
- **Alpha in theme colors.** The theme files use `#rrggbbaa` for `hover` and `selected`. Herdr 0.1.21 accepts them. If a future version rejects alpha in theme files, replace them with solid approximations or move the values back into a layout `colors` object, accepting that both appearances then share them.
- **Sizes and limits.** Sidebar 44 to 420 px; panel 280 to 760 px; Spaces block fixed at 220 px and scrolls; status 28 px; sidebar header and tab bar 46 px; pane header 30 px; pane gap 8 px; pane radius 9 px. Sizes are written at zoom 1 and scale with the app zoom.
- **Fonts.** The terminal font is JetBrains Mono 13 px at zoom 1; the UI font is Geist. Both ship with Herdr 0.1.21. A missing font falls back to JetBrains Mono. The build was checked on Herdr 0.1.21.
- **What runs.** The custom mod runs nothing. `files` and `changes` read the focused folder and run `git`; `spaces` and `agents` run `git` in space folders. None of them reach the network. The layout starts no programs.
- **`lone: true`.** It keeps the frame on a single pane. Set it false and a tab with one pane loses the frame and header until it is split.
- **The tab title is live.** The shipped `tabs` and `agents` mods use the agent's live title or the tab name. The previews' "opencode" tab is a temporary rename, not part of the layout.
- **No keys are shipped.** The preview's `⌘P commands` hint comes from `workspace-status` and uses the actual binding. The layout adds no shortcuts; `layout.toggle { id: "sidebar" }` works only if the person has it bound.

**Done when:**

- `herdr-app check ~/.config/herdr-app/mods/solarized-head` prints `check passed`.
- After copying `layouts/solarized.json`, `mods/solarized-head/`, and both `themes/*.json`, `herdr-app do layout.switch --name solarized` succeeds and `herdr-app status` reports `"layout": "solarized"`, `"font_size": 13.0`, and `"errors": []`.
- With the system in light mode (or `settings.json`'s `appearance` set to `"light"`), the sidebar is `#eee8d5`, the terminal and canvas are `#fdf6e3`, borders are `#93a1a1`, and text is `#586e75` / `#657b83`.
- Set `settings.json`'s `appearance` to `"dark"`: without a restart, the sidebar turns `#073642`, the terminal and canvas turn `#002b36`, borders turn `#586e75`, and text turns `#93a1a1` / `#839496`. Remove the key to return to the system appearance.
- The terminal is JetBrains Mono at 13. `herdr-app status` shows `"font_size": 13.0`; the terminal text is visibly smaller than the old 14 px build.
- The window still shows a 260 px sidebar with the sun, `SOLARIZED` and the eight chips; a 46 px tab bar; a 28 px status strip; and a terminal card inset 10 px with a 9 px radius.
- Splitting the pane (`pane.split:right`) gives two cards with an 8 px gap and a 30 px header each. The focused card has a `#268bd2` border; the other is veiled 16%. Hovering a pane header shows split-right, split-down, zoom and close.
- Clicking Files opens the 340 px panel on the right behind a 1 px divider; clicking Changes switches the stack; clicking the open button hides it again.
- Dragging the sidebar boundary below 160 px folds Spaces and Agents to the rail and the header to the sun alone (blank on windowed macOS). Dragging back above 160 px restores the wordmark and chips.
- An agent in each state shows the right mark: blue spinner for working, orange `Needs you` pill for blocked, green dot for done, hollow ring for idle. A blocked agent also adds the orange count to the status strip.
- Dragging the sidebar header or tab bar moves the window; double-clicking maximizes it.
- `herdr-app shot preview.png` and `herdr-app shot preview-dark.png` capture the same structure as the repo images. The terminal text will differ unless you run the illustrative palette command from Watch out.
