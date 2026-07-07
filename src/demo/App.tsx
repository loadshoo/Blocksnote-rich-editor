import { useState } from "react";
import { Button, ConfigProvider, Segmented, Space, Typography } from "antd";
import { NoteEditor } from "@/note-editor/NoteEditor";
import type {
  LocalMediaAsset,
  NoteEditorThemeConfig,
  NoteEditorThemeMode,
  NoteEditorValueChange,
} from "@/types";

/**
 * 演示组件库能力的页面壳组件，负责展示编辑器输出摘要和本地媒体暂存数量。
 *
 * @returns Demo 页面节点。
 */
export const DemoApp = () => {
  const [summary, setSummary] = useState<NoteEditorValueChange | null>(null);
  const [assets, setAssets] = useState<LocalMediaAsset[]>([]);
  const [themeMode, setThemeMode] = useState<NoteEditorThemeMode>("light");
  const [useBrandTheme, setUseBrandTheme] = useState(false);

  const themeConfig: NoteEditorThemeConfig = {
    mode: themeMode,
    tokens: useBrandTheme
      ? {
          accent: themeMode === "dark" ? "#fbbf24" : "#0f766e",
          accentHover: themeMode === "dark" ? "#f59e0b" : "#0d9488",
          accentSoft:
            themeMode === "dark"
              ? "rgba(251, 191, 36, 0.14)"
              : "rgba(15, 118, 110, 0.12)",
          fontEdit: '"Avenir Next", "PingFang SC", "Microsoft YaHei", sans-serif',
          radiusSm: "8px",
          radiusMd: "10px",
          radiusLg: "14px",
        }
      : undefined,
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#0f766e",
          borderRadius: 18,
          fontFamily: '"Avenir Next", "PingFang SC", "Microsoft YaHei", sans-serif',
        },
      }}
    >
      <NoteEditor
        themeConfig={themeConfig}
        onChange={setSummary}
        onLocalAssetsChange={setAssets}
        uploadFile={async ({ file }) => ({
          url: URL.createObjectURL(file),
          previewUrl: URL.createObjectURL(file),
          meta: {
            source: "local-staging",
          },
        })}
      />
    </ConfigProvider>
  );
};
