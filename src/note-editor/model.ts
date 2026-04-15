import type { Styles } from "@blocknote/core";
import type { DefaultReactSuggestionItem } from "@blocknote/react";

/**
 * 定义编辑器支持的文本对齐方式。
 */
export type TextAlign = "left" | "center" | "right" | "justify";

/**
 * 定义工具栏可直接切换的块类型集合。
 */
export type BlockKind =
  | "paragraph"
  | "heading-1"
  | "heading-2"
  | "heading-3"
  | "bulletListItem"
  | "numberedListItem"
  | "checkListItem"
  | "quote"
  | "codeBlock";

/**
 * 描述工具栏渲染时需要的编辑器能力和当前状态快照。
 */
export interface ToolbarState {
  activeStyles: Styles<any>;
  currentBlock: BlockKind;
  isTableContext: boolean;
  textAlignment: TextAlign;
  canUndo: boolean;
  canRedo: boolean;
  canNest: boolean;
  canUnnest: boolean;
}

/**
 * 描述颜色面板中使用的标签和值对。
 */
export interface PaletteOption {
  label: string;
  value: string;
}

/**
 * 对 BlockNote 的 React 建议项类型做本地收窄，补足过滤函数依赖的 title 和 aliases 字段。
 */
export type SlashMenuItem = DefaultReactSuggestionItem & {
  title: string;
  aliases?: readonly string[];
};

/**
 * 默认编辑器文字颜色候选项（可通过 NoteEditorProps.textColors 覆盖）。
 */
export const STYLE_PALETTE: readonly PaletteOption[] = [
  { label: "Default",     value: "default" },
  { label: "Black",       value: "#0f172a" },
  { label: "Dark Gray",   value: "#374151" },
  { label: "Gray",        value: "#6b7280" },
  { label: "Brown",       value: "#78350f" },
  { label: "Orange",      value: "#c2410c" },
  { label: "Yellow",      value: "#b45309" },
  { label: "Green",       value: "#166534" },
  { label: "Teal",        value: "#0f766e" },
  { label: "Blue",        value: "#1d4ed8" },
  { label: "Indigo",      value: "#4338ca" },
  { label: "Purple",      value: "#7e22ce" },
  { label: "Pink",        value: "#be185d" },
  { label: "Red",         value: "#b91c1c" },
] as const;

/**
 * 默认编辑器文字高亮候选项（可通过 NoteEditorProps.backgroundColors 覆盖）。
 */
export const HIGHLIGHT_PALETTE: readonly PaletteOption[] = [
  { label: "No Fill",     value: "default" },
  { label: "Stone",       value: "#f5f5f4" },
  { label: "Cream",       value: "#fef9c3" },
  { label: "Peach",       value: "#fef2f2" },
  { label: "Lavender",    value: "#f5f3ff" },
  { label: "Mint",        value: "#f0fdf4" },
  { label: "Sky",         value: "#f0f9ff" },
  { label: "Orange Soft", value: "#fff7ed" },
  { label: "Pink Soft",   value: "#fdf2f8" },
  { label: "Yellow",      value: "#fef3c7" },
  { label: "Teal Light",  value: "#ccfbf1" },
  { label: "Blue Light",  value: "#dbeafe" },
] as const;