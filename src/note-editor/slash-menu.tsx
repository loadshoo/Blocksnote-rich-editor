import { insertOrUpdateBlockForSlashMenu } from "@blocknote/core";
import type { BlockNoteEditor } from "@blocknote/core";
import { FileImageOutlined, InsertRowBelowOutlined, PlaySquareOutlined } from "@ant-design/icons";
import { createEmptyParagraph } from "./block-utils";
import type { SlashMenuItem } from "./model";

/**
 * 定义 Slash Menu 构建函数所需的依赖。
 */
export interface CreateSlashMenuItemsOptions {
  editor: BlockNoteEditor;
  defaultItems: SlashMenuItem[];
  onOpenMediaPicker: (kind: "image" | "video") => void;
  onInsertTable: () => void;
}

/**
 * 在默认 Slash Menu 基础上追加媒体和表格插入入口。
 *
 * @param options 构建 Slash Menu 所需的上下文和回调。
 * @returns 可直接传给 SuggestionMenuController 的菜单项数组。
 */
export const createSlashMenuItems = ({
  editor,
  defaultItems,
  onOpenMediaPicker,
  onInsertTable,
}: CreateSlashMenuItemsOptions): SlashMenuItem[] => {
  return [
    ...defaultItems,
    {
      title: "Insert Image",
      subtext: "Pick a local image for instant preview and switch to server upload later",
      aliases: ["image", "img", "photo", "picture"],
      group: "Media",
      icon: <FileImageOutlined />,
      onItemClick: () => onOpenMediaPicker("image"),
    },
    {
      title: "Insert Video",
      subtext: "Insert a local video block for knowledge base and training content",
      aliases: ["video", "mp4", "clip"],
      group: "Media",
      icon: <PlaySquareOutlined />,
      onItemClick: () => onOpenMediaPicker("video"),
    },
    {
      title: "Insert Table",
      subtext: "Create a structured 2 x 2 table instantly",
      aliases: ["table", "grid"],
      group: "Basic blocks",
      icon: <InsertRowBelowOutlined />,
      onItemClick: () => {
        insertOrUpdateBlockForSlashMenu(editor, createEmptyParagraph());
        onInsertTable();
      },
    },
  ];
};