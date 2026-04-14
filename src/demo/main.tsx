import React from "react";
import ReactDOM from "react-dom/client";
import { DemoApp } from "./App";

/**
 * 启动 Demo 应用并挂载到根节点。
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DemoApp />
  </React.StrictMode>,
);
