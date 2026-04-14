const fs = require('fs');

const css = `
:root {
  --ne-bg: #fafafa;
  --ne-panel: #ffffff;
  --ne-border: #e2e8f0;
  --ne-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 24px 48px -12px rgba(0, 0, 0, 0.06);
  --ne-text: #0f172a;
  --ne-muted: #64748b;
  --ne-accent: #0f172a;
  --ne-toolbar: rgba(255, 255, 255, 0.95);
  --ne-font-serif: "Iowan Old Style", "Apple Garamond", "Baskerville", "Times New Roman", "Songti SC", serif;
  --ne-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --ne-radius-sm: 6px;
  --ne-radius-md: 10px;
  --ne-radius-lg: 16px;
}

body {
  margin: 0;
  font-family: var(--ne-font-sans);
  background: var(--ne-bg);
  color: var(--ne-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.note-editor-shell {
  max-width: 1080px;
  margin: 48px auto;
  border: 1px solid var(--ne-border);
  border-radius: var(--ne-radius-lg);
  background: var(--ne-panel);
  box-shadow: var(--ne-shadow);
  overf  overf  overf  overf  overf;
  flex-direction: column;
}}}}}}}}}}}}}or}}}}}}.a}}}}}}}}}}}}}or}}}margin: 0;
  font-family:  font-family:  font-f
                                                                                         ;
                 oolba                 ox;
  flex-wrap: wrap;
  gap: 32px;
  margin-bottom: 0px;
  padding: 32px 40px 24px;
  border-bottom: 1px solid var(--ne-border);
  background: var(--ne-panel);
}

.toolbar-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 32px;
  border-right: 1px solid var(--ne-border);
}

.toolbar-group:la.toolbar-g
  border-right:   bor
            ght: 0;
}

.toolbar-group-label.ant-typography {
  color: var(--ne-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.toolbar-palette-ro.toolbar-palettelex;
.toolbar-palette-ro.toolba  gap: 12px;
}

.toolbar-inline-label.ant-typography {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--ne-text);
  font-size: 13px;
  font-weight: 500;
}

.toolbar-color-chip {
  width: 22px;
  height: 22px;
  border: 1px solid rgba(0, 0,  border: 1px solid rgba(0, 0,  border: 1px solid rgba(0, 0,  border: 1px solid rgba(0, 0zi  border: 1px solid rgba(0, 0,  bordeease;
  border: 1px s box  border: 1set 0 2px 4px rgba(0,0,0  border: 1px slbar-color-chip:hover {
  transform: scale(1.15);
  box-s  box-s  box-s  box-s  box-s 0, 0.  box-s  box--color: rgba(0, 0, 0,  box-s  box-s  box-s  br-chip.floating  box-s  box-s  box-sei  box-s  box-s  box-s  box-s  box-s 0, 0.ine {
  box-s  box-s  box-s  boxen  box-s  box-s  boxnt   box-s  box-s  0, 0.2)  box-s  box-s  box-s  boxen  box-s ar  box-s  box-s  box-s  bde  box-s  box-s  b--ne-border);
}

.note.note.note.note.note.n: 1;
  min-height: 500px;
  position: relative;
  background: var(--ne-panel);
}

.note-editor-stage-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  background: rgba(255, 255, 255, 0.85);
  border-bottom: 1px solid var(--ne-  border-bottckdrop-filter: blu  border-bottom: 1px solid var(--ne-  border-bottckdrop-filter: blu  border-bottom: 1px solid var(--ne-  border-bottckdrop-filter: blu  border-bottom: 1px soli;
  font-size: 18px;
  line-height: 1.6;
  color: var(--ne-text);
}

.note-editor-stage .bn-editor {
  padding: 60px 20px 120px;
}

.floating-toolbar-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 20px;
  border: 1px solid var(--ne-border);
  border-radius: var(--ne-radius-md);
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0,0,0,0.04);
  backdrop-filter: blur(8px);
}

.floating-toolbar-section {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 16px;
  border-right: 1px solid var(--ne-border);
}

.floating-toolbar-section:last-child {
  padding-right: 0;
  border-right: none;
}

.floating-toolbar-la.fl.ant-typography {
  color: var(--ne-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.floating-toolbar-palette {
  display: flex;
  align-items: center;
  gap: 8px;
}

.note-editor-stage .bn-block-outer {
  border-radius: var(--ne-radius-sm);
  transition: background 0.15s ease;
}

.note-editor-stage .bn-block-outer:hover {
  background: #f8fafc;
}

.note-editor-side-menu {
  gap: 4px;
}

.note-editor-side-.note-editor-sier-radius: var(--ne-radius-sm);
  background: transparent;
  border: 1px solid transparent;
  box-shadow: none;
  transition: all 0.15s ease;
  color: var(--ne-muted);
}

.note-editor-side-button:hover {
  background: #f1f5f9;
  color: var(--ne-text);
}

.ant-btn {
  border-radius: var(--ne-radius-sm) !important;
  font-weight: 500;
}
.ant-btn-primary {
  background-color: var(--ne-accent) !important;
  border-color: var(--ne-accent) !important;
  box-shadow: 0 2px 4px rgba(15, 23, 42, 0.1) !important;
}
.ant-btn-p.ant-btn-p.ant-btn-p.ant-btn-p.ant-btn-155 !important;
  border-color: #334155 !important;
}
.ant-segmented {
  border-radius: var(--ne-radius-sm) !important;
  padding: 4px !important;
  background-color: #f1f5f9 !important;
}
.ant-segmented-item {
  border-radius: calc(var(--ne-rad  border-radius: calc(var(--n`;

fs.wrfs.wrfs.wrfs.wrfs.wre-editor/note-editor.css', css);
