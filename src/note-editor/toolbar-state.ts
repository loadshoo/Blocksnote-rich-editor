import type { BlockNoteEditor } from "@blocknote/core";
import { inferBlockKind } from "./block-utils";
import type { TextAlign, ToolbarState } from "./model";

/**
 * 从 BlockNote 编辑器中提取工具栏所需的状态快照。
 *
 * @param editor BlockNote 编辑器实例。
 * @returns 当前工具栏状态。
 */
export const createToolbarState = (editor: BlockNoteEditor): ToolbarState => {
  const currentBlock = editor.getTextCursorPosition().block;
  const alignment =
    ((currentBlock?.props as Record<string, unknown> | undefined)
      ?.textAlignment as TextAlign | undefined) ?? "left";
  const canCommands = editor._tiptapEditor.can() as unknown as {
    undo?: () => boolean;
    redo?: () => boolean;
  };

  return {
    activeStyles: editor.getActiveStyles(),
    currentBlock: inferBlockKind(currentBlock),
    isTableContext: currentBlock?.type === "table",
    textAlignment: alignment,
    canUndo: canCommands.undo?.() ?? true,
    canRedo: canCommands.redo?.() ?? true,
    canNest: editor.canNestBlock(),
    canUnnest: editor.canUnnestBlock(),
  };
};