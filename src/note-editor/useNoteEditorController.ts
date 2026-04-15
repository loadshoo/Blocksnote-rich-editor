import type { ChangeEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BlockNoteSchema, createStyleSpec, defaultStyleSpecs, type Block, type BlockNoteEditor, type PartialBlock, type Styles } from "@blocknote/core";
import { TextSelection } from "prosemirror-state";
import {
  getDefaultReactSlashMenuItems,
  useCreateBlockNote,
  useEditorChange,
  useEditorSelectionChange,
} from "@blocknote/react";
import { message } from "antd";
import {
  createBlockUpdate,
  createInitialContent,
  createTableBlock,
  getLastBlock,
} from "./block-utils";
import {
  setInlineBackgroundColor,
  setInlineTextColor,
  toggleInlineStyle,
  updateCurrentBlocks,
} from "./editor-actions";
import { isImageFile, isVideoFile, resolveUploadResult } from "./media";
import { createSlashMenuItems } from "./slash-menu";
import { createToolbarState } from "./toolbar-state";
import type { LinkFormValues } from "./components/LinkFormModal";
import type { BlockKind, SlashMenuItem, TextAlign, ToolbarState } from "./model";
import type {
  LocalMediaAsset,
  NoteEditorProps,
  NoteEditorValueChange,
} from "@/types";


const textColor = createStyleSpec({
  type: "textColor",
  propSchema: "string", // 允许任意颜色
}, {
    render: (value) => {
      const dom = document.createElement("span");

      if (value) {
        dom.style.color = value;
      }

      return {
        dom,
        contentDOM: dom, // 🔥 关键：允许内部继续编辑
      };
    },
  });

const backgroundColor = createStyleSpec({
  type: "backgroundColor",
  propSchema: "string",
}, {
    render: (value) => {
      const dom = document.createElement("span");

      if (value) {
        dom.style.backgroundColor = value;
      }

      return {
        dom,
        contentDOM: dom, // 允许内部继续编辑
      };
    },
  });

const styleSpecs = {
  ...defaultStyleSpecs,
  textColor,
  backgroundColor,
};

/**
 * 描述编辑器控制器对外暴露的状态和交互接口。
 */
export interface NoteEditorController {
  editor: BlockNoteEditor;
  fileInputRef: React.MutableRefObject<HTMLInputElement | null>;
  pickerType: "image" | "video";
  localAssets: LocalMediaAsset[];
  toolbarState: ToolbarState;
  linkFormState: {
    open: boolean;
    initialUrl: string;
    initialText: string;
  };
  slashMenuItems: SlashMenuItem[];
  handleBlockNoteChange: () => void;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
  openMediaPicker: (
    kind: "image" | "video",
    referenceBlock?: Block<any, any, any>,
  ) => void;
  insertTable: (referenceBlock?: Block<any, any, any>) => void;
  insertDivider: (referenceBlock?: Block<any, any, any>) => void;
  applyTextStyle: (style: Styles<any>) => void;
  setTextColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  setBlockKind: (kind: BlockKind) => void;
  setTextAlignment: (alignment: TextAlign) => void;
  createLink: (referenceBlock?: Block<any, any, any>) => void;
  cancelLinkForm: () => void;
  submitLinkForm: (values: LinkFormValues) => void;
  undo: () => void;
  redo: () => void;
  nestBlock: () => void;
  unnestBlock: () => void;
}

interface SavedLinkSelection {
  from: number;
  to: number;
  startBlockId?: string;
  endBlockId?: string;
}

/**
 * 封装 NoteEditor 的状态管理、BlockNote 实例同步、媒体插入以及工具栏命令。
 *
 * @param props 编辑器组件属性。
 * @returns 渲染层所需的状态和命令集合。
 */
