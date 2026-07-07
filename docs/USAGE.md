# NoteEditor 使用说明

## 1. 本地开发

安装依赖：

```bash
npm install
```

启动本地 demo：

```bash
npm run dev
```

构建组件库：

```bash
npm run build
```

构建 demo 静态页面：

```bash
npm run build:demo
```

预览构建结果：

```bash
npm run preview
```

## 2. 在业务项目中安装

安装组件库：

```bash
npm install note-editor
```

安装 peer dependencies：

```bash
npm install react react-dom antd @ant-design/icons @blocknote/core @blocknote/react @blocknote/mantine
```

如果使用私有 npm 仓库，请将 `note-editor` 发布到内部 registry 后再安装。

## 3. 基础用法

```tsx
import { NoteEditor } from "note-editor";
import "note-editor/dist/style.css";

export default function Page() {
  return (
    <NoteEditor
      onChange={(value) => {
        console.log(value.blocks);
        console.log(value.markdown);
        console.log(value.html);
      }}
    />
  );
}
```

## 4. 使用默认内容

```tsx
import type { PartialBlock } from "@blocknote/core";
import { NoteEditor } from "note-editor";
import "note-editor/dist/style.css";

const defaultValue: PartialBlock[] = [
  {
    type: "heading",
    props: { level: 1 },
    content: "项目周报",
  },
  {
    type: "paragraph",
    content: "这里填写本周进展、风险和下周计划。",
  },
];

export default function Page() {
  return <NoteEditor defaultValue={defaultValue} />;
}
```

## 5. 受控内容

当业务侧需要完全控制编辑器内容时，可以使用 `value` 和 `onChange`。

```tsx
import { useState } from "react";
import type { PartialBlock } from "@blocknote/core";
import { NoteEditor, type NoteEditorValueChange } from "note-editor";
import "note-editor/dist/style.css";

export default function Page() {
  const [blocks, setBlocks] = useState<PartialBlock[]>([]);

  const handleChange = (value: NoteEditorValueChange) => {
    setBlocks(value.blocks);
  };

  return <NoteEditor value={blocks} onChange={handleChange} />;
}
```

如果只是设置初始内容，优先使用 `defaultValue`。只有业务侧确实需要同步外部状态时，再使用 `value`。

## 6. 接入媒体上传

默认情况下，编辑器会用 `URL.createObjectURL(file)` 创建本地临时地址。接入真实上传服务时，传入 `uploadFile` 即可。

```tsx
import { NoteEditor } from "note-editor";
import "note-editor/dist/style.css";

export default function Page() {
  return (
    <NoteEditor
      uploadFile={async ({ file, blockId }) => {
        const formData = new FormData();
        formData.append("file", file);
        if (blockId) {
          formData.append("blockId", blockId);
        }

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        return {
          url: data.url,
          previewUrl: data.previewUrl ?? data.url,
          id: data.id,
          meta: {
            source: "server",
          },
        };
      }}
    />
  );
}
```

`uploadFile` 也可以直接返回字符串 URL：

```tsx
<NoteEditor
  uploadFile={async ({ file }) => {
    const url = await uploadToOss(file);
    return url;
  }}
/>
```

## 7. 监听本地媒体暂存

`onLocalAssetsChange` 可用于展示上传队列、统计媒体数量，或者在页面卸载前提示用户。

```tsx
import { useState } from "react";
import { NoteEditor, type LocalMediaAsset } from "note-editor";
import "note-editor/dist/style.css";

export default function Page() {
  const [assets, setAssets] = useState<LocalMediaAsset[]>([]);

  return (
    <>
      <NoteEditor onLocalAssetsChange={setAssets} />
      <div>当前媒体数量：{assets.length}</div>
    </>
  );
}
```

`LocalMediaAsset` 包含：

| 字段 | 说明 |
| --- | --- |
| `id` | 本地暂存 ID |
| `file` | 原始 File 对象 |
| `url` | 本地预览 URL |
| `kind` | `image` 或 `video` |
| `name` | 文件名 |
| `size` | 文件大小 |
| `type` | MIME 类型 |
| `createdAt` | 创建时间戳 |

## 8. 只读模式

```tsx
<NoteEditor value={blocks} editable={false} />
```

只读模式下编辑器内容不可编辑，适合详情页、审批页、知识库阅读页等场景。

## 9. 隐藏顶部工具栏

```tsx
<NoteEditor showToolbar={false} />
```

隐藏顶部工具栏后，仍保留 BlockNote 的浮动格式工具栏、侧边菜单和 Slash Menu。

