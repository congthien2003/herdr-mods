// Use the icon and tint from Herdr's program table.
import { image, svg } from "gpui-kit";

/**
 * @param {{ icon?: string, tint?: boolean } | null | undefined} program
 * @param {number} size
 * @param {`#${string}`} color
 */
export function icon(program, size, color) {
  if (!program?.icon) return null;
  return program.tint
    ? svg(program.icon).size(size).flex_none().text_color(color)
    : image(program.icon).w(size).h(size).flex_none();
}
