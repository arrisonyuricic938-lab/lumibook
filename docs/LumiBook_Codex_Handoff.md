# LumiBook Codex Handoff

更新时间：2026-05-10

## 1. 当前项目是什么

项目名：`LumiBook`

产品定位：用 AI 把情侣照片整理成一本可以打印的纪念画册。当前阶段只做前端原型和 mock 流程，不接真实 AI。

目标用户：年轻情侣，喜欢文艺、浪漫、胶片感、杂志感，愿意为纪念日礼物付费。

当前技术栈：Next.js App Router + React + TypeScript + Tailwind CSS。主要页面和状态集中在 `app/page.tsx`，主要视觉样式集中在 `app/globals.css`。

## 2. 当前视觉基准

主视觉基准是 `design-referencestitch/` 里的 Stitch 页面截图和导出文件。

当前任务不是给旧 demo 换皮，而是逐屏复刻 Stitch UI。旧 demo 只保留必要业务逻辑，例如上传、本地状态、mock 画册生成、页面切换、编辑器承接。

视觉优先级：

1. Stitch 截图
2. Stitch 导出代码
3. 当前 demo 逻辑
4. 当前 demo 视觉

实现时要优先复刻 Stitch 的页面布局、卡片比例、留白、按钮位置、字体层级、视觉节奏和页面气质，而不是只套用颜色、圆角、阴影。

## 3. 已完成内容

当前已经完成第一轮 Stitch 复刻或接入的页面：

1. 首页：已完成 Stitch 方向复刻。
2. 上传照片页：已完成 Stitch 方向复刻。
3. 背景信息填写页：已完成 Stitch 方向复刻，并接入表单状态。
4. 风格选择页：已完成 Stitch 方向复刻，并接入风格选择状态。
5. AI 整理中页面：已完成 Stitch 方向复刻，并接入 2 秒后自动进入编辑器承接页。

当前尚未完成 Stitch 复刻的核心页面：

- 画册编辑器页面：目前只是最小 mock album 承接页，不是 Stitch 画册编辑器复刻。
- 导出页面：未重建。

对应文件：

- `app/page.tsx`
  - 当前包含 `HomePage`、`HomeScreen`、`UploadScreen`、`BriefScreen`、`StyleScreen`、`OrganizingScreen`、`GeneratedAlbumScreen`、`AppFooter`、`Icon` 等页面级组件。
  - 当前流程状态为 `home -> upload -> brief -> style -> organizing -> editor`。
  - 当前包含本地图片上传、背景信息表单、风格选择、mock album 生成、整理中自动跳转、编辑器承接状态。
- `app/globals.css`
  - 当前包含首页、上传页、背景信息页、风格选择页、AI 整理中页、最小编辑器承接页的样式。
  - 已包含纸张背景、噪点、Bodoni/Libre Caslon 系标题、温柔棕色主色、相纸/画册/礼物卡片气质和移动端响应式。
- `work/*-smoke.cjs`
  - 当前有针对背景信息、风格选择、AI 整理中流程的 Playwright 冒烟脚本。

首页接近 Stitch 的地方：

- 顶部导航结构接近 Stitch：首页品牌、居中导航、右侧 `create new` 和头像。
- 主标题、英文说明、主按钮位置和视觉节奏接近 Stitch 首页。
- 画册预览、叠放照片卡、胶片条和页脚结构已按 Stitch 首页重建。
- 背景色、纸张噪点、棕色主色、柔和留白已贴近 Stitch。

首页仍有差异：

- 品牌按产品需求保留 `LumiBook`，不是 Stitch 图里的中文品牌名。
- 头像是 CSS 近似人像，不是 Stitch 的真实头像图片。
- 画册和照片素材使用 Stitch 导出代码中的远程图片或近似素材，不是截图像素级同图。
- 字体渲染不能完全等同 Stitch 截图。

上传照片页接近 Stitch 的地方：

- 页面使用独立上传页结构，不再沿用旧 demo 的上传区样式。
- 顶部 `step 02 of 04`、标题、英文说明、大面积虚线上传框都按 Stitch 上传页重建。
- `Current Selection` 区域使用 4 列相纸式照片卡片，包含示例图和 uploading 占位。
- 底部 `previous step` / `continue to layout` 和页脚已接近 Stitch 上传页。
- 保留本地图片上传：点击上传框选择图片后，照片卡片会替换为用户本地图片预览。

