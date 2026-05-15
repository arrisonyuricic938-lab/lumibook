# LumiBook Next.js 实施计划

## 目标

把当前静态原型原地迁移为 `LumiBook` Next.js App Router 项目，使用 React、TypeScript 和 Tailwind CSS，保留现有纸感留白视觉和主要页面结构，并用 mock 数据跑通完整流程。

## 文件职责

- `package.json`：声明 Next.js 开发脚本和本地依赖。
- `next.config.ts`：Next.js 基础配置。
- `tsconfig.json`：TypeScript 配置。
- `postcss.config.mjs`：Tailwind PostCSS 配置。
- `tailwind.config.ts`：Tailwind 内容扫描和主题扩展。
- `app/layout.tsx`：根布局和页面 metadata。
- `app/page.tsx`：首页流程状态、生成、编辑、撤销、导出串联。
- `app/globals.css`：Tailwind 入口、全局主题变量、画册版式和打印样式。
- `components/upload-step.tsx`：上传、缩略图、图片排序。
- `components/style-step.tsx`：mock 风格选择。
- `components/album-editor.tsx`：画册预览、页面选择、文字编辑、撤销。
- `components/export-panel.tsx`：生成状态、mock 解锁、打印导出。
- `lib/mock-album.ts`：mock 风格、页面模板、12 页画册生成。
- `types/album.ts`：共享类型。

## 执行步骤

1. 创建 Next.js 配置和依赖文件。
2. 创建共享类型和 mock 生成逻辑。
3. 创建四个拆分组件。
4. 创建 App Router 页面和全局样式。
5. 安装本地依赖。
6. 运行 `npm run lint` 或 `npm run build` 做静态验证。
7. 运行 `npm run dev`，确认服务能启动。

## 验收

- `npm run dev` 能启动。
- 首页显示五步流程：上传图片、选择风格、AI生成画册、编辑、导出PDF。
- 上传图片出现缩略图，图片不上传服务器。
- 选择风格会影响 mock 文案和展示标签。
- 点击“AI生成画册”生成 12 页画册。
- `UploadStep`、`StyleStep`、`AlbumEditor`、`ExportPanel` 四个组件存在且被首页使用。
- 可编辑页面标题、正文和旁白。
- 可撤销最近编辑。
- 导出入口调用浏览器打印。
- 移动端布局不出现明显横向溢出。
