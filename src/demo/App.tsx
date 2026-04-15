import { useState } from "react";
import { ConfigProvider, Layout, Space, Typography } from "antd";
import { NoteEditor } from "@/note-editor/NoteEditor";
import type { LocalMediaAsset, NoteEditorValueChange } from "@/types";

const { Header, Content } = Layout;

/**
 * 演示组件库能力的页面壳组件，负责展示编辑器输出摘要和本地媒体暂存数量。
 *
 * @returns Demo 页面节点。
 */
export const DemoApp = () => {
  const [summary, setSummary] = useState<NoteEditorValueChange | null>(null);
  const [assets, setAssets] = useState<LocalMediaAsset[]>([]);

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
      {/* <Layout
        style={{
          minHeight: "100vh",
          background: "transparent",
        }}
      > */}
        {/* <Header
          style={{
            background: "transparent",
            height: "auto",
            lineHeight: 1.4,
            padding: "28px 32px 0",
          }}
        >
          <Space direction="vertical" size={6}>
            <Typography.Title
              level={2}
              style={{
                margin: 0,
                fontFamily: '"Iowan Old Style", "Songti SC", serif',
              }}
            >
              Enterprise Rich Text Editor Component Library
            </Typography.Title>
            <Typography.Text type="secondary">
              Supports block editing, tables, local image and video staging, and leaves clear extension points for server uploads and private npm publishing.
            </Typography.Text>
            <Typography.Text type="secondary">
              Current blocks: {summary?.blocks.length ?? 0}. Staged media: {assets.length}.
            </Typography.Text>
          </Space>
        </Header> */}

        {/* <Content> */}
          <NoteEditor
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
        {/* </Content> */}
      {/* </Layout> */}
    </ConfigProvider>
  );
};
