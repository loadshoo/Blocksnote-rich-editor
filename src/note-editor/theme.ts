import type { CSSProperties } from "react";
import type {
  NoteEditorThemeConfig,
  NoteEditorThemeMode,
  NoteEditorThemeTokens,
} from "@/types";

type BlockNoteTheme = {
  colors: {
    editor: { text: string; background: string };
    menu: { text: string; background: string };
    tooltip: { text: string; background: string };
    hovered: { text: string; background: string };
    selected: { text: string; background: string };
    disabled: { text: string; background: string };
    shadow: string;
    border: string;
    sideMenu: string;
  };
  borderRadius: number;
  fontFamily: string;
};

const LIGHT_THEME_TOKENS: Required<NoteEditorThemeTokens> = {
  pageBg: "#f0f2f5",
  surface: "#ffffff",
  surfaceMuted: "#f7f8fa",
  toolbarBg: "#fafbfc",
  border: "#e4e7ed",
  divider: "#edf0f4",
  text: "#111827",
  textMuted: "#6b7280",
  textLabel: "#9ca3af",
  accent: "#2563eb",
  accentHover: "#1d4ed8",
  accentContrast: "#ffffff",
  accentSoft: "#eff6ff",
  hover: "#f3f4f6",
  active: "#e9ebee",
  stageHeader: "rgba(255, 255, 255, 0.92)",
  blockHover: "rgba(37, 99, 235, 0.03)",
  chipBorder: "rgba(0, 0, 0, 0.10)",
  chipBorderHover: "rgba(0, 0, 0, 0.22)",
  chipShadow: "rgba(0, 0, 0, 0.06)",
  chipShadowHover: "rgba(0, 0, 0, 0.12)",
  shadowCard: "0 1px 2px rgba(0,0,0,.04), 0 4px 16px rgba(0,0,0,.06)",
  shadowFloat: "0 2px 8px rgba(0,0,0,.06), 0 12px 28px rgba(0,0,0,.08)",
  shadowDropdown: "0 8px 24px rgba(0,0,0,.10)",
  fontUi:
    '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Segoe UI", sans-serif',
  fontMono: '"SF Mono", "Fira Code", "JetBrains Mono", "Menlo", monospace',
  fontEdit: 'Georgia, "Noto Serif SC", "STSong", serif',
  radiusXs: "3px",
  radiusSm: "5px",
  radiusMd: "8px",
  radiusLg: "12px",
  radiusXl: "16px",
};

const DARK_THEME_TOKENS: Required<NoteEditorThemeTokens> = {
  pageBg: "#101316",
  surface: "#171b20",
  surfaceMuted: "#20252c",
  toolbarBg: "#1b2026",
  border: "#2c333c",
  divider: "#252b33",
  text: "#eef2f7",
  textMuted: "#aab4c1",
  textLabel: "#768292",
  accent: "#38bdf8",
  accentHover: "#0ea5e9",
  accentContrast: "#071117",
  accentSoft: "rgba(56, 189, 248, 0.14)",
  hover: "#242b33",
  active: "#2c343e",
  stageHeader: "rgba(23, 27, 32, 0.92)",
  blockHover: "rgba(56, 189, 248, 0.08)",
  chipBorder: "rgba(255, 255, 255, 0.16)",
  chipBorderHover: "rgba(255, 255, 255, 0.34)",
  chipShadow: "rgba(0, 0, 0, 0.24)",
  chipShadowHover: "rgba(0, 0, 0, 0.38)",
  shadowCard: "0 1px 2px rgba(0,0,0,.26), 0 16px 36px rgba(0,0,0,.24)",
  shadowFloat: "0 2px 8px rgba(0,0,0,.30), 0 18px 42px rgba(0,0,0,.36)",
  shadowDropdown: "0 18px 42px rgba(0,0,0,.38)",
  fontUi:
    '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Segoe UI", sans-serif',
  fontMono: '"SF Mono", "Fira Code", "JetBrains Mono", "Menlo", monospace',
  fontEdit: 'Georgia, "Noto Serif SC", "STSong", serif',
  radiusXs: "3px",
  radiusSm: "5px",
  radiusMd: "8px",
  radiusLg: "12px",
  radiusXl: "16px",
};

