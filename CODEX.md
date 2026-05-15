# LumiBook 工作区规则

## 项目定位

这个目录用于 `LumiBook` 产品原型，以及相关画册资料归档。

`LumiBook` 是一个用 AI 帮情侣整理照片、生成文案、排版成册，并导出为可打印 PDF 的浪漫礼物工具。

当前阶段目标：先用 mock 数据跑通“上传图片 → 选择风格 → AI生成画册 → 编辑 → 导出PDF”的完整前端流程，暂不真实接入 OpenAI API。

## 目录结构

- `app/`：Next.js App Router 页面、布局和全局样式。
- `components/`：前端组件，按功能拆分，例如 `upload-step.tsx`、`style-step.tsx`、`album-editor.tsx`、`export-panel.tsx`。
- `lib/`：mock 数据、画册生成逻辑和纯函数。
- `types/`：TypeScript 类型定义。
- `docs/`：产品说明、设计记录、后续计划。
- `design-reference/stitch/`：按页面拆分的 Stitch 视觉参考目录；每个页面文件夹只放该页截图、导出代码、`page-brief.md` 和验收标准。
- `design-referencestitch/`：旧 Stitch 原始压缩包归档，只读保留；新会话优先读取 `design-reference/stitch/`。
- `outputs/`：导出的 PDF、预览图或其他成品。
- `work/`：临时处理脚本、中间文件、验证脚本和可重建产物。
- `index.html`、`src/`：旧静态原型资料，迁移完成后不作为 Next.js 运行入口；需要清理前必须单独确认。
- `rollout-*.jsonl`：历史对话归档，只读保留，不作为网页依赖。

## 命名约定

- React 组件文件使用英文小写和连字符，例如 `album-editor.tsx`。
- 工具函数文件使用英文小写和连字符，例如 `mock-album.ts`。
- TypeScript 类型文件使用英文小写和连字符，例如 `album.ts`。
- 输出文件名称应包含用途和日期，例如 `ai-album-preview-2026-05-08.pdf`。
- 不覆盖用户原始文件；需要更新时生成新文件名。

## 开发约定

- 使用 React + TypeScript + Tailwind CSS + Next.js App Router。
- 首页流程必须保持为：上传图片 → 选择风格 → AI生成画册 → 编辑 → 导出PDF。
- 当前阶段不真实接入 OpenAI，不写 API key，不创建或修改 `.env`。
- OpenAI 接入只保留代码边界：先用 mock 生成函数，未来再替换为 API route。
- 不安装全局依赖，不修改系统配置。
- 不把密钥、token、支付配置写入代码。
- 真实支付、部署、发布前必须单独确认。
- 删除旧文件、目录或 git 历史前必须单独确认。

## 验证约定

- 改完后至少运行 `npm run dev`，确认 Next.js 本地服务能启动。
- 检查首页能打开，且中文不乱码。
- 检查上传、风格选择、mock AI 生成、编辑、撤销、打印导出入口。
- 检查移动端宽度下没有明显横向溢出。
