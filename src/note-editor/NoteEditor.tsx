import { filterSuggestionItems } from "@blocknote/core";
import {
  FormattingToolbarController,
  SideMenuController,
  SuggestionMenuController,
} from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import { Card, Divider, Flex, Space, Tag, Typography } from "antd";
import { EditorSideMenu } from "./components/EditorSideMenu";
import { EditorToolbar } from "./components/EditorToolbar";
import { FloatingFormattingToolbar } from "./components/FloatingFormattingToolbar";
import { useNoteEditorController } from "./useNoteEditorController";
import type { NoteEditorProps } from "@/types";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import "./note-editor.css";
/**
 * 负责组合工具栏、BlockNote 视图和媒体输入控件的编辑器容器组件。
 *
 * @param props 编辑器属性。
 * @returns 完整的 NoteEditor 组件节点。
 */
export const NoteEditor = ({ className, ...props }: NoteEditorProps) => {
  const controller = useNoteEditorController(props);

  const SideMenu = () => (
    <EditorSideMenu
      editor={controller.editor}
      onOpenMediaPicker={controller.openMediaPicker}
      onInsertTable={controller.insertTable}
      onInsertDivider={controller.insertDivider}
    />
  );

  return (
    <Card className={["note-editor-shell", className].filter(Boolean).join(" ")}>
      <EditorToolbar
        toolbarState={controller.toolbarState}
        onUndo={controller.undo}
        onRedo={controller.redo}
        onApplyTextStyle={controller.applyTextStyle}
        onSetBlockKind={controller.setBlockKind}
        onSetTextAlignment={controller.setTextAlignment}
        onSetTextColor={controller.setTextColor}
        onSetBackgroundColor={controller.setBackgroundColor}
        onNestBlock={controller.nestBlock}
        onUnnestBlock={controller.unnestBlock}
        onOpenMediaPicker={controller.openMediaPicker}
        onInsertTable={() => controller.insertTable()}
        onInsertDivider={() => controller.insertDivider()}
      />

      <div className="note-editor-stage">
        <div className="note-editor-stage-header">
          <Space wrap>
            <Tag color="processing">/ Slash Menu</Tag>
            <Tag color="success">Grouped toolbar</Tag>
            <Tag color="default">Local media staging</Tag>
          </Space>
          <Typography.Text type="secondary">
            Features are grouped by writing, structure, layout, and insertion to reduce search friction.
          </Typography.Text>
        </div>

        <BlockNoteView
          editor={controller.editor}
          editable={props.editable ?? true}
          slashMenu={false}
          formattingToolbar={false}
          linkToolbar
          sideMenu={false}
          filePanel
          tableHandles
          onChange={controller.handleBlockNoteChange}
        >
          <FormattingToolbarController formattingToolbar={FloatingFormattingToolbar} />
          <SideMenuController sideMenu={SideMenu} />
          <SuggestionMenuController
            triggerCharacter="/"
            getItems={async (query) =>
              filterSuggestionItems(controller.slashMenuItems, query)
            }
          />
        </BlockNoteView>
      </div>

      <Divider />

      <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
        <Typography.Text type="secondary">
          {controller.localAssets.length} locally staged media items. Switch to server uploads through the uploadFile hook.
        </Typography.Text>
        <Space wrap>
          {controller.localAssets.slice(-3).map((asset) => (
            <Tag key={asset.id} color={asset.kind === "image" ? "green" : "magenta"}>
              {asset.kind === "image" ? "Image" : "Video"} · {asset.name}
            </Tag>
          ))}
        </Space>
      </Flex>

      <input
        ref={controller.fileInputRef}
        className="note-editor-hidden-input"
        type="file"
        accept={controller.pickerType === "image" ? "image/*" : "video/*"}
        onChange={(event) => {
          void controller.handleFileChange(event);
        }}
      />
    </Card>
  );
};