上传照片页仍有差异：

- 示例图来自 Stitch 导出代码中的远程素材，和截图视觉接近但不是严格同一裁切。
- 上传后的真实用户图片会按当前卡片比例裁切，不能和 Stitch mock 图完全一致。
- 页脚品牌保留 `LumiBook`。

背景信息填写页接近 Stitch 的地方：

- 顶部左侧品牌、右侧 Close、居中步骤点、白色表单卡片、下划线输入框、textarea、底部 back / next step 已按 Stitch 背景信息页复刻。
- 三个输入都接入 `briefInfo` 状态：`memoryDate`、`recipient`、`dedication`。
- 从风格页返回背景信息页后，已输入内容会保留。

背景信息填写页仍有差异：

- 按用户要求额外保留了一句温柔引导文案，Stitch 原图没有这一行。
- 字体渲染和中文 fallback 与 Stitch 截图不完全一致。

风格选择页接近 Stitch 的地方：

- 顶部 Back / LumiBook、`Step 04 / 05` 进度条、英文标题、三张风格卡、底部 preview / continue 按钮已按 Stitch 风格选择页复刻。
- 默认选中 `极简杂志`，点击卡片会切换选中态，`aria-pressed` 同步更新。
- 三张风格卡使用 Stitch 导出代码中的远程素材，并补了胶片孔、杂志文字线、情书虚线框等视觉结构。

风格选择页仍有差异：

- 预览图不是像素级同图裁切。
- 字体渲染和卡片高度存在浏览器差异。
- 移动端是按当前实现补齐的响应式，Stitch 主要参考是桌面截图。

AI 整理中页面接近 Stitch 的地方：

- 中心圆环、星光图标、`Curating Your Memories`、四条中文步骤、底部 `Step 4 of 5` 进度条和版权已按 Stitch 整理中页复刻。
- 没有使用科技感 loading、蓝紫渐变或机器人风。
- 使用轻微 CSS 动画：圆环旋转、笔图标轻微动效。
- 进入整理中页时会先用 `generateMockAlbum` 生成 12 页 mock album，2 秒后自动进入编辑器承接页。

AI 整理中页面仍有差异：

- 圆环和图标是本地 SVG/CSS 近似，不是 Material Symbols 原图标。
- 截图级位置和字体渲染仍有细微差异。

画册编辑器当前状态：

- `GeneratedAlbumScreen` 只是临时承接页，用于显示 mock album 已生成、左侧页列表可切换、中间可看当前页面。
- 它不是 Stitch 画册编辑器页面，不应视为完成。
- 下一步应从这个页面开始完整重建，而不是继续沿用当前临时承接页骨架。

## 4. 当前代码结构

页面入口：

- `app/page.tsx`

全局布局：

- `app/layout.tsx`

样式文件：

- `app/globals.css`

组件目录：

- `components/upload-step.tsx`
- `components/style-step.tsx`
- `components/album-editor.tsx`
- `components/export-panel.tsx`

注意：`components/` 里的旧组件仍保留。当前新流程主要在 `app/page.tsx` 内部用页面级组件实现；只有 `GeneratedAlbumScreen` 临时复用了 `components/album-editor.tsx` 里的 `AlbumPageView`。

状态管理位置：

- `app/page.tsx` 的 `HomePage`
  - `screen`
  - `uploadedPhotos`
  - `briefInfo`
  - `selectedStyle`
  - `albumPages`
  - `selectedPageId`
  - `fileInputRef`

图片上传逻辑位置：

- `app/page.tsx`
  - `handleFileChange`
  - `handleDrop`
  - `addFiles`
  - 页面底部 `createPhotoId`

mock 数据位置：

- `app/page.tsx`
  - `demoPhotos`：首页、上传页和无用户上传时的示例照片。
  - `styleOptions`：风格选择页三张卡片的数据。
  - `createAlbumPhotos`：把当前 `PreviewPhoto` 转成 mock album 所需 `PhotoAsset`。
  - `mapStyleId`：把当前 Stitch 风格选择页的 `StyleId` 映射到旧 mock album 的 `AlbumStyleId`。
  - `createProjectBrief`：把背景信息表单转成 mock album 的 `ProjectBrief`。
- `lib/mock-album.ts`
  - `generateMockAlbum`
  - `albumStyles`
  - `defaultProject`
  - 旧 mock 画册生成逻辑。
