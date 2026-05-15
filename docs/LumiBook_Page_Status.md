# LumiBook Page Status

更新时间：2026-05-10

| 页面 | 完成状态 | 对应源码文件 | Stitch 参考文件夹 | 仍存在的差异 | 下一步建议 |
| --- | --- | --- | --- | --- | --- |
| 首页 | 已完成第一轮 Stitch 复刻 | `app/page.tsx` 的 `HomeScreen`；`app/globals.css` | `design-reference/stitch/01-home/` | 品牌保留 LumiBook；头像和素材不是像素级同图；缺少 Stitch 导出代码 | 后续只做小幅校准，不作为优先开发页 |
| 用途选择 | 参考已归档，当前流程未接入 | 暂无独立源码；当前流程从上传直接到背景信息 | `design-reference/stitch/02-purpose/` | Stitch 有该页，但当前产品流程没有使用；是否接入会影响步骤顺序 | 暂不插入主流程，除非先确认流程改为完整用途选择 |
| 上传照片 | 已完成第一轮 Stitch 复刻 | `app/page.tsx` 的 `UploadScreen`；`app/globals.css` | `design-reference/stitch/03-upload/` | 示例图和裁切不是严格同图；上传后用户图片按当前卡片比例裁切 | 后续只做移动端和细节校准 |
| 背景信息 | 已完成第一轮 Stitch 复刻 | `app/page.tsx` 的 `BriefScreen`；`app/globals.css` | `design-reference/stitch/04-background/` | 额外保留温柔引导文案；字体 fallback 与 Stitch 不完全一致 | 保持现状，必要时按截图微调表单留白 |
| 风格选择 | 已完成第一轮 Stitch 复刻 | `app/page.tsx` 的 `StyleScreen`；`app/globals.css` | `design-reference/stitch/05-style-select/` | 预览图不是像素级裁切；移动端为当前实现补齐 | 保持现状，后续可补 preview style 的 mock 行为 |
| 生成中 | 已完成第一轮 Stitch 复刻 | `app/page.tsx` 的 `OrganizingScreen`；`app/globals.css` | `design-reference/stitch/06-generating/` | 圆环和图标是 CSS/SVG 近似；字体与位置有细微差异 | 保持 2 秒 mock 跳转，后续只做视觉校准 |
| 画册编辑器 | 部分完成，不视为最终完成 | `app/page.tsx` 的 `GeneratedAlbumScreen`；`components/album-editor.tsx` 的 `AlbumPageView`；`app/globals.css` | `design-reference/stitch/07-editor/` | 当前已有编辑器承接与部分交互，但仍需按 Stitch 完整核对左侧缩略图、中间画册、右侧编辑面板；缺少 Stitch 导出代码 | 下一步优先做该页的单页验收和细节复刻 |
| 导出页 | 已完成第一轮 Stitch 复刻 | `app/page.tsx` 的 `ExportScreen`；`app/globals.css`；旧 `components/export-panel.tsx` 未作为当前主流程页面 | `design-reference/stitch/08-export/` | 已按截图重建左右布局、完成确认文案、导出操作、返回编辑和页脚；左侧使用当前画册预览模拟成品画册，仍不是 Stitch 截图中的同一张实拍闭合画册图；缺少 Stitch 导出代码 | 后续只做视觉细节校准和真实图片导出能力，不接真实支付、登录或云端保存 |

## 推荐推进顺序

1. 画册编辑器页面：先完成核心编辑体验和视觉验收。
2. 导出页面：在编辑器稳定后重建。
3. 用途选择页面：只有当产品流程确认需要新增该步骤时再接入。

## 单页任务原则

- 每次只开发一个页面。
- 新会话优先读取该页面文件夹，不读取完整历史。
- 如果页面 folder 中缺少 `stitch-code.html`，只按 `screenshot.png` 和 `page-brief.md` 开发。
- 修改全局 UI 规则时，先更新 `docs/LumiBook_UI_Rules.md`，再改页面。
