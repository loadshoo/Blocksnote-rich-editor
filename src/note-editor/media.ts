import type { LocalMediaAsset, MediaUploader } from "@/types";

/**
 * 生成本地媒体资源的临时唯一标识。
 *
 * @returns 适合前端暂存使用的资源 id。
 */
const createAssetId = () =>
  `asset_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

/**
 * 判断文件是否为图片类型。
 *
 * @param file 待检查文件。
 * @returns 当文件 MIME 以 image/ 开头时返回 true。
 */
export const isImageFile = (file: File) => file.type.startsWith("image/");

/**
 * 判断文件是否为视频类型。
 *
 * @param file 待检查文件。
 * @returns 当文件 MIME 以 video/ 开头时返回 true。
 */
export const isVideoFile = (file: File) => file.type.startsWith("video/");

/**
 * 将原始文件封装为本地暂存媒体对象，便于上传前预览和列表展示。
 *
 * @param file 原始媒体文件。
 * @param kind 媒体类型。
 * @returns 包含预览地址和元信息的本地媒体对象。
 */
export const createLocalAsset = (
  file: File,
  kind: "image" | "video",
): LocalMediaAsset => ({
  id: createAssetId(),
  file,
  url: URL.createObjectURL(file),
  kind,
  name: file.name,
  size: file.size,
  type: file.type,
  createdAt: Date.now(),
});

/**
 * 统一解析媒体上传结果，并始终返回本地暂存资源与远端可写入块的地址信息。
 *
 * @param file 原始媒体文件。
 * @param kind 媒体类型。
 * @param uploadFile 可选的外部上传实现。
 * @param blockId 可选的块 id，用于上传链路定位来源块。
 * @returns 归一化后的本地和远端媒体结果。
 */
export const resolveUploadResult = async (
  file: File,
  kind: "image" | "video",
  uploadFile?: MediaUploader,
  blockId?: string,
) => {
  const localAsset = createLocalAsset(file, kind);

  if (!uploadFile) {
    return {
      localAsset,
      remote: {
        url: localAsset.url,
        id: localAsset.id,
        previewUrl: localAsset.url,
      },
    };
  }

  const result = await uploadFile({ file, blockId });

  if (typeof result === "string") {
    return {
      localAsset,
      remote: {
        url: result,
        id: localAsset.id,
        previewUrl: result,
      },
    };
  }

  return {
    localAsset,
    remote: {
      url: result.url,
      id: result.id ?? localAsset.id,
      previewUrl: result.previewUrl ?? result.url,
      meta: result.meta,
    },
  };
};
