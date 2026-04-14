import type { PartialBlock } from "@blocknote/core";

/**
 * 定义编辑器首次加载时展示的默认示例内容，用于演示块能力和媒体流程。
 */
export const defaultValue: PartialBlock[] = [
  {
    type: "heading",
    props: { level: 1 },
    content: "Next-Generation Collaborative Rich Text Editor",
  },
  {
    type: "paragraph",
    content:
      "Built on BlockNote to deliver a block-based editing experience similar to modern collaborative docs, with support for text, images, videos, and tables.",
  },
  {
    type: "bulletListItem",
    content: "Type / to open the slash menu",
  },
  {
    type: "bulletListItem",
    content: "Use the top toolbar to insert images, videos, and tables in one click",
  },
  {
    type: "bulletListItem",
    content: "Media is staged locally by default and can later switch to server uploads seamlessly",
  },
];
