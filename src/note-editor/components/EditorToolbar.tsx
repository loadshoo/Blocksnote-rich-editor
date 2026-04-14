import {
  BgColorsOutlined,
  BoldOutlined,
  CodeOutlined,
  FileImageOutlined,
  FontColorsOutlined,
  InsertRowBelowOutlined,
  ItalicOutlined,
  MenuOutlined,
  OrderedListOutlined,
  PlaySquareOutlined,
  RedoOutlined,
  SendOutlined,
  StrikethroughOutlined,
  UndoOutlined,
  UnderlineOutlined,
} from "@ant-design/icons";
import { Button, Divider, Flex, Segmented, Space, Tag, Tooltip, Typography } from "antd";
import { preserveEditorSelection } from "../block-utils";
import { HIGHLIGHT_PALETTE, STYLE_PALETTE } from "../model";
import type { BlockKind, TextAlign, ToolbarState } from "../model";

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
  onNestBlock: () => void;
  onUnnestBlock: () => void;
  onOpenMediaPicker: (kind: "image" | "video") => void;
  onInsertTable: () => void;
  onInsertDivider: () => void;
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
  onNestBlock,
  onUnnestBlock,
  onOpenMediaPicker,
  onInsertTable,
  onInsertDivider,
}: EditorToolbarProps) => {
  return (
    <>
      <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
        <Space size={12} wrap>
          <div>
            <Typography.Title level={4} className="note-editor-title">
              NoteEditor
            </Typography.Title>
            <Typography.Text type="secondary">
              Grouped tools and block-based editing for enterprise documentation workflows
            </Typography.Text>
          </div>
          <Tag color="gold">Feishu-like UX</Tag>
          <Tag color="blue">Grouped Toolbar</Tag>
          <Tag color="cyan">BlockNote</Tag>
        </Space>

        <Space wrap>
          <Button icon={<UndoOutlined />} disabled={!toolbarState.canUndo} onClick={onUndo} />
          <Button icon={<RedoOutlined />} disabled={!toolbarState.canRedo} onClick={onRedo} />
          <Button type="primary" icon={<SendOutlined />}>
            Reserved workflow action
          </Button>
        </Space>
      </Flex>

      <Divider />

      <div className="note-editor-toolbar">
        <div className="toolbar-group">
          <Typography.Text className="toolbar-group-label">Text styles</Typography.Text>
          <Space size={8} wrap>
            <Tooltip title="Bold">
              <Button
                type={toolbarState.activeStyles.bold ? "primary" : "default"}
                icon={<BoldOutlined />}
                onClick={() => onApplyTextStyle({ bold: true })}
              />
            </Tooltip>
            <Tooltip title="Italic">
              <Button
                type={toolbarState.activeStyles.italic ? "primary" : "default"}
                icon={<ItalicOutlined />}
                onClick={() => onApplyTextStyle({ italic: true })}
              />
            </Tooltip>
            <Tooltip title="Underline">
              <Button
                type={toolbarState.activeStyles.underline ? "primary" : "default"}
                icon={<UnderlineOutlined />}
                onClick={() => onApplyTextStyle({ underline: true })}
              />
            </Tooltip>
            <Tooltip title="Strikethrough">
              <Button
                type={toolbarState.activeStyles.strike ? "primary" : "default"}
                icon={<StrikethroughOutlined />}
                onClick={() => onApplyTextStyle({ strike: true })}
              />
            </Tooltip>
            <Tooltip title="Inline code">
              <Button
                type={toolbarState.activeStyles.code ? "primary" : "default"}
                icon={<CodeOutlined />}
                onClick={() => onApplyTextStyle({ code: true })}
              />
            </Tooltip>
          </Space>
        </div>

        <div className="toolbar-group">
          <Typography.Text className="toolbar-group-label">Document structure</Typography.Text>
          <Segmented
            value={toolbarState.currentBlock}
            onChange={(value) => onSetBlockKind(value as BlockKind)}
            options={[
              { label: "Body", value: "paragraph" },
              { label: "H1", value: "heading-1" },
              { label: "H2", value: "heading-2" },
              { label: "H3", value: "heading-3" },
              { label: "Quote", value: "quote" },
              { label: "Code block", value: "codeBlock" },
            ]}
          />
          <Space size={8} wrap>
            <Button
              type={
                toolbarState.currentBlock === "bulletListItem" ? "primary" : "default"
              }
              icon={<MenuOutlined />}
              onClick={() => onSetBlockKind("bulletListItem")}
            >
              Bullet list
            </Button>
            <Button
              type={
                toolbarState.currentBlock === "numberedListItem"
                  ? "primary"
                  : "default"
              }
              icon={<OrderedListOutlined />}
              onClick={() => onSetBlockKind("numberedListItem")}
            >
              Numbered list
            </Button>
            <Button
              type={
                toolbarState.currentBlock === "checkListItem" ? "primary" : "default"
              }
              onClick={() => onSetBlockKind("checkListItem")}
            >
              Checklist
            </Button>
          </Space>
        </div>

        <div className="toolbar-group">
          <Typography.Text className="toolbar-group-label">Layout and hierarchy</Typography.Text>
          <Segmented
            value={toolbarState.textAlignment}
            onChange={(value) => onSetTextAlignment(value as TextAlign)}
            options={[
              { label: "Left", value: "left" },
              { label: "Center", value: "center" },
              { label: "Right", value: "right" },
              { label: "Justify", value: "justify" },
            ]}
          />
          <Space size={8} wrap>
            <Button disabled={!toolbarState.canNest} onClick={onNestBlock}>
              Indent
            </Button>
            <Button disabled={!toolbarState.canUnnest} onClick={onUnnestBlock}>
              Outdent
            </Button>
          </Space>
        </div>

        <div className="toolbar-group">
          <Typography.Text className="toolbar-group-label">Accent colors</Typography.Text>
          <div className="toolbar-palette-row">
            <Space size={6} wrap>
              <Typography.Text className="toolbar-inline-label">
                <FontColorsOutlined /> Text
              </Typography.Text>
              {STYLE_PALETTE.map((item) => (
                <Tooltip key={item.value} title={item.label}>
                  <button
                    className="toolbar-color-chip"
                    style={{ background: item.value }}
                    onMouseDown={preserveEditorSelection}
                    onClick={() => onSetTextColor(item.value)}
                    type="button"
                  />
                </Tooltip>
              ))}
            </Space>
            <Space size={6} wrap>
              <Typography.Text className="toolbar-inline-label">
                <BgColorsOutlined /> Background
              </Typography.Text>
              {HIGHLIGHT_PALETTE.map((item) => (
                <Tooltip key={item.value} title={item.label}>
                  <button
                    className={[
                      "toolbar-color-chip",
                      item.value === "default" ? "is-outline" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={
                      item.value === "default" ? undefined : { background: item.value }
                    }
                    onMouseDown={preserveEditorSelection}
                    onClick={() => onSetBackgroundColor(item.value)}
                    type="button"
                  />
                </Tooltip>
              ))}
            </Space>
          </div>
        </div>

        <div className="toolbar-group">
          <Typography.Text className="toolbar-group-label">Insert content</Typography.Text>
          <Space size={8} wrap>
            <Button icon={<FileImageOutlined />} onClick={() => onOpenMediaPicker("image")}>
              Image
            </Button>
            <Button icon={<PlaySquareOutlined />} onClick={() => onOpenMediaPicker("video")}>
              Video
            </Button>
            <Button icon={<InsertRowBelowOutlined />} onClick={onInsertTable}>
              Table
            </Button>
            <Button onClick={onInsertDivider}>Divider</Button>
          </Space>
        </div>
      </div>
    </>
  );
};