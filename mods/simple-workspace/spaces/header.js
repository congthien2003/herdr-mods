import { View, div, image, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { agents, layout, run, setShared, shared, theme, window } from "herdr";
import { needsYouBadge, openSession } from "../agents/session-ui.js";

function sidebarWidth(node) {
  if (node?.id === "sidebar") return node.size?.px;
  for (const child of node?.children ?? []) {
    const width = sidebarWidth(child);
    if (width !== undefined) return width;
  }
}

function toggleSidebar() {
  const width = sidebarWidth(layout());
  const collapsed = (width ?? Infinity) < 160;
  if (!collapsed && width !== undefined) setShared("sidebar.width", width);
  setShared("sidebar.collapsed", !collapsed);
  const railWidth = window()?.platform === "macos" ? 76 : 44;
  run("layout.resize", { id: "sidebar", px: collapsed ? (shared("sidebar.width") ?? 268) : railWidth });
}

function button(t, id, label, content, action) {
  return div().id(id).size(26).flex_none().flex().items_center().justify_center()
    .rounded(6).text_color(t.muted).hover(s => s.bg(t.hover).text_color(t.foreground))
    .cursor_pointer().tooltip(label)
    .on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click(action).child(content);
}

export default class SidebarHeader extends View {
  render() {
    const t = theme();
    const appWindow = window();
    const mac = appWindow?.platform === "macos";
    const collapsed = (sidebarWidth(layout()) ?? Infinity) < 160;
    const hasWaitingSession = !collapsed && agents().some(agent => agent.status === "blocked");
    return h_flex().size_full().bg(t.chrome).pl(collapsed ? 6 : 14).pr(10)
      .gap(4).items_center().text_size(13.5)
      .when(mac && !appWindow?.fullscreen && !collapsed, el => el.pl(76))
      .when(!collapsed, el => el.child(h_flex().flex_1().min_w(0).gap(8).items_center()
        .child(image("frame/welcome/herdr.png").size(20).rounded(5))
        .child(div().truncate().font_semibold().text_color(t.foreground).child("Herdr"))))
      .when(hasWaitingSession, el => el.child(button(t, "needs-you", "Jump to the first session that needs you",
        needsYouBadge(t, true), () => {
          const next = agents().find(agent => agent.status === "blocked");
          if (next) openSession(next);
        })))
      .when(!collapsed, el => el.child(button(t, "search", "Search",
        svg("mods/simple-workspace/chrome/search.svg").size(15), () => run("mod.open", { name: "picker" }))))
      .when(!(collapsed && mac), el => el.child(button(t, "sidebar-toggle",
        collapsed ? "Expand sidebar" : "Collapse sidebar",
        svg("mods/simple-workspace/chrome/sidebar.svg").size(15), toggleSidebar)));
  }
}
