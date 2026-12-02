import { div } from "gpui-kit";
import { run } from "herdr";

const STATUS_LABELS = {
  blocked: "Needs you",
  working: "Working",
  done: "Done",
  idle: "Idle",
};

export function sessionStatusLabel(status) {
  return STATUS_LABELS[status] ?? status ?? "Unknown";
}

export function needsYouBadge(t, compact) {
  return div().flex_none().h(14).min_w(14).px(compact ? 0 : 5)
    .rounded(4).bg(t.blocked + "26").text_color(t.blocked)
    .text_size(10).font_semibold().flex().items_center().justify_center()
    .child(compact ? "!" : STATUS_LABELS.blocked);
}

export function openSession(agent) {
  if (agent.pane) run("pane.focus", { pane: agent.pane });
  else run("terminal.peek", { terminal: agent.address });
}
