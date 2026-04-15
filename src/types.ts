import type { PartialBlock } from "@blocknote/core";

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
