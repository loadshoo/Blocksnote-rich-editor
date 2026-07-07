import { filterSuggestionItems, mapTableCell, type PartialBlock } from "@blocknote/core";
import {
  FormattingToolbarController,
  SideMenuController,
  SuggestionMenuController,
} from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import { ConfigProvider } from "antd";
import { useEffect, useId, useMemo } from "react";
import { EditorSideMenu } from "./components/EditorSideMenu";
import { EditorToolbar } from "./components/EditorToolbar";
import { FloatingFormattingToolbar } from "./components/FloatingFormattingToolbar";
import { LinkFormModal } from "./components/LinkFormModal";
import { useNoteEditorController } from "./useNoteEditorController";
import {
  createBlockNoteTheme,
  createNoteEditorThemeStyle,
  resolveNoteEditorThemeMode,
} from "./theme";
import type { NoteEditorProps } from "@/types";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import "./note-editor.css";

const BLOCKNOTE_NAMED_COLORS = new Set([
  "default",
  "gray",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
]);

const escapeCssAttributeValue = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

const collectCustomTableCellColors = (blocks: PartialBlock[]) => {
  const textColors = new Set<string>();
  const backgroundColors = new Set<string>();

  const visitBlocks = (items: PartialBlock[]) => {
    items.forEach((block) => {
      if (block.type === "table" && block.content?.type === "tableContent") {
        block.content.rows.forEach((row) => {
          row.cells.forEach((cell) => {
            const mappedCell = mapTableCell(cell);
            const textColor = mappedCell.props.textColor;
            const backgroundColor = mappedCell.props.backgroundColor;

            if (textColor && !BLOCKNOTE_NAMED_COLORS.has(textColor)) {
              textColors.add(textColor);
            }

            if (backgroundColor && !BLOCKNOTE_NAMED_COLORS.has(backgroundColor)) {
              backgroundColors.add(backgroundColor);
            }
          });
        });
      }

      if (block.children?.length) {
        visitBlocks(block.children as PartialBlock[]);
      }
    });
  };

  visitBlocks(blocks);

  return {
    textColors: [...textColors],
    backgroundColors: [...backgroundColors],
  };
};

const createTableCellColorRules = (
  instanceId: string,
  blocks: PartialBlock[],
) => {
  const customColors = collectCustomTableCellColors(blocks);

  const textRules = customColors.textColors.map((value) => {
      const escapedValue = escapeCssAttributeValue(value);
      return `${[
        `[data-note-editor-instance="${instanceId}"] [data-content-type="table"] td[data-text-color="${escapedValue}"]`,
        `[data-note-editor-instance="${instanceId}"] [data-content-type="table"] th[data-text-color="${escapedValue}"]`,
      ].join(", ")} { color: ${value} !important; }`;
    });

  const backgroundRules = customColors.backgroundColors.map((value) => {
      const escapedValue = escapeCssAttributeValue(value);
      return `${[
        `[data-note-editor-instance="${instanceId}"] [data-content-type="table"] td[data-background-color="${escapedValue}"]`,
        `[data-note-editor-instance="${instanceId}"] [data-content-type="table"] th[data-background-color="${escapedValue}"]`,
      ].join(", ")} { background-color: ${value} !important; }`;
    });

  return [...textRules, ...backgroundRules].join("\n");
};

/**
 * 负责组合工具栏、BlockNote 视图和媒体输入控件的编辑器容器组件。
 *
 * @param props 编辑器属性。
 * @returns 完整的 NoteEditor 组件节点。
 */
