import type { BlockNoteEditor, PartialBlock, Styles } from "@blocknote/core";
import { getTargetBlocks } from "./block-utils";

/**
 * 对当前选中块集合应用块级更新。
 *
 * @param editor BlockNote 编辑器实例。
 * @param update 块更新片段。
 * @param afterChange 可选的后置同步逻辑。
 */
export const updateCurrentBlocks = (
  editor: BlockNoteEditor,
  update: PartialBlock,
  afterChange?: () => void,
) => {
  const blocks = getTargetBlocks(editor);
  if (!blocks.length) {
    return;
  }

  blocks.forEach((block) => {
    editor.updateBlock(block, update);
  });
  afterChange?.();
};

/**
 * 切换当前选区的行内样式。
 *
 * @param editor BlockNote 编辑器实例。
 * @param style 需要切换的样式。
 * @param afterChange 可选的后置同步逻辑。
 */
export const toggleInlineStyle = (
  editor: BlockNoteEditor,
  style: Styles<any>,
  afterChange?: () => void,
) => {
  editor.toggleStyles(style);
  afterChange?.();
};

/**
 * 设置当前选区的文字颜色；当传入 default 时移除颜色样式。
 *
 * @param editor BlockNote 编辑器实例。
 * @param color 目标颜色值。
 * @param afterChange 可选的后置同步逻辑。
 */
export const setInlineTextColor = (
  editor: BlockNoteEditor,
  color: string,
  afterChange?: () => void,
) => {
  if (color === "default") {
    editor.removeStyles({ textColor: "default" as never });
    afterChange?.();
    return;
  }

  editor.addStyles({ textColor: color });
  afterChange?.();
};

/**
 * 设置当前选区的背景高亮；当传入 default 时移除背景样式。
 *
 * @param editor BlockNote 编辑器实例。
 * @param color 目标背景色值。
 * @param afterChange 可选的后置同步逻辑。
 */
export const setInlineBackgroundColor = (
  editor: BlockNoteEditor,
  color: string,
  afterChange?: () => void,
) => {
  if (color === "default") {
    editor.removeStyles({ backgroundColor: "default" as never });
    afterChange?.();
    return;
  }

  editor.addStyles({ backgroundColor: color });
  afterChange?.();
};