- `types/album.ts`
  - `AlbumPage`
  - `AlbumStyle`
  - `PhotoAsset`
  - `ProjectBrief`
  - `AlbumSnapshot`

验证脚本：

- `work/brief-page-smoke.cjs`
- `work/style-page-smoke.cjs`
- `work/organizing-page-smoke.cjs`

参考素材和设计基准：

- `design-referencestitch/`
  - `stitch_slowly_made_albums首页.zip`
  - `stitch_slowly_made_albums 上传照片页面.zip`
  - `stitch_slowly_made_albums 背景信息页面.zip`
  - `stitch_slowly_made_albums 风格选择页面.zip`
  - `stitch_slowly_made_albums 整理中页面.zip`
  - `stitch_slowly_made_albums 画册编辑器.zip`
  - `stitch_slowly_made_albums 导出页面.zip`
  - `stitch_slowly_made_albums 用途选择.zip`

## 5. 仍需完成的页面

- 首页：已完成第一轮 Stitch 复刻。
- 上传照片页：已完成第一轮 Stitch 复刻。
- 背景信息填写页：已完成第一轮 Stitch 复刻。
- 风格选择页：已完成第一轮 Stitch 复刻。
- AI 整理中页面：已完成第一轮 Stitch 复刻。
- 画册编辑器页面：未完成 Stitch 复刻；当前只是临时承接页。
- 导出页面：未完成 Stitch 复刻。

补充：`用途选择页` 也在 Stitch 参考中存在，但当前主流程没有接入它。除非后续明确要改为完整 5 步用途流程，否则不要中途插入它打乱当前 `upload -> brief -> style -> organizing -> editor` 的路线。

## 6. 后续开发原则

- 每次只重建一个页面。
- 每个页面都以 Stitch 截图为唯一视觉目标。
- 不要继续沿用旧 demo 的页面骨架。
- 不要只改颜色、圆角、阴影。
- 页面布局、卡片比例、留白、按钮位置、字体层级、视觉节奏都要优先贴近 Stitch。
- 可以大幅重构组件结构。
- 保留必要流程逻辑。
- 先视觉复刻，再接 mock 交互。
- 暂时不接真实 AI。
- 暂时不做后端、数据库、登录、支付。
- 不创建或修改 `.env`。
- 不删除旧组件、旧文件、目录或 git 历史，除非用户单独确认。
- 改完必须运行验证：至少 `tsc --noEmit`、`next build --webpack`，并打开本地页面截图检查。
- 生产预览端口可能已有旧进程，重建后建议用新端口启动，例如当前最新一次使用过 `http://127.0.0.1:3006/`。

## 7. 下一步建议

下一步建议重建：画册编辑器页面。

原因：

- 这是 LumiBook 的核心页面。
- 当前 `GeneratedAlbumScreen` 只是 AI 整理后的临时承接页，不符合 Stitch 画册编辑器截图。
- 已有流程现在能生成 `albumPages`，也有 `selectedPageId`，下一步可以直接围绕这些状态重建真正的编辑体验。

下一步预计需要修改的文件：

- `app/page.tsx`
  - 重写或替换 `GeneratedAlbumScreen`。
  - 增加编辑当前页标题、文案的状态更新逻辑。
  - 增加替换版式按钮的 mock 行为。
  - 增加重新生成当前页文字按钮的 mock 行为。
  - 保留导出按钮，并先接到后续 `export` screen 或占位状态。
- `app/globals.css`
  - 新增或重写画册编辑器页样式。
  - 重点复刻 Stitch 的左侧缩略图列表、中间画册页面预览、右侧编辑面板。
  - 页面整体要像温柔的礼物编辑器，不要像专业设计软件。
- `components/album-editor.tsx`
  - 可选择拆分或复用 `AlbumPageView`。
  - 不建议直接沿用旧 `AlbumEditor` 外壳，因为它明显是旧 demo 骨架。
- `lib/mock-album.ts`
  - 如需“重新生成这一页文字”，可添加一个小的纯函数或在 `app/page.tsx` 内先做局部 mock。
- `types/album.ts`
  - 如需稳定记录版式替换或编辑历史，再扩展类型；不要提前扩展。

下一步不要先做导出页。先把画册编辑器按 Stitch 重建完成，再进入导出页。