export const NoteEditor = ({ className, ...props }: NoteEditorProps) => {
  const controller = useNoteEditorController(props);
  const instanceId = useId();
  const shouldShowToolbar = props.showToolbar ?? true;
  const themeMode = resolveNoteEditorThemeMode(props.theme, props.themeConfig);
  const themeStyle = useMemo(
    () => createNoteEditorThemeStyle(themeMode, props.themeConfig),
    [props.themeConfig, themeMode],
  );
  const blockNoteTheme = useMemo(
    () => createBlockNoteTheme(themeMode, props.themeConfig),
    [props.themeConfig, themeMode],
  );
  const tableCellColorStyles = useMemo(
    () => createTableCellColorRules(instanceId, controller.editor.document),
    [controller.editor.document, controller.toolbarState, instanceId],
  );

  useEffect(() => {
    const portalElement = controller.editor.portalElement;

    if (!portalElement) {
      return;
    }

    portalElement.classList.add("note-editor-theme-scope", "note-editor-portal");
    portalElement.setAttribute("data-note-editor-instance", instanceId);
    portalElement.setAttribute("data-note-editor-theme", themeMode);

    Object.entries(themeStyle).forEach(([property, value]) => {
      if (value !== undefined && value !== null) {
        portalElement.style.setProperty(property, String(value));
      }
    });
  }, [controller.editor, instanceId, themeMode, themeStyle]);

  const FormattingToolbar = () => (
    <FloatingFormattingToolbar
      textColors={props.textColors}
      backgroundColors={props.backgroundColors}
      onCreateLink={() => controller.createLink()}
    />
  );

  const SideMenu = () => (
    <EditorSideMenu
      editor={controller.editor}
      onOpenMediaPicker={controller.openMediaPicker}
      onInsertTable={controller.insertTable}
      onInsertDivider={controller.insertDivider}
      onCreateLink={controller.createLink}
    />
  );

  return (
    <div
      className={["note-editor-shell", "note-editor-theme-scope", className]
        .filter(Boolean)
        .join(" ")}
      data-note-editor-instance={instanceId}
      data-note-editor-theme={themeMode}
      style={themeStyle}
    >
      <ConfigProvider
        getPopupContainer={(triggerNode) =>
          triggerNode?.closest(".note-editor-shell") ?? document.body
        }
      >
        {tableCellColorStyles ? <style>{tableCellColorStyles}</style> : null}
        {shouldShowToolbar ? (
          <EditorToolbar
            toolbarState={controller.toolbarState}
            onUndo={controller.undo}
            onRedo={controller.redo}
            onApplyTextStyle={controller.applyTextStyle}
            onSetBlockKind={controller.setBlockKind}
            onSetTextAlignment={controller.setTextAlignment}
            onSetTextColor={controller.setTextColor}
            onSetBackgroundColor={controller.setBackgroundColor}
            onCreateLink={() => controller.createLink()}
            onNestBlock={controller.nestBlock}
            onUnnestBlock={controller.unnestBlock}
            onOpenMediaPicker={controller.openMediaPicker}
            onInsertTable={() => controller.insertTable()}
            onInsertDivider={() => controller.insertDivider()}
            textColors={props.textColors}
            backgroundColors={props.backgroundColors}
          />
        ) : null}

        <div className="note-editor-stage">
          <BlockNoteView
            editor={controller.editor}
            theme={blockNoteTheme}
            editable={props.editable ?? true}
            slashMenu={false}
            formattingToolbar={false}
            linkToolbar
            sideMenu={false}
            filePanel
            tableHandles={false}
            onChange={controller.handleBlockNoteChange}
          >
            <FormattingToolbarController formattingToolbar={FormattingToolbar} />
            <SideMenuController sideMenu={SideMenu} />
            <SuggestionMenuController
              triggerCharacter="/"
              getItems={async (query) =>
                filterSuggestionItems(controller.slashMenuItems, query)
              }
            />
          </BlockNoteView>
        </div>

        <input
          ref={controller.fileInputRef}
          className="note-editor-hidden-input"
          type="file"
          style={{ display: "none" }}
          accept={controller.pickerType === "image" ? "image/*" : "video/*"}
          onChange={(event) => {
            void controller.handleFileChange(event);
          }}
        />

        <LinkFormModal
          open={controller.linkFormState.open}
          initialUrl={controller.linkFormState.initialUrl}
          initialText={controller.linkFormState.initialText}
          onCancel={controller.cancelLinkForm}
          onSubmit={controller.submitLinkForm}
        />
      </ConfigProvider>
    </div>
  );
};
