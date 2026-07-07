# NoteEditor 设计文档

## 1. 项目定位

NoteEditor 是一个基于 React、TypeScript、Ant Design 和 BlockNote 封装的富文本编辑器组件库。项目目标是提供一个可复用、可发布、适合业务系统集成的块级笔记编辑器组件，而不是一个完整的独立笔记应用。

组件库对外暴露 `NoteEditor` 主组件和相关 TypeScript 类型。宿主项目负责安装 peer dependencies、传入初始内容、监听内容变化，并按需接入真实的媒体上传服务。

## 2. 技术栈

| 类型 | 选型 | 说明 |
| --- | --- | --- |
| 前端框架 | React | 组件渲染与状态组织 |
| 语言 | TypeScript | 类型约束与组件库声明文件输出 |
| 构建工具 | Vite | 本地开发、库模式构建、demo 构建 |
| 编辑器内核 | BlockNote | 块级富文本编辑、表格、媒体块、Slash Menu |
| UI 组件 | Ant Design | 工具栏、按钮、弹窗、提示等基础交互 |
| 类型声明 | vite-plugin-dts | 构建时输出 `.d.ts` 文件 |

## 3. 架构概览

```text
src/
  index.ts                         对外导出入口
  types.ts                         组件库公共类型
  demo/                            本地演示应用
  note-editor/
    NoteEditor.tsx                 主组件，组合工具栏、BlockNote 视图和弹窗
    useNoteEditorController.ts     编辑器核心控制器 Hook
    editor-actions.ts              行内样式、块样式、表格单元格操作
    block-utils.ts                 块创建、块类型转换、选区辅助函数
    media.ts                       本地媒体暂存和上传结果归一化
    slash-menu.tsx                 Slash Menu 扩展项
    toolbar-state.ts               工具栏状态快照生成
    model.ts                       内部模型、颜色面板、工具栏类型
    defaultValue.ts                默认示例内容
    note-editor.css                编辑器样式
    components/
      EditorToolbar.tsx            顶部工具栏
      FloatingFormattingToolbar.tsx 浮动格式工具栏
      EditorSideMenu.tsx           块侧边菜单
      ColorPopover.tsx             颜色选择浮层
      LinkFormModal.tsx            链接创建弹窗
```

核心分层如下：

| 层级 | 主要文件 | 职责 |
| --- | --- | --- |
| 对外 API 层 | `src/index.ts`, `src/types.ts` | 控制组件库暴露面，提供组件和公共类型 |
| 组合渲染层 | `NoteEditor.tsx` | 连接控制器、BlockNoteView、工具栏、侧边菜单、链接弹窗和隐藏文件输入 |
| 状态控制层 | `useNoteEditorController.ts` | 创建编辑器实例，管理内容同步、媒体插入、链接弹窗、工具栏状态和命令派发 |
| 命令工具层 | `editor-actions.ts`, `block-utils.ts`, `media.ts` | 封装可复用编辑器操作和媒体结果处理 |
| UI 组件层 | `components/*` | 只负责展示和回调派发，不直接持有编辑器核心状态 |

## 4. 主流程设计

### 4.1 初始化内容

编辑器初始化内容由 `createInitialContent` 决定，优先级如下：

1. `value`
2. `defaultValue`
3. 内置 `defaultValue`

这使组件同时支持受控使用、非受控默认值使用，以及开箱即用的演示内容。

### 4.2 内容变更输出

BlockNote 内容变化时，控制器会通过 `onChange` 输出三种格式：

| 字段 | 类型 | 用途 |
| --- | --- | --- |
| `blocks` | `PartialBlock[]` | 保留 BlockNote 原生块结构，适合持久化和二次编辑 |
| `markdown` | `string` | 适合搜索、摘要、轻量展示或导出 |
| `html` | `string` | 适合预览、富文本展示或导出 |

建议业务侧以 `blocks` 作为主存储格式，`markdown` 和 `html` 作为派生数据按需存储。

### 4.3 工具栏状态同步

`toolbar-state.ts` 会从当前编辑器实例中读取：

- 当前行内样式
- 当前块类型
- 当前文本对齐方式
- 是否处于表格上下文
- 撤销/重做能力
- 缩进/反缩进能力

`useEditorSelectionChange` 和 `useEditorChange` 会在选区或文档变化时刷新工具栏状态，保证按钮高亮和禁用态跟随编辑器上下文。

### 4.4 媒体插入流程

媒体支持图片和视频两类。流程如下：

1. 用户通过工具栏、侧边菜单或 Slash Menu 触发图片/视频插入。
2. 控制器记录待插入类型和参考块。
3. 隐藏的 `<input type="file">` 打开本地文件选择器。
4. `handleFileChange` 校验 MIME 类型。
5. `resolveUploadResult` 创建本地暂存资源，并调用可选的 `uploadFile`。
6. 控制器将远端或本地 URL 写入 BlockNote 媒体块。
7. 通过 `onLocalAssetsChange` 返回本地暂存资源列表。