const THEME_TOKEN_VARIABLES: Record<keyof NoteEditorThemeTokens, string> = {
  pageBg: "--note-editor-color-page-bg",
  surface: "--note-editor-color-surface",
  surfaceMuted: "--note-editor-color-surface-muted",
  toolbarBg: "--note-editor-color-toolbar-bg",
  border: "--note-editor-color-border",
  divider: "--note-editor-color-divider",
  text: "--note-editor-color-text",
  textMuted: "--note-editor-color-text-muted",
  textLabel: "--note-editor-color-text-label",
  accent: "--note-editor-color-accent",
  accentHover: "--note-editor-color-accent-hover",
  accentContrast: "--note-editor-color-accent-contrast",
  accentSoft: "--note-editor-color-accent-soft",
  hover: "--note-editor-color-hover",
  active: "--note-editor-color-active",
  stageHeader: "--note-editor-color-stage-header",
  blockHover: "--note-editor-color-block-hover",
  chipBorder: "--note-editor-color-chip-border",
  chipBorderHover: "--note-editor-color-chip-border-hover",
  chipShadow: "--note-editor-color-chip-shadow",
  chipShadowHover: "--note-editor-color-chip-shadow-hover",
  shadowCard: "--note-editor-shadow-card",
  shadowFloat: "--note-editor-shadow-float",
  shadowDropdown: "--note-editor-shadow-dropdown",
  fontUi: "--font-ui",
  fontMono: "--font-mono",
  fontEdit: "--font-edit",
  radiusXs: "--r-xs",
  radiusSm: "--r-sm",
  radiusMd: "--r-md",
  radiusLg: "--r-lg",
  radiusXl: "--r-xl",
};

const parsePixelValue = (value: string) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 6;
};

export const resolveNoteEditorThemeTokens = (
  mode: NoteEditorThemeMode,
  themeConfig?: NoteEditorThemeConfig,
): Required<NoteEditorThemeTokens> => {
  const preset = mode === "dark" ? DARK_THEME_TOKENS : LIGHT_THEME_TOKENS;

  return {
    ...preset,
    ...themeConfig?.tokens,
  };
};

export const resolveNoteEditorThemeMode = (
  theme?: NoteEditorThemeMode,
  themeConfig?: NoteEditorThemeConfig,
): NoteEditorThemeMode => themeConfig?.mode ?? theme ?? "light";

export const createNoteEditorThemeStyle = (
  mode: NoteEditorThemeMode,
  themeConfig?: NoteEditorThemeConfig,
): CSSProperties => {
  const tokens = resolveNoteEditorThemeTokens(mode, themeConfig);

  return Object.entries(THEME_TOKEN_VARIABLES).reduce<CSSProperties>(
    (style, [key, variableName]) => {
      const value = tokens[key as keyof NoteEditorThemeTokens];

      if (value) {
        return {
          ...style,
          [variableName]: value,
        };
      }

      return style;
    },
    {},
  );
};

export const createBlockNoteTheme = (
  mode: NoteEditorThemeMode,
  themeConfig?: NoteEditorThemeConfig,
): BlockNoteTheme => {
  const tokens = resolveNoteEditorThemeTokens(mode, themeConfig);

  return {
    colors: {
      editor: {
        text: tokens.text,
        background: tokens.surface,
      },
      menu: {
        text: tokens.text,
        background: tokens.surface,
      },
      tooltip: {
        text: tokens.text,
        background: tokens.surfaceMuted,
      },
      hovered: {
        text: tokens.text,
        background: tokens.hover,
      },
      selected: {
        text: tokens.accentContrast,
        background: tokens.accent,
      },
      disabled: {
        text: tokens.textLabel,
        background: tokens.surfaceMuted,
      },
      shadow: tokens.chipShadowHover,
      border: tokens.border,
      sideMenu: tokens.textLabel,
    },
    borderRadius: parsePixelValue(tokens.radiusMd),
    fontFamily: tokens.fontUi,
  };
};
