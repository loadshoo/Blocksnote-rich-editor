import {
  AddCommentButton,
  AddTiptapCommentButton,
  BasicTextStyleButton,
  BlockTypeSelect,
  CreateLinkButton,
  FileCaptionButton,
  FileDeleteButton,
  FileDownloadButton,
  FilePreviewButton,
  FileRenameButton,
  FileReplaceButton,
  FormattingToolbar,
  NestBlockButton,
  TableCellMergeButton,
  TextAlignButton,
  UnnestBlockButton,
  useBlockNoteEditor,
  useEditorChange,
  useEditorSelectionChange,
} from "@blocknote/react";
import { Button, Segmented, Space, Typography } from "antd";
import {
  BgColorsOutlined,
  BoldOutlined,
  CodeOutlined,
  FontColorsOutlined,
  ItalicOutlined,
  LinkOutlined,
  StrikethroughOutlined,
  UnderlineOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { createBlockUpdate } from "../block-utils";
import { ColorPopover } from "./ColorPopover";
import {
  setInlineBackgroundColor,
  setInlineTextColor,
  setTableCellBackgroundColor,
  setTableCellTextColor,
  toggleInlineStyle,
  updateCurrentBlocks,
} from "../editor-actions";
import { HIGHLIGHT_PALETTE, STYLE_PALETTE } from "../model";
import { createToolbarState } from "../toolbar-state";
import type { BlockKind, PaletteOption, TextAlign, ToolbarState } from "../model";

interface FloatingFormattingToolbarProps {
  textColors?: PaletteOption[];
  backgroundColors?: PaletteOption[];
  onCreateLink?: () => void;
}

/**
 * 渲染编辑器浮动格式工具栏，专门服务于选区内的快速格式调整。
 *
 * @returns 浮动工具栏节点。
 */
export const FloatingFormattingToolbar = ({
  textColors,
  backgroundColors,
  onCreateLink,
}: FloatingFormattingToolbarProps) => {
  const editor = useBlockNoteEditor();
  const [toolbarState, setToolbarState] = useState<ToolbarState>(() =>
    createToolbarState(editor),
  );
  const resolvedTextColors = textColors ?? STYLE_PALETTE;
  const resolvedBgColors = backgroundColors ?? HIGHLIGHT_PALETTE;

  const syncToolbarState = () => {
    setToolbarState(createToolbarState(editor));
  };

  const activeBlock =
    editor.getSelection()?.blocks?.[0] ?? editor.getTextCursorPosition().block;
  const activeBlockType = activeBlock?.type;
  const isTableBlock = activeBlockType === "table";
  const shouldUseDefaultToolbar =
    activeBlockType === "image" ||
    activeBlockType === "video" ||
    activeBlockType === "divider";

  useEditorSelectionChange(syncToolbarState, editor);
  useEditorChange(syncToolbarState, editor);

  if (shouldUseDefaultToolbar) {
    return <FormattingToolbar />;
  }

  if (isTableBlock) {
    return (
      <FormattingToolbar>
        <BlockTypeSelect key="blockTypeSelect" />
        <TableCellMergeButton key="tableCellMergeButton" />
        <FileCaptionButton key="fileCaptionButton" />
        <FileReplaceButton key="replaceFileButton" />
        <FileRenameButton key="fileRenameButton" />
        <FileDeleteButton key="fileDeleteButton" />
        <FileDownloadButton key="fileDownloadButton" />
        <FilePreviewButton key="filePreviewButton" />
        <BasicTextStyleButton basicTextStyle="bold" key="boldStyleButton" />
        <BasicTextStyleButton basicTextStyle="italic" key="italicStyleButton" />
        <BasicTextStyleButton
          basicTextStyle="underline"
          key="underlineStyleButton"
        />
        <BasicTextStyleButton basicTextStyle="strike" key="strikeStyleButton" />
        <ColorPopover
          title="Cell text color"
          palette={resolvedTextColors}
          icon={<FontColorsOutlined />}
          buttonSize="middle"
          onSelect={(value) => setTableCellTextColor(editor, value, syncToolbarState)}
        />
        <ColorPopover
          title="Cell background color"
          palette={resolvedBgColors}
          icon={<BgColorsOutlined />}
          buttonSize="middle"
          onSelect={(value) =>
            setTableCellBackgroundColor(editor, value, syncToolbarState)
          }
        />
        <TextAlignButton textAlignment="left" key="textAlignLeftButton" />
        <TextAlignButton textAlignment="center" key="textAlignCenterButton" />
        <TextAlignButton textAlignment="right" key="textAlignRightButton" />
        <NestBlockButton key="nestBlockButton" />
        <UnnestBlockButton key="unnestBlockButton" />
        <CreateLinkButton key="createLinkButton" />
        <AddCommentButton key="addCommentButton" />
        <AddTiptapCommentButton key="addTiptapCommentButton" />
      </FormattingToolbar>
    );
  }

  return (
    <div className="floating-toolbar-card">
      <div className="floating-toolbar-section">
        <Typography.Text className="floating-toolbar-label">Text</Typography.Text>
        <Space size={6} wrap>
          <Button
            size="small"
            type={toolbarState.activeStyles.bold ? "primary" : "default"}
            icon={<BoldOutlined />}
            onClick={() => toggleInlineStyle(editor, { bold: true }, syncToolbarState)}
          />
          <Button
            size="small"
            type={toolbarState.activeStyles.italic ? "primary" : "default"}
            icon={<ItalicOutlined />}
            onClick={() =>
              toggleInlineStyle(editor, { italic: true }, syncToolbarState)
            }
          />
          <Button
            size="small"
            type={toolbarState.activeStyles.underline ? "primary" : "default"}
            icon={<UnderlineOutlined />}
            onClick={() =>
              toggleInlineStyle(editor, { underline: true }, syncToolbarState)
            }
          />
          <Button
            size="small"
            type={toolbarState.activeStyles.strike ? "primary" : "default"}
            icon={<StrikethroughOutlined />}
            onClick={() =>
              toggleInlineStyle(editor, { strike: true }, syncToolbarState)
            }
          />
          <Button
            size="small"
            type={toolbarState.activeStyles.code ? "primary" : "default"}
            icon={<CodeOutlined />}
            onClick={() => toggleInlineStyle(editor, { code: true }, syncToolbarState)}
          />
          <Button
            size="small"
            type="default"
            icon={<LinkOutlined />}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onCreateLink}
          />
        </Space>
      </div>

      <div className="floating-toolbar-section">
        <Typography.Text className="floating-toolbar-label">Structure</Typography.Text>
        <Segmented
          size="small"
          value={toolbarState.currentBlock}
          onChange={(value) =>
            updateCurrentBlocks(
              editor,
              createBlockUpdate(value as BlockKind),
              syncToolbarState,
            )
          }
          options={[
            { label: "Body", value: "paragraph" },
            { label: "H1", value: "heading-1" },
            { label: "H2", value: "heading-2" },
            { label: "H3", value: "heading-3" },
            { label: "Quote", value: "quote" },
          ]}
        />
      </div>

      <div className="floating-toolbar-section">
        <Typography.Text className="floating-toolbar-label">Layout</Typography.Text>
        <Segmented
          size="small"
          value={toolbarState.textAlignment}
          onChange={(value) =>
            updateCurrentBlocks(
              editor,
              {
                props: {
                  textAlignment: value as TextAlign,
                },
              },
              syncToolbarState,
            )
          }
          options={[
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ]}
        />
      </div>

      <div className="floating-toolbar-section">
        <Typography.Text className="floating-toolbar-label">Colors</Typography.Text>
        <div className="floating-toolbar-palette">
          <ColorPopover
            title="Text color"
            palette={resolvedTextColors}
            icon={<FontColorsOutlined />}
            buttonSize="small"
            chipVariant="floating"
            onSelect={(value) => setInlineTextColor(editor, value, syncToolbarState)}
          />
          <ColorPopover
            title="Background color"
            palette={resolvedBgColors}
            icon={<BgColorsOutlined />}
            buttonSize="small"
            chipVariant="floating"
            onSelect={(value) =>
              setInlineBackgroundColor(editor, value, syncToolbarState)
            }
          />
        </div>
      </div>
    </div>
  );
};