## 10. 自定义颜色面板

```tsx
<NoteEditor
  textColors={[
    { label: "Default", value: "default" },
    { label: "Brand", value: "#0f766e" },
    { label: "Danger", value: "#b91c1c" },
  ]}
  backgroundColors={[
    { label: "No Fill", value: "default" },
    { label: "Brand Light", value: "#ccfbf1" },
    { label: "Warning Light", value: "#fef3c7" },
  ]}
/>
```

颜色值支持 BlockNote 命名颜色和标准 CSS 颜色值。推荐业务侧使用十六进制颜色，便于跨系统保持一致。

## 11. 动态换肤

组件内置 `light` 和 `dark` 两套主题，可通过 `theme` 快速切换：

```tsx
const [theme, setTheme] = useState<"light" | "dark">("light");

<NoteEditor theme={theme} />;
```

如果需要接入品牌色、字体、圆角、阴影等设计参数，使用 `themeConfig`：

```tsx
<NoteEditor
  themeConfig={{
    mode: "dark",
    tokens: {
      accent: "#fbbf24",
      accentHover: "#f59e0b",
      accentContrast: "#111827",
      accentSoft: "rgba(251, 191, 36, 0.14)",
      surface: "#171b20",
      toolbarBg: "#1b2026",
      fontEdit: '"Avenir Next", "PingFang SC", sans-serif',
      radiusMd: "10px",
    },
  }}
/>
```

`themeConfig` 支持动态变更。业务侧只需要更新 React state，编辑器会根据新参数重新计算实例级 CSS 变量并即时生效。

当 `theme` 和 `themeConfig.mode` 同时传入时，`themeConfig.mode` 优先。

常用 token：

| token | 说明 |
| --- | --- |
| `pageBg` | 页面背景色 |
| `surface` | 编辑器主表面色 |
| `surfaceMuted` | 次级表面色 |
| `toolbarBg` | 顶部工具栏背景 |
| `border` | 边框色 |
| `divider` | 分隔线颜色 |
| `text` | 主文本色 |
| `textMuted` | 次级文本色 |
| `textLabel` | 标签文本色 |
| `accent` | 品牌主色 |
| `accentHover` | 品牌主色 hover |
| `accentContrast` | 品牌按钮文字色 |
| `accentSoft` | 品牌浅背景 |
| `hover` | hover 背景 |
| `active` | active/selected 背景 |
| `fontUi` | UI 字体 |
| `fontMono` | 等宽字体 |
| `fontEdit` | 正文编辑区字体 |
| `radiusSm` / `radiusMd` / `radiusLg` | 圆角 |

## 12. 内容保存建议

推荐保存 `blocks` 作为主内容：

```tsx
<NoteEditor
  onChange={(value) => {
    saveDraft({
      blocks: value.blocks,
      markdown: value.markdown,
      html: value.html,
    });
  }}
/>
```

建议策略：

| 数据 | 是否建议保存 | 说明 |
| --- | --- | --- |
| `blocks` | 是 | 最适合再次载入编辑器，信息保留最完整 |
| `markdown` | 可选 | 适合搜索、摘要、纯文本导出 |
| `html` | 可选 | 适合阅读页渲染或邮件等场景 |

## 13. 发布到 npm

发布前先构建：

```bash
npm run build
```

检查包内容：

```bash
npm pack --dry-run
```

发布到公开 npm：

```bash
npm publish --access public
```

发布到私有 npm registry：

```bash
npm publish --registry=<your-private-registry>
```

`package.json` 中的 `prepublishOnly` 会在发布前自动执行 `npm run build`。

## 14. 常见问题

### 14.1 为什么业务项目还要安装 BlockNote 和 Ant Design？

这些依赖被声明为 peer dependencies，组件库不会把它们打包进去。这样可以避免宿主项目出现多个 React、多个 Ant Design 或多个 BlockNote 实例。

### 14.2 应该保存 markdown 还是 blocks？

优先保存 `blocks`。`markdown` 和 `html` 是转换结果，复杂块可能存在信息损耗。

### 14.3 不接上传服务能插入图片和视频吗？

可以。未传 `uploadFile` 时会使用本地临时 URL 预览。但这些 URL 只在当前浏览器会话中有效，不适合作为长期存储地址。

### 14.4 如何接入权限、审批、草稿等业务能力？

建议在宿主项目中围绕 `onChange`、`value`、`editable` 和 `uploadFile` 做业务封装。NoteEditor 本身保持为通用编辑器组件，不直接耦合具体业务流程。
