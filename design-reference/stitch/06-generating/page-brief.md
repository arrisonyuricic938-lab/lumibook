# 06 Generating Page Brief

## 页面目标

模拟 AI 正在整理照片、分析风格、生成画册文案和版式，让用户感知 LumiBook 正在把照片变成画册。

## 当前参考文件

- `screenshot.png`：已补充。
- `stitch-code.html`：已补充。

## 当前源码位置

- `app/page.tsx`：`OrganizingScreen`、`startOrganizing`
- `lib/mock-album.ts`：`generateMockAlbum`
- `app/globals.css`：生成中页相关样式

## 当前状态

已完成第一轮 Stitch 方向复刻。进入该页前会生成 mock album，页面停留约 2 秒后自动进入编辑器。

## 验收标准

- 页面中心 loading 视觉应温柔、克制，不使用科技感进度条。
- 四条步骤文案要表达“阅读照片、提取色彩、整理顺序、写文案”的过程。
- 生成中页面结束后能进入编辑器页面。
- 不接真实 AI，不发起网络生成请求。

## 仍存在的差异

- 圆环和图标是本地 CSS/SVG 近似，不是 Stitch 原图标。
- 字体位置和截图仍有细微差异。

## 下一步建议

保持 2 秒 mock 跳转。后续只做视觉校准，不优先重构。