export const useNoteEditorController = (
  props: NoteEditorProps,
): NoteEditorController => {
  const {
    value,
    defaultValue,
    onChange,
    onLocalAssetsChange,
    uploadFile,
    placeholder = "Type '/' to open the slash menu and start organizing content like a collaborative doc",
    editable = true,
  } = props;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingMediaTypeRef = useRef<"image" | "video">("image");
  const pendingInsertAfterBlockRef =
    useRef<Block<any, any, any> | undefined>(undefined);
  const pendingLinkSelectionRef = useRef<SavedLinkSelection | null>(null);
  const [pickerType, setPickerType] = useState<"image" | "video">("image");
  const [localAssets, setLocalAssets] = useState<LocalMediaAsset[]>([]);
  const [linkFormState, setLinkFormState] = useState({
    open: false,
    initialUrl: "",
    initialText: "",
  });

  const initialContent = useMemo(
    () => createInitialContent({ ...props, placeholder, editable }),
    [defaultValue, editable, placeholder, props, value],
  );

  const schema = BlockNoteSchema.create({
    styleSpecs,
  });

  const editor = useCreateBlockNote({
    initialContent,
    placeholder,
    schema,
    tables: {
      splitCells: true,
      cellBackgroundColor: true,
      cellTextColor: true,
      headers: true,
    },
    uploadFile: async (file, blockId) => {
      const kind = isVideoFile(file) ? "video" : "image";
      const { remote, localAsset } = await resolveUploadResult(
        file,
        kind,
        uploadFile,
        blockId,
      );

      setLocalAssets((current) => {
        const next = [...current.filter((item) => item.id !== localAsset.id), localAsset];
        onLocalAssetsChange?.(next);
        return next;
      });

      return {
        url: remote.url,
        id: remote.id,
        previewUrl: remote.previewUrl,
        ...remote.meta,
      };
    },
  });

  const [toolbarState, setToolbarState] = useState<ToolbarState>(() =>
    createToolbarState(editor),
  );

  const syncToolbarState = () => {
    setToolbarState(createToolbarState(editor));
  };

  useEditorSelectionChange(syncToolbarState, editor);
  useEditorChange(syncToolbarState, editor);

  useEffect(() => {
    editor.isEditable = editable;
  }, [editable, editor]);

  useEffect(() => {
    return () => {
      localAssets.forEach((asset) => URL.revokeObjectURL(asset.url));
    };
  }, [localAssets]);

  useEffect(() => {
    if (!value) {
      return;
    }

    const current = editor.document;
    const nextSerialized = JSON.stringify(value);
    const currentSerialized = JSON.stringify(current);

    if (nextSerialized !== currentSerialized) {
      editor.replaceBlocks(current, value);
      syncToolbarState();
    }
  }, [editor, value]);

  const emitChange = (instance: BlockNoteEditor) => {
    const blocks = instance.document;
    const markdown = instance.blocksToMarkdownLossy(blocks);
    const html = instance.blocksToHTMLLossy(blocks);

    onChange?.({
      blocks,
      markdown,
      html,
    });
  };

  const handleBlockNoteChange = () => {
    emitChange(editor);
  };

  const openMediaPicker = (
    kind: "image" | "video",
    referenceBlock?: Block<any, any, any>,
  ) => {
    pendingMediaTypeRef.current = kind;
    pendingInsertAfterBlockRef.current = referenceBlock;
    setPickerType(kind);
    fileInputRef.current?.click();
  };

  const applyAndSync = (action: () => void) => {
    action();
    syncToolbarState();
    emitChange(editor);
  };

  const insertTable = (referenceBlock?: Block<any, any, any>) => {
    const targetBlock =
      referenceBlock ?? editor.getTextCursorPosition().block ?? getLastBlock(editor);

    if (!targetBlock) {
      return;
    }

    applyAndSync(() => {
      editor.insertBlocks([createTableBlock()], targetBlock, "after");
    });
  };

  const insertDivider = (referenceBlock?: Block<any, any, any>) => {
    const targetBlock =
      referenceBlock ?? editor.getTextCursorPosition().block ?? getLastBlock(editor);

    if (!targetBlock) {
      return;
    }

    applyAndSync(() => {
      editor.insertBlocks([{ type: "divider" }], targetBlock, "after");
    });
  };

  const insertMediaBlock = async (file: File) => {
    const kind = pendingMediaTypeRef.current;
    const { remote, localAsset } = await resolveUploadResult(file, kind, uploadFile);

    setLocalAssets((current) => {
      const next = [...current.filter((item) => item.id !== localAsset.id), localAsset];
      onLocalAssetsChange?.(next);
      return next;
    });

    const block: PartialBlock =
      kind === "image"
        ? {
          type: "image",
          props: {
            name: file.name,
            url: remote.url,
            caption: "Locally staged image",
          },
        }
        : {
          type: "video",
          props: {
            name: file.name,
            url: remote.url,
            caption: "Locally staged video",
            showPreview: true,
          },
        };

    const referenceBlock =
      pendingInsertAfterBlockRef.current ??
      editor.getTextCursorPosition().block ??
      getLastBlock(editor);
    pendingInsertAfterBlockRef.current = undefined;

    if (!referenceBlock) {
      return;
    }

    applyAndSync(() => {
      editor.insertBlocks([block], referenceBlock, "after");
    });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    const kind = pendingMediaTypeRef.current;

    if (kind === "image" && !isImageFile(file)) {
      message.warning("Please choose an image file.");
      return;
    }

    if (kind === "video" && !isVideoFile(file)) {
      message.warning("Please choose a video file.");
      return;
    }

    await insertMediaBlock(file);
  };

  const applyTextStyle = (style: Styles<any>) => {
    applyAndSync(() => {
      toggleInlineStyle(editor, style);
    });
  };

  const setTextColor = (color: string) => {
    applyAndSync(() => {
      setInlineTextColor(editor, color);
    });
  };

  const setBackgroundColor = (color: string) => {
    applyAndSync(() => {
      setInlineBackgroundColor(editor, color);
    });
  };

  const setBlockKind = (kind: BlockKind) => {
    applyAndSync(() => {
      updateCurrentBlocks(editor, createBlockUpdate(kind));
    });
  };

  const setTextAlignment = (alignment: TextAlign) => {
    applyAndSync(() => {
      updateCurrentBlocks(editor, {
        props: {
          textAlignment: alignment,
        },
      });
    });
  };

  const createLink = (referenceBlock?: Block<any, any, any>) => {
    if (referenceBlock) {
      const currentBlock = editor.getTextCursorPosition().block;
      if (!currentBlock || currentBlock.id !== referenceBlock.id) {
        editor.setTextCursorPosition(referenceBlock, "end");
      }
    }

    editor.focus();

    const blockSelection = editor.getSelection()?.blocks;
    const currentBlock = editor.getTextCursorPosition().block;
    const currentSelection = editor.prosemirrorState.selection;

    pendingLinkSelectionRef.current = {
      from: currentSelection.from,
      to: currentSelection.to,
      startBlockId: blockSelection?.[0]?.id ?? currentBlock.id,
      endBlockId: blockSelection?.[blockSelection.length - 1]?.id ?? currentBlock.id,
    };

    setLinkFormState({
      open: true,
      initialUrl: editor.getSelectedLinkUrl() ?? "",
      initialText: editor.getSelectedText(),
    });
  };

  const cancelLinkForm = () => {
    pendingLinkSelectionRef.current = null;
    setLinkFormState({
      open: false,
      initialUrl: "",
      initialText: "",
    });
  };

  const submitLinkForm = ({ url, text }: LinkFormValues) => {
    const normalizedUrl = url.trim();
    const normalizedText = text.trim();
    const savedSelection = pendingLinkSelectionRef.current;

    applyAndSync(() => {
      editor.focus();

      if (savedSelection) {
        try {
          const nextSelection = TextSelection.create(
            editor.prosemirrorState.doc,
            savedSelection.from,
            savedSelection.to,
          );

          editor.prosemirrorView.dispatch(
            editor.prosemirrorState.tr.setSelection(nextSelection),
          );
        } catch {
          if (savedSelection.startBlockId && savedSelection.endBlockId) {
            if (savedSelection.startBlockId === savedSelection.endBlockId) {
              editor.setTextCursorPosition(savedSelection.startBlockId, "end");
            } else {
              editor.setSelection(
                savedSelection.startBlockId,
                savedSelection.endBlockId,
              );
            }
          }
        }
      }

      editor.createLink(normalizedUrl, normalizedText);
    });

    cancelLinkForm();
  };

  const undo = () => {
    applyAndSync(() => void editor.undo());
  };

  const redo = () => {
    applyAndSync(() => void editor.redo());
  };

  const nestBlock = () => {
    applyAndSync(() => editor.nestBlock());
  };

  const unnestBlock = () => {
    applyAndSync(() => editor.unnestBlock());
  };

  const slashMenuItems = useMemo<SlashMenuItem[]>(() => {
    const defaultItems = getDefaultReactSlashMenuItems(editor) as SlashMenuItem[];

    return createSlashMenuItems({
      editor,
      defaultItems,
      onOpenMediaPicker: (kind) => openMediaPicker(kind),
      onInsertTable: () => insertTable(),
    });
  }, [editor, openMediaPicker, insertTable]);

  return {
    editor,
    fileInputRef,
    pickerType,
    localAssets,
    toolbarState,
    linkFormState,
    slashMenuItems,
    handleBlockNoteChange,
    handleFileChange,
    openMediaPicker,
    insertTable,
    insertDivider,
    applyTextStyle,
    setTextColor,
    setBackgroundColor,
    setBlockKind,
    setTextAlignment,
    createLink,
    cancelLinkForm,
    submitLinkForm,
    undo,
    redo,
    nestBlock,
    unnestBlock,
  };
};