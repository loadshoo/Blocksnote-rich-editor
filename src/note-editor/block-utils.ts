import type { MouseEvent as ReactMouseEvent } from "react";
import type { Block, BlockNoteEditor, PartialBlock } from "@blocknote/core";
import { defaultValue as starterValue } from "./defaultValue";
import type { BlockKind } from "./model";
import type { NoteEditorProps } from "@/types";

/**
 * 创建默认的 2 x 2 表格块，供工具栏和侧边菜单复用。
 *
 * @returns 预填充内容的表格块。
 */
export const createTableBlock = (): PartialBlock => ({
  type: "table",
  content: {
    type: "tableContent",
    rows: [
      {
        cells: [
          { type: "tableCell", content: "Field" },
          { type: "tableCell", content: "Description" },
        ],
      },
      {
        cells: [
          { type: "tableCell", content: "Title" },
          { type: "tableCell", content: "Supports multiple block types" },
        ],
      },
    ],
  },
});

/**
 * 创建用于 Slash Menu 占位的空段落块。
 *
 * @returns 空段落块。
 */
export const createEmptyParagraph = (): PartialBlock => ({
  type: "paragraph",
  content: "",
});

/**
 * 根据受控值、默认值和内置示例内容推导编辑器初始内容。
 *
 * @param props 编辑器属性。
 * @returns 实际用于初始化编辑器的块数组。
 */
export const createInitialContent = (props: NoteEditorProps) =>
  props.value ?? props.defaultValue ?? starterValue;

/**
 * 获取当前文档的最后一个块，常用于插入块时确定兜底锚点。
 *
 * @param editor BlockNote 编辑器实例。
 * @returns 文档最后一个块，若文档为空则返回 undefined。
 */
export const getLastBlock = (editor: BlockNoteEditor) =>
  editor.document[editor.document.length - 1];

/**
 * 解析当前操作应该影响的块集合。
 *
 * @param editor BlockNote 编辑器实例。
 * @returns 选区内块集合，若没有多块选区则回退到光标所在块。
 */
export const getTargetBlocks = (editor: BlockNoteEditor) => {
  const selection = editor.getSelection();

  if (selection?.blocks?.length) {
    return selection.blocks;
  }

  const currentBlock = editor.getTextCursorPosition().block;
  return currentBlock ? [currentBlock] : [];
};

/**
 * 将 BlockNote 原生块类型映射为本地工具栏使用的块类型标识。
 *
 * @param block 当前块对象。
 * @returns 可供工具栏直接消费的块类型。
 */
export const inferBlockKind = (block?: Block<any, any, any>): BlockKind => {
  if (!block) {
    return "paragraph";
  }

  if (block.type === "heading") {
    const level = Number(block.props.level ?? 1);
    if (level === 1) return "heading-1";
    if (level === 2) return "heading-2";
    return "heading-3";
  }

  if (
    block.type === "paragraph" ||
    block.type === "bulletListItem" ||
    block.type === "numberedListItem" ||
    block.type === "checkListItem" ||
    block.type === "quote" ||
    block.type === "codeBlock"
  ) {
    return block.type;
  }

  return "paragraph";
};

/**
 * 根据工具栏块类型生成对应的 BlockNote 更新对象。
 *
 * @param kind 工具栏块类型。
 * @returns 可直接传给 updateBlock 的块更新片段。
 */
export const createBlockUpdate = (kind: BlockKind): PartialBlock => {
  switch (kind) {
    case "heading-1":
      return { type: "heading", props: { level: 1 } };
    case "heading-2":
      return { type: "heading", props: { level: 2 } };
    case "heading-3":
      return { type: "heading", props: { level: 3 } };
    default:
      return { type: kind };
  }
};

/**
 * 复制块内容并移除原始 id，避免插入时与现有块标识冲突。
 *
 * @param block 原始块。
 * @returns 适合重新插入的新块数据。
 */
export const cloneBlockForInsert = (block: Block<any, any, any>): PartialBlock => {
  const cloned = JSON.parse(JSON.stringify(block)) as PartialBlock & { id?: string };
  delete cloned.id;
  return cloned;
};

/**
 * 阻止原生按钮在按下时抢走编辑器焦点，从而保留文字选区。
 *
 * @param event 按钮鼠标事件。
 */
export const preserveEditorSelection = (
  event: ReactMouseEvent<HTMLButtonElement>,
) => {
  event.preventDefault();
};