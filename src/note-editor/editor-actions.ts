import { mapTableCell, type BlockNoteEditor, type PartialBlock, type Styles } from "@blocknote/core";
import { getTargetBlocks } from "./block-utils";

interface TableCellSelection {
  cells: Array<{ row: number; col: number }>;
}

interface TableHandlesApi {
  getCellSelection: () => TableCellSelection | undefined;
}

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

/**
 * 对当前表格单元格选区应用单元格属性更新。
 *
 * @param editor BlockNote 编辑器实例。
 * @param updater 针对单元格属性的更新函数。
 * @param afterChange 可选的后置同步逻辑。
 */
const updateSelectedTableCells = (
  editor: BlockNoteEditor,
  updater: (props: {
    textColor?: string;
    backgroundColor?: string;
  }) => void,
  afterChange?: () => void,
) => {
  const tableBlock = editor.getSelection()?.blocks?.[0] ?? editor.getTextCursorPosition().block;
  const tableHandles = editor.getExtension("tableHandles") as TableHandlesApi | undefined;
  const cellSelection = tableHandles?.getCellSelection();

  if (!tableBlock || tableBlock.type !== "table" || !cellSelection) {
    return;
  }

  const rows = tableBlock.content.rows.map((row) => ({
    ...row,
    cells: row.cells.map((cell) => mapTableCell(cell)),
  }));

  cellSelection.cells.forEach(({ row, col }) => {
    const targetCell = rows[row]?.cells[col];
    if (!targetCell) {
      return;
    }
    updater(targetCell.props);
  });

  editor.updateBlock(tableBlock, {
    type: "table",
    content: {
      ...tableBlock.content,
      rows,
    },
  });
  editor.setTextCursorPosition(tableBlock);
  afterChange?.();
};

/**
 * 设置当前表格单元格选区的文字颜色。
 *
 * @param editor BlockNote 编辑器实例。
 * @param color 目标颜色值。
 * @param afterChange 可选的后置同步逻辑。
 */
export const setTableCellTextColor = (
  editor: BlockNoteEditor,
  color: string,
  afterChange?: () => void,
) => {
  updateSelectedTableCells(
    editor,
    (props) => {
      props.textColor = color;
    },
    afterChange,
  );
};

/**
 * 设置当前表格单元格选区的背景颜色。
 *
 * @param editor BlockNote 编辑器实例。
 * @param color 目标背景色值。
 * @param afterChange 可选的后置同步逻辑。
 */
export const setTableCellBackgroundColor = (
  editor: BlockNoteEditor,
  color: string,
  afterChange?: () => void,
) => {
  updateSelectedTableCells(
    editor,
    (props) => {
      props.backgroundColor = color;
    },
    afterChange,
  );
};