import {
  BgColorsOutlined,
  BoldOutlined,
  CheckSquareOutlined,
  CodeOutlined,
  FileImageOutlined,
  FontColorsOutlined,
  InsertRowBelowOutlined,
  ItalicOutlined,
  LineOutlined,
  LinkOutlined,
  MenuOutlined,
  OrderedListOutlined,
  PlaySquareOutlined,
  RedoOutlined,
  StrikethroughOutlined,
  UndoOutlined,
  UnderlineOutlined,
} from "@ant-design/icons";
import { Button, Segmented, Tooltip } from "antd";
import { preserveEditorSelection } from "../block-utils";
import { ColorPopover } from "./ColorPopover";
import { HIGHLIGHT_PALETTE, STYLE_PALETTE } from "../model";
import type { BlockKind, PaletteOption, TextAlign, ToolbarState } from "../model";

/**
 * 描述主工具栏组件依赖的交互回调。
 */
export interface EditorToolbarProps {
  toolbarState: ToolbarState;
  onUndo: () => void;
  onRedo: () => void;
  onApplyTextStyle: (style: {
    bold?: true;
    italic?: true;
    underline?: true;
    strike?: true;
    code?: true;
  }) => void;
  onSetBlockKind: (kind: BlockKind) => void;
  onSetTextAlignment: (alignment: TextAlign) => void;
  onSetTextColor: (color: string) => void;
  onSetBackgroundColor: (color: string) => void;
  onCreateLink: () => void;
  onNestBlock: () => void;
  onUnnestBlock: () => void;
  onOpenMediaPicker: (kind: "image" | "video") => void;
  onInsertTable: () => void;
  onInsertDivider: () => void;
  /** 调用方可覆盖文字颜色列表，不传则使用内置默认值 */
  textColors?: PaletteOption[];
  /** 调用方可覆盖背景色列表，不传则使用内置默认值 */
  backgroundColors?: PaletteOption[];
}

/**
 * 渲染编辑器顶部主工具栏，仅负责展示和派发操作，不直接持有编辑器状态。
 *
 * @param props 工具栏显示状态与回调。
 * @returns 主工具栏节点。
 */
