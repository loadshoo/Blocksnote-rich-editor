import { PartialBlock } from '@blocknote/core';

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
export interface MediaUploadContext {
    file: File;
    blockId?: string;
}
export type MediaUploadResult = {
    url: string;
    id?: string;
    previewUrl?: string;
    meta?: Record<string, unknown>;
} | string;
export type MediaUploader = (context: MediaUploadContext) => Promise<MediaUploadResult>;
export interface NoteEditorValueChange {
    blocks: PartialBlock[];
    markdown: string;
    html: string;
}
export interface NoteEditorProps {
    value?: PartialBlock[];
    defaultValue?: PartialBlock[];
    onChange?: (value: NoteEditorValueChange) => void;
    onLocalAssetsChange?: (assets: LocalMediaAsset[]) => void;
    uploadFile?: MediaUploader;
    placeholder?: string;
    editable?: boolean;
    className?: string;
}
