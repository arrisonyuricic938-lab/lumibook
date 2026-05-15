# LumiBook Next.js 迁移设计

## 目标

把当前静态画册原型迁移为 `LumiBook` Next.js App Router 项目，使用 React、TypeScript 和 Tailwind CSS 重构前端。`LumiBook` 是一个用 AI 帮情侣整理照片、生成文案、排版成册，并导出为可打印 PDF 的浪漫礼物工具。第一版不真实接入 OpenAI API，只用 mock 数据跑通完整产品流程。

核心流程固定为：

1. 上传图片。
2. 选择风格。
3. AI 生成画册。
4. 编辑画册。
5. 导出 PDF。

## 技术边界

- 使用 Next.js App Router。
- 使用 React client component 管理首页交互状态。
- 使用 TypeScript 定义画册、照片、风格和生成状态。
- 使用 Tailwind CSS 做页面布局、控件和视觉风格。
- 保留少量全局 CSS，用于纸纹、画册版式、打印样式和复杂伪元素。
- 暂不接 OpenAI，不写 `.env`，不写真实 API key。
- 暂不做登录、云端保存、真实支付、生产部署和服务端 PDF。

## 文件结构

- `app/layout.tsx`：全局 HTML 结构和 metadata。
- `app/page.tsx`：首页流程状态管理，串联四个主组件。
- `app/globals.css`：Tailwind 入口、全局变量、画册纸纹、打印样式。
- `components/upload-step.tsx`：图片上传、缩略图、选中图片和排序入口。
- `components/style-step.tsx`：画册风格选择。
- `components/album-editor.tsx`：页面列表、画册预览、文字编辑、撤销。
- `components/export-panel.tsx`：导出状态、mock 解锁和浏览器打印导出。
- `lib/mock-album.ts`：mock 风格数据、12 页模板、文案生成和画册生成函数。
- `types/album.ts`：共享类型定义。

旧的 `index.html` 和 `src/` 不删除，只作为迁移参考和历史资料保留。

## 组件设计

### UploadStep

负责读取用户选择的本地图片，生成 `object URL` 作为浏览器内预览。组件不上传图片，不访问服务器。

输入：

- `photos`
- `selectedPhotoId`
- `onUpload`
- `onSelectPhoto`
- `onMovePhoto`

输出：

- 用户上传的图片数组。
- 当前选中的图片。

### StyleStep

负责选择画册风格。第一版提供 mock 风格：

- `paper-gallery`：纸感留白，继承当前视觉主方向。
- `exhibition-catalog`：展览图录，更冷静、更克制。
- `travel-notes`：旅行手记，更轻松但不做贴纸风。

默认选择 `paper-gallery`，以保留现有视觉风格。

### AlbumEditor

负责展示生成后的画册、页面列表和文字编辑面板。编辑能力保持轻量：

- 切换页面。
- 修改页面标题。
- 修改正文。
- 修改旁白。
- 撤销最近操作。

图片排序仍放在上传区，排序后重新生成 mock 画册。

### ExportPanel

负责导出入口。当前阶段仍用 `window.print()` 触发浏览器打印保存 PDF。导出不是服务端 PDF，也不接真实支付。

## 数据流

`app/page.tsx` 持有主要状态：

- `photos`
- `selectedPhotoId`
- `selectedStyleId`
- `albumPages`
- `selectedPageId`
- `isGenerating`
- `isExportUnlocked`
- `history`
- `toast`

点击“AI生成画册”时调用 `generateMockAlbum({ photos, style, project })`。函数返回 12 页画册模型。未来接 OpenAI 时，只替换生成函数或新增 API route，组件接口不变。

## 视觉设计

保留现有风格的核心特征：

- 米白纸面。
- 深色展示背景。
- 大量留白。
- 小字号页眉页脚。
- 克制的摄影书排版。
- 不使用粉色、爱心、贴纸、手账、影楼相册语言。

界面层比旧版更明确分成五步，但不做营销落地页。首页第一屏直接出现可操作的上传和流程状态。

## 验证标准

- `npm run dev` 能启动。
- 首页可打开。
- 中文不乱码。
- 上传图片后出现缩略图。
- 可选择三种风格之一。
- 点击“AI生成画册”后生成 12 页 mock 画册。
- 可编辑当前页标题、正文和旁白。
- 可撤销最近编辑。
- 导出按钮能触发浏览器打印。
- 移动端宽度无明显横向溢出。
