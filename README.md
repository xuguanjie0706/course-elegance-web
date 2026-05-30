# course-elegance-web

君智战略咨询三角锥课程系统前端，由 Figma 设计稿还原。

| 页面 | 路由 | Figma 画板 |
|------|------|------------|
| 解构·三角锥 | `/deconstruct-pyramid` | [menu1](https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=1-522) 1440×2778 |
| 智能问答 | `/chat` | [menu2-智能问答](https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=1-1392) 1440×1024 |
| 智能问答·对话 UI | 合并于 `/chat`（同页切换，无跳转） | [menu2-对话](https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=1-1429) |
| 精彩掠影·荣誉勋章（首页） | `/` | [menu3-精彩掠影](https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=102-9008) |
| 课程·风范（完整版） | `/course-elegance` | [menu3](https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=1-1473) 1440×3998 |
| `/highlights` | 重定向至 `/` | — |
| 合作·联系 | `/cooperation` | [menu4](https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=1-2322) 1440×2086 |

## 开发

```bash
npm install
npm run dev
```

- 解构·三角锥：[http://localhost:3000/deconstruct-pyramid](http://localhost:3000/deconstruct-pyramid)
- 智能问答：[http://localhost:3000/chat](http://localhost:3000/chat)
- 首页（精彩掠影·荣誉勋章）：[http://localhost:3000](http://localhost:3000)
- 课程·风范（完整版）：[http://localhost:3000/course-elegance](http://localhost:3000/course-elegance)
- 合作·联系：[http://localhost:3000/cooperation](http://localhost:3000/cooperation)

## 说明

- 组件目录：`src/components/figma/`
- 图片资源使用 Figma MCP 临时 URL（约 7 天有效），长期使用请下载至 `public/`
