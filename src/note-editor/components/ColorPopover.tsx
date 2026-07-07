import { Button, Popover, Tooltip } from "antd";
import { useState } from "react";
import { preserveEditorSelection } from "../block-utils";
import type { PaletteOption } from "../model";

/**
 * 描述颜色弹窗组件的输入属性。
 */
export interface ColorPopoverProps {
  title: string;
  palette: readonly PaletteOption[];
  icon: React.ReactNode;
  onSelect: (value: string) => void;
  buttonSize?: "small" | "middle" | "large";
  chipVariant?: "default" | "floating";
}

/**
 * 渲染可复用的颜色弹窗按钮，并在弹层中提供统一的调色板网格。
 *
 * 交互约束：
 * 1. 触发按钮按下时阻止焦点转移，避免编辑器选区丢失。
 * 2. 颜色网格按钮同样保留选区，确保行内样式能直接应用到当前选中文本。
 *
 * @param props 颜色弹窗标题、图标、颜色列表与选择回调。
 * @returns 颜色弹窗触发器与内容节点。
 */
export const ColorPopover = ({
  title,
  palette,
  icon,
  onSelect,
  buttonSize,
  chipVariant = "default",
}: ColorPopoverProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger="click"
      placement="bottomLeft"
      overlayClassName="color-popover"
      getPopupContainer={(triggerNode) =>
        triggerNode.closest(".note-editor-theme-scope") ?? document.body
      }
      content={
        <div className="color-popover-grid">
          {palette.map((item) => (
            <Tooltip key={item.value} title={item.label} placement="top">
              <button
                type="button"
                className={[
                  "toolbar-color-chip",
                  chipVariant === "floating" ? "floating" : "",
                  item.value === "default" ? "is-outline" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={item.value === "default" ? undefined : { background: item.value }}
                onMouseDown={preserveEditorSelection}
                onClick={() => {
                  onSelect(item.value);
                  setOpen(false);
                }}
              />
            </Tooltip>
          ))}
        </div>
      }
    >
      <Tooltip title={title}>
        <Button
          size={buttonSize}
          type="text"
          icon={icon}
          onMouseDown={preserveEditorSelection}
        />
      </Tooltip>
    </Popover>
  );
};
