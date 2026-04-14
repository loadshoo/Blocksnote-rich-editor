import { useBlockNoteEditor, useEditorChange, useEditorSelectionChange } from "@blocknote/react";
import { Button, Segmented, Space, Typography } from "antd";
import {
  BgColorsOutlined,
  BoldOutlined,
  CodeOutlined,
  ItalicOutlined,
  StrikethroughOutlined,
  UnderlineOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { createBlockUpdate, preserveEditorSelection } from "../block-utils";
import {
  setInlineBackgroundColor,
  setInlineTextColor,
  toggleInlineStyle,
  updateCurrentBlocks,
} from "../editor-actions";
import { HIGHLIGHT_PALETTE, STYLE_PALETTE } from "../model";
import { createToolbarState } from "../toolbar-state";
import type { BlockKind, TextAlign, ToolbarState } from "../model";

/**
 * 渲染编辑器浮动格式工具栏，专门服务于选区内的快速格式调整。
 *
 * @returns 浮动工具栏节点。
 */
export const FloatingFormattingToolbar = () => {
  const editor = useBlockNoteEditor();
  const [toolbarState, setToolbarState] = useState<ToolbarState>(() =>
    createToolbarState(editor),
  );

  const syncToolbarState = () => {
    setToolbarState(createToolbarState(editor));
  };

  useEditorSelectionChange(syncToolbarState, editor);
  useEditorChange(syncToolbarState, editor);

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
          {STYLE_PALETTE.slice(0, 3).map((item) => (
            <button
              key={item.value}
              className="toolbar-color-chip floating"
              style={{ background: item.value }}
              onMouseDown={preserveEditorSelection}
              onClick={() => setInlineTextColor(editor, item.value, syncToolbarState)}
              type="button"
            />
          ))}
          {HIGHLIGHT_PALETTE.slice(1).map((item) => (
            <button
              key={item.value}
              className="toolbar-color-chip floating"
              style={{ background: item.value }}
              onMouseDown={preserveEditorSelection}
              onClick={() =>
                setInlineBackgroundColor(editor, item.value, syncToolbarState)
              }
              type="button"
            />
          ))}
        </div>
      </div>
    </div>
  );
};