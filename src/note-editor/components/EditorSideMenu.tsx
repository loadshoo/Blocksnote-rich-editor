import { SideMenuExtension, SuggestionMenu } from "@blocknote/core";
import type { Block, BlockNoteEditor } from "@blocknote/core";
import {
  useComponentsContext,
  useExtension,
  useExtensionState,
} from "@blocknote/react";
import {
  AlignLeftOutlined,
  CodeOutlined,
  CopyOutlined,
  DeleteOutlined,
  FileImageOutlined,
  HolderOutlined,
  InsertRowBelowOutlined,
  LinkOutlined,
  MenuOutlined,
  OrderedListOutlined,
  PlaySquareOutlined,
  PlusOutlined,
  BorderOutlined,
} from "@ant-design/icons";
import { Typography } from "antd";
import { cloneBlockForInsert, createBlockUpdate } from "../block-utils";
import type { BlockKind } from "../model";

/**
 * 描述侧边菜单组件需要的外部依赖。
 */
export interface EditorSideMenuProps {
  editor: BlockNoteEditor;
  onOpenMediaPicker: (
    kind: "image" | "video",
    referenceBlock?: Block<any, any, any>,
  ) => void;
  onInsertTable: (referenceBlock?: Block<any, any, any>) => void;
  onInsertDivider: (referenceBlock?: Block<any, any, any>) => void;
  onCreateLink: (referenceBlock?: Block<any, any, any>) => void;
}

/**
 * 渲染块级侧边菜单，负责块插入、拖拽、复制和快速转换等交互。
 *
 * @param props 侧边菜单依赖项。
 * @returns 侧边菜单节点。
 */
export const EditorSideMenu = ({
  editor,
  onOpenMediaPicker,
  onInsertTable,
  onInsertDivider,
  onCreateLink,
}: EditorSideMenuProps) => {
  const Components = useComponentsContext()!;
  const block = useExtensionState(SideMenuExtension, {
    editor,
    selector: (state) => state?.block,
  });
  const sideMenu = useExtension(SideMenuExtension);
  const suggestionMenu = useExtension(SuggestionMenu);

  const handleSideMenuOpenChange = (open: boolean) => {
    if (open) {
      sideMenu.freezeMenu();
      return;
    }

    sideMenu.unfreezeMenu();
  };

  if (!block) {
    return null;
  }

  const insertParagraphAfter = (kind: BlockKind) => {
    const inserted = editor.insertBlocks([createBlockUpdate(kind)], block, "after")[0];
    editor.setTextCursorPosition(inserted);
  };

  const duplicateBlock = () => {
    editor.insertBlocks([cloneBlockForInsert(block)], block, "after");
  };

  return (
    <Components.SideMenu.Root className="bn-side-menu note-editor-side-menu">
      <Components.Generic.Menu.Root
        position="left-start"
        onOpenChange={handleSideMenuOpenChange}
      >
        <Components.Generic.Menu.Trigger>
          <Components.SideMenu.Button
            className="note-editor-side-button"
            label="Add block"
            icon={<PlusOutlined />}
          />
        </Components.Generic.Menu.Trigger>
        <Components.Generic.Menu.Dropdown className="note-editor-side-dropdown">
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Text blocks
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("paragraph")}
            icon={<AlignLeftOutlined />}
          >
            Body
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("heading-1")}
            icon={<Typography.Text strong style={{ margin: 0 }}>H1</Typography.Text>}
          >
            Heading 1
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("heading-2")}
            icon={<Typography.Text strong style={{ margin: 0 }}>H2</Typography.Text>}
          >
            Heading 2
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("heading-3")}
            icon={<Typography.Text strong style={{ margin: 0 }}>H3</Typography.Text>}
          >
            Heading 3
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("quote")}
            icon={<MenuOutlined />}
          >
            Quote
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("codeBlock")}
            icon={<CodeOutlined />}
          >
            Code block
          </Components.Generic.Menu.Item>

          <Components.Generic.Menu.Divider />
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Lists and structure
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("bulletListItem")}
            icon={<MenuOutlined />}
          >
            Bullet list
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("numberedListItem")}
            icon={<OrderedListOutlined />}
          >
            Numbered list
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => insertParagraphAfter("checkListItem")}
          >
            Checklist
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => onInsertTable(block)}
            icon={<InsertRowBelowOutlined />}
          >
            Table
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => onInsertDivider(block)}
            icon={<BorderOutlined />}
          >
            Divider
          </Components.Generic.Menu.Item>

          <Components.Generic.Menu.Divider />
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Media and shortcuts
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item
            onClick={() => onOpenMediaPicker("image", block)}
            icon={<FileImageOutlined />}
          >
            Image
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => onOpenMediaPicker("video", block)}
            icon={<PlaySquareOutlined />}
          >
            Video
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => {
              editor.setTextCursorPosition(block, "end");
              suggestionMenu.openSuggestionMenu("/");
            }}
            icon={<PlusOutlined />}
          >
            Open full insert menu
          </Components.Generic.Menu.Item>
        </Components.Generic.Menu.Dropdown>
      </Components.Generic.Menu.Root>

      <Components.Generic.Menu.Root
        position="left-start"
        onOpenChange={handleSideMenuOpenChange}
      >
        <Components.Generic.Menu.Trigger>
          <Components.SideMenu.Button
            className="note-editor-side-button"
            label="Block actions"
            draggable={true}
            onDragStart={(event) => sideMenu.blockDragStart(event, block)}
            onDragEnd={sideMenu.blockDragEnd}
            icon={<HolderOutlined />}
          />
        </Components.Generic.Menu.Trigger>
        <Components.Generic.Menu.Dropdown className="note-editor-side-dropdown">
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Block actions
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item onClick={duplicateBlock} icon={<CopyOutlined />}>
            Duplicate block
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => editor.setTextCursorPosition(block)}
            icon={<AlignLeftOutlined />}
          >
            Focus this block
          </Components.Generic.Menu.Item>

          <Components.Generic.Menu.Divider />
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Quick convert
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item
            onClick={() => editor.updateBlock(block, createBlockUpdate("paragraph"))}
          >
            Convert to body
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => editor.updateBlock(block, createBlockUpdate("heading-2"))}
          >
            Convert to heading 2
          </Components.Generic.Menu.Item>
          <Components.Generic.Menu.Item
            onClick={() => editor.updateBlock(block, createBlockUpdate("quote"))}
          >
            Convert to quote
          </Components.Generic.Menu.Item>

          <Components.Generic.Menu.Divider />
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Text actions
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item
            onClick={() => onCreateLink(block)}
            icon={<LinkOutlined />}
          >
            Create link
          </Components.Generic.Menu.Item>

          <Components.Generic.Menu.Divider />
          <Components.Generic.Menu.Label className="note-editor-side-label">
            Dangerous actions
          </Components.Generic.Menu.Label>
          <Components.Generic.Menu.Item
            onClick={() => editor.removeBlocks([block])}
            icon={<DeleteOutlined />}
          >
            Delete block
          </Components.Generic.Menu.Item>
        </Components.Generic.Menu.Dropdown>
      </Components.Generic.Menu.Root>
    </Components.SideMenu.Root>
  );
};