如果未传入 `uploadFile`，组件会使用 `URL.createObjectURL(file)` 作为本地预览地址。该模式适合开发、演示或未接入服务端上传前的临时方案。

### 4.5 链接创建流程

链接创建由 `LinkFormModal` 配合控制器完成：

1. 点击链接按钮时保存当前 ProseMirror 选区。
2. 打开链接弹窗并带入当前选中文本和已存在链接。
3. 提交后尝试恢复原选区。
4. 调用 BlockNote 的 `createLink` 写入链接。

保存选区是为了避免弹窗交互导致编辑器选区丢失。

### 4.6 表格颜色处理

BlockNote 内置命名颜色有限，本项目允许自定义十六进制颜色。为了让表格单元格的自定义文字色和背景色正确显示，`NoteEditor.tsx` 会扫描当前文档中的表格单元格颜色，并生成当前实例作用域内的动态 CSS。

动态 CSS 通过 `data-note-editor-instance` 限定作用域，避免多个编辑器实例之间互相污染。

## 5. 对外 API 设计

主组件属性定义在 `src/types.ts` 的 `NoteEditorProps`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `PartialBlock[]` | - | 受控内容 |
| `defaultValue` | `PartialBlock[]` | 内置示例内容 | 非受控初始内容 |
| `onChange` | `(value: NoteEditorValueChange) => void` | - | 内容变化回调 |
| `onLocalAssetsChange` | `(assets: LocalMediaAsset[]) => void` | - | 本地暂存媒体变化回调 |
| `uploadFile` | `MediaUploader` | - | 自定义媒体上传函数 |
| `placeholder` | `string` | 内置英文提示 | 空内容提示 |
| `editable` | `boolean` | `true` | 是否可编辑 |
| `className` | `string` | - | 外层容器类名 |
| `theme` | `"light" \| "dark"` | `"light"` | 快速切换内置主题 |
| `themeConfig` | `NoteEditorThemeConfig` | - | 指定主题模式并覆盖颜色、字体、阴影、圆角等 token |
| `showToolbar` | `boolean` | `true` | 是否展示顶部主工具栏 |
| `textColors` | `{ label: string; value: string }[]` | 内置色板 | 自定义文字颜色 |
| `backgroundColors` | `{ label: string; value: string }[]` | 内置色板 | 自定义背景颜色 |

## 6. 主题设计

主题能力由 `src/note-editor/theme.ts` 负责。组件支持两层配置：

1. `theme`：快速选择内置 `light` 或 `dark` 预设。
2. `themeConfig`：可指定 `mode`，并通过 `tokens` 对预设主题做局部覆盖。

`NoteEditor` 会在每个编辑器实例根节点写入：

- `data-note-editor-theme`
- 实例级 CSS variables

这样同一页面可以同时存在不同主题的多个编辑器实例，且业务侧更新 React props 后主题会动态生效。

当 `theme` 和 `themeConfig.mode` 同时存在时，以 `themeConfig.mode` 为准。

颜色弹窗和链接弹窗会挂载在编辑器实例内部，保证弹层也能继承当前实例的主题变量。

## 7. 构建设计

`vite.config.ts` 根据构建模式区分两类产物：

| 命令 | 产物 | 用途 |
| --- | --- | --- |
| `npm run build` | `dist/` | 组件库发布产物 |
| `npm run build:demo` | `dist-demo/` | demo 应用静态产物 |

组件库构建使用 Vite library mode：

- 入口：`src/index.ts`
- 输出格式：ESM 和 CJS
- 类型声明：由 `vite-plugin-dts` 输出
- 外部依赖：React、Ant Design、BlockNote 相关包全部作为 peer dependencies，不打入组件库包内

## 8. 设计原则

1. 对外 API 保持小而稳定，只暴露业务接入需要的组件和类型。
2. 编辑器命令集中在控制器层，UI 组件保持无状态展示。
3. 媒体上传不绑定具体服务端，由宿主项目通过 `uploadFile` 注入。
4. 以 BlockNote 的 `blocks` 结构作为主要内容模型，减少格式转换损耗。
5. 本地 demo 与组件库构建分离，避免 demo 代码进入发布包。

## 9. 已知边界

- 当前没有内置服务端上传实现，只提供 `uploadFile` 扩展点。
- `markdown` 和 `html` 使用 BlockNote 的 lossy 转换方法，复杂块可能无法完全无损转换。
- 默认文案和部分提示为英文，如需业务中文化可继续抽取 i18n 配置。
- 当前仓库没有单元测试或端到端测试脚本，后续发布前建议补充核心交互测试。
