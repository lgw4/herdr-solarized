// The Solarized sidebar's title row: a sun mark, the wordmark, and the
// palette's eight accents. It doubles as the window's drag handle.

import { View, div, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { layout, theme, window } from "herdr";

const ACCENTS = [
  "#b58900", // yellow
  "#cb4b16", // orange
  "#dc322f", // red
  "#d33682", // magenta
  "#6c71c4", // violet
  "#268bd2", // blue
  "#2aa198", // cyan
  "#859900", // green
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
