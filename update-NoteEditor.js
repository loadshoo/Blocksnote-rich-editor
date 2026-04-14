const fs = require('fs');
let code = fs.readFileSync('src/note-editor/NoteEditor.tsx', 'utf8');
code = code.replace(/<Card className=\{\["note-editor-shell", className\].filter\(Boolean\).join\(" "\)\}>/g, '<div className={["note-editor-shell", className].filter(Boolean).join(" ")}>');
code = code.replace(/<\/Card>/g, '</div>');
code = code.replace(/import { Card, Divider, Flex, Space, Tag, Typography } from "antd";/, 'import { Divider, Flex, Space, Tag, Typography } from "antd";');
fs.writeFileSync('src/note-editor/NoteEditor.tsx', code);
