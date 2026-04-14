import { LocalMediaAsset, MediaUploader } from '../../types';

export declare const isImageFile: (file: File) => boolean;
export declare const isVideoFile: (file: File) => boolean;
export declare const createLocalAsset: (file: File, kind: "image" | "video") => LocalMediaAsset;
export declare const resolveUploadResult: (file: File, kind: "image" | "video", uploadFile?: MediaUploader, blockId?: string) => Promise<{
    localAsset: LocalMediaAsset;
    remote: {
        url: string;
        id: string;
        previewUrl: string;
        meta?: undefined;
    };
} | {
    localAsset: LocalMediaAsset;
    remote: {
        url: string;
        id: string;
        previewUrl: string;
        meta: Record<string, unknown> | undefined;
    };
}>;
