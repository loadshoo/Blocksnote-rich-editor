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
 * 定义编辑器文字颜色候选项。
 */
export const STYLE_PALETTE: readonly PaletteOption[] = [
  { label: "Ink Black", value: "#182230" },
  { label: "Ocean Blue", value: "#1d4ed8" },
  { label: "Teal", value: "#0f766e" },
  { label: "Maple Red", value: "#c2410c" },
] as const;

/**
 * 定义编辑器文字高亮候选项。
 */
export const HIGHLIGHT_PALETTE: readonly PaletteOption[] = [
  { label: "No Fill", value: "default" },
  { label: "Cream", value: "#fef3c7" },
  { label: "Mint", value: "#ccfbf1" },
  { label: "Mist Blue", value: "#dbeafe" },
] as const;