export const EditorToolbar = ({
  toolbarState,
  onUndo,
  onRedo,
  onApplyTextStyle,
  onSetBlockKind,
  onSetTextAlignment,
  onSetTextColor,
  onSetBackgroundColor,
  onCreateLink,
  onNestBlock,
  onUnnestBlock,
  onOpenMediaPicker,
  onInsertTable,
  onInsertDivider,
  textColors,
  backgroundColors,
}: EditorToolbarProps) => {
  const resolvedTextColors = textColors ?? STYLE_PALETTE;
  const resolvedBgColors = backgroundColors ?? HIGHLIGHT_PALETTE;

  return (
    <div className="note-editor-toolbar">

      {/* 分组：撤销/重做 */}
      <div className="toolbar-group" aria-label="History">
        <Tooltip title="Undo (⌘Z)">
          <Button
            type="text"
            icon={<UndoOutlined />}
            disabled={!toolbarState.canUndo}
            onClick={onUndo}
          />
        </Tooltip>
        <Tooltip title="Redo (⌘⇧Z)">
          <Button
            type="text"
            icon={<RedoOutlined />}
            disabled={!toolbarState.canRedo}
            onClick={onRedo}
          />
        </Tooltip>
      </div>

      {/* 分组：文本样式 */}
      <div className="toolbar-group" aria-label="Text styles">
        <Tooltip title="Bold">
          <Button
            type={toolbarState.activeStyles.bold ? "primary" : "text"}
            icon={<BoldOutlined />}
            onClick={() => onApplyTextStyle({ bold: true })}
          />
        </Tooltip>
        <Tooltip title="Italic">
          <Button
            type={toolbarState.activeStyles.italic ? "primary" : "text"}
            icon={<ItalicOutlined />}
            onClick={() => onApplyTextStyle({ italic: true })}
          />
        </Tooltip>
        <Tooltip title="Underline">
          <Button
            type={toolbarState.activeStyles.underline ? "primary" : "text"}
            icon={<UnderlineOutlined />}
            onClick={() => onApplyTextStyle({ underline: true })}
          />
        </Tooltip>
        <Tooltip title="Strikethrough">
          <Button
            type={toolbarState.activeStyles.strike ? "primary" : "text"}
            icon={<StrikethroughOutlined />}
            onClick={() => onApplyTextStyle({ strike: true })}
          />
        </Tooltip>
        <Tooltip title="Inline code">
          <Button
            type={toolbarState.activeStyles.code ? "primary" : "text"}
            icon={<CodeOutlined />}
            onClick={() => onApplyTextStyle({ code: true })}
          />
        </Tooltip>
        <Tooltip title="Create link">
          <Button
            type="text"
            icon={<LinkOutlined />}
            onMouseDown={preserveEditorSelection}
            onClick={onCreateLink}
          />
        </Tooltip>
        <ColorPopover
          title="Text color"
          palette={resolvedTextColors}
          icon={<FontColorsOutlined />}
          onSelect={onSetTextColor}
        />
        <ColorPopover
          title="Background color"
          palette={resolvedBgColors}
          icon={<BgColorsOutlined />}
          onSelect={onSetBackgroundColor}
        />
      </div>

      {/* 分组：块类型 */}
      <div className="toolbar-group" aria-label="Block type">
        <Segmented
          value={toolbarState.currentBlock}
          onChange={(value) => onSetBlockKind(value as BlockKind)}
          options={[
            { label: "P",     value: "paragraph",  title: "Paragraph" },
            { label: "H1",    value: "heading-1" },
            { label: "H2",    value: "heading-2" },
            { label: "H3",    value: "heading-3" },
            { label: "Quote", value: "quote" },
            { label: "Code",  value: "codeBlock" },
          ]}
        />
        <Tooltip title="Bullet list">
          <Button
            type={toolbarState.currentBlock === "bulletListItem" ? "primary" : "text"}
            icon={<MenuOutlined />}
            onClick={() => onSetBlockKind("bulletListItem")}
          />
        </Tooltip>
        <Tooltip title="Numbered list">
          <Button
            type={toolbarState.currentBlock === "numberedListItem" ? "primary" : "text"}
            icon={<OrderedListOutlined />}
            onClick={() => onSetBlockKind("numberedListItem")}
          />
        </Tooltip>
        <Tooltip title="Checklist">
          <Button
            type={toolbarState.currentBlock === "checkListItem" ? "primary" : "text"}
            icon={<CheckSquareOutlined />}
            onClick={() => onSetBlockKind("checkListItem")}
          />
        </Tooltip>
      </div>

      {/* 分组：对齐 & 层级 */}
      <div className="toolbar-group" aria-label="Layout">
        <Segmented
          value={toolbarState.textAlignment}
          onChange={(value) => onSetTextAlignment(value as TextAlign)}
          options={[
            { label: "L", value: "left",    title: "Align left" },
            { label: "C", value: "center",  title: "Center" },
            { label: "R", value: "right",   title: "Align right" },
            { label: "J", value: "justify", title: "Justify" },
          ]}
        />
        <Tooltip title="Indent">
          <Button type="text" disabled={!toolbarState.canNest} onClick={onNestBlock}>→</Button>
        </Tooltip>
        <Tooltip title="Outdent">
          <Button type="text" disabled={!toolbarState.canUnnest} onClick={onUnnestBlock}>←</Button>
        </Tooltip>
      </div>
      {/* 分组：插入内容 */}
      <div className="toolbar-group" aria-label="Insert">
        <Tooltip title="Insert image">
          <Button type="text" icon={<FileImageOutlined />} onClick={() => onOpenMediaPicker("image")} />
        </Tooltip>
        <Tooltip title="Insert video">
          <Button type="text" icon={<PlaySquareOutlined />} onClick={() => onOpenMediaPicker("video")} />
        </Tooltip>
        <Tooltip title="Insert table">
          <Button type="text" icon={<InsertRowBelowOutlined />} onClick={onInsertTable} />
        </Tooltip>
        <Tooltip title="Insert divider">
          <Button type="text" icon={<LineOutlined />} onClick={onInsertDivider} />
        </Tooltip>
      </div>

    </div>
  );
};

