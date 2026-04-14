import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    dts({
      include: ["src"],
      exclude: ["src/demo/**/*"],
      insertTypesEntry: true,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  css: {
    devSourcemap: true,
  },
  build:
    mode === "demo"
      ? {
          outDir: "dist-demo",
        }
      : {
          lib: {
            entry: path.resolve(__dirname, "src/index.ts"),
            name: "NoteEditor",
            fileName: (format) => `index.${format}.js`,
            formats: ["es", "cjs"],
          },
          rollupOptions: {
            external: [
              "react",
              "react-dom",
              "antd",
              "@ant-design/icons",
              "@blocknote/core",
              "@blocknote/react",
              "@blocknote/mantine",
            ],
            output: {
              globals: {
                react: "React",
                "react-dom": "ReactDOM",
                antd: "antd",
                "@ant-design/icons": "AntDesignIcons",
                "@blocknote/core": "BlockNoteCore",
                "@blocknote/react": "BlockNoteReact",
                "@blocknote/mantine": "BlockNoteMantine",
              },
            },
          },
        },
}));
