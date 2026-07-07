import type { PartialBlock } from "@blocknote/core";

/**
 * 定义编辑器内置主题模式。
 */
export type NoteEditorThemeMode = "light" | "dark";

/**
 * 描述编辑器主题可覆盖的设计 token。
 */
export interface NoteEditorThemeTokens {
  pageBg?: string;
  surface?: string;
  surfaceMuted?: string;
  toolbarBg?: string;
  border?: string;
  divider?: string;
  text?: string;
  textMuted?: string;
  textLabel?: string;
  accent?: string;
  accentHover?: string;
  accentContrast?: string;
  accentSoft?: string;
  hover?: string;
  active?: string;
  stageHeader?: string;
  blockHover?: string;
  chipBorder?: string;
  chipBorderHover?: string;
  chipShadow?: string;
  chipShadowHover?: string;
  shadowCard?: string;
  shadowFloat?: string;
  shadowDropdown?: string;
  fontUi?: string;
  fontMono?: string;
  fontEdit?: string;
  radiusXs?: string;
  radiusSm?: string;
  radiusMd?: string;
  radiusLg?: string;
  radiusXl?: string;
}

/**
 * 描述编辑器主题配置。mode 选择预设，tokens 对预设做局部覆盖。
 */
export interface NoteEditorThemeConfig {
  mode?: NoteEditorThemeMode;
  tokens?: NoteEditorThemeTokens;
}

/**
 * 描述编辑器中本地暂存的媒体资源，用于上传前预览和业务回调。
 */
export interface LocalMediaAsset {
  id: string;
  file: File;
  url: string;
  kind: "image" | "video";
  name: string;
  size: number;
  type: string;
  createdAt: number;
}

/**
 * 描述调用外部上传函数时传入的上下文参数。
 */
export interface MediaUploadContext {
  file: File;
  blockId?: string;
}

/**
 * 描述外部上传函数允许返回的结果格式。
 */
export type MediaUploadResult =
  | {
      url: string;
      id?: string;
      previewUrl?: string;
      meta?: Record<string, unknown>;
    }
  | string;

/**
 * 定义媒体上传器签名，允许调用方接入真实服务端上传实现。
 */
export type MediaUploader = (
  context: MediaUploadContext,
) => Promise<MediaUploadResult>;

/**
 * 描述编辑器内容变化时返回给业务侧的多格式内容快照。
 */
export interface NoteEditorValueChange {
  blocks: PartialBlock[];
  markdown: string;
  html: string;
}

/**
 * 定义编辑器对外暴露的组件属性。
 */
export interface NoteEditorProps {
  value?: PartialBlock[];
  defaultValue?: PartialBlock[];
  onChange?: (value: NoteEditorValueChange) => void;
  onLocalAssetsChange?: (assets: LocalMediaAsset[]) => void;
  uploadFile?: MediaUploader;
  placeholder?: string;
  editable?: boolean;
  className?: string;
  /**
   * 快速切换内置主题模式。默认 light。
   */
  theme?: NoteEditorThemeMode;
  /**
   * 主题配置，可指定 mode 并覆盖颜色、字体、阴影、圆角等 token。
   * 当 theme 和 themeConfig.mode 同时存在时，themeConfig.mode 优先。
   */
  themeConfig?: NoteEditorThemeConfig;
  /**
   * 控制顶部主工具栏是否展示，默认显示。
   */
  showToolbar?: boolean;
  /**
   * 自定义文字颜色面板（替换内置默认值）。
   * 元素格式：{ label: string; value: string }
   */
  textColors?: Array<{ label: string; value: string }>;
  /**
   * 自定义文字背景色面板（替换内置默认值）。
   * 元素格式：{ label: string; value: string }
   */
  backgroundColors?: Array<{ label: string; value: string }>;
}
