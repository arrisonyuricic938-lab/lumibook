# 05 Style Select Page Brief

## 页面目标

让用户选择画册的视觉叙事风格，决定后续 mock 画册的 typography、layout 和图片气质。

## 当前参考文件

- `screenshot.png`：已补充。
- `stitch-code.html`：已补充。

## 当前源码位置

- `app/page.tsx`：`StyleScreen`、`StyleCard`、`styleOptions`、`selectedStyle`
- `app/globals.css`：风格选择页相关样式

## 当前状态

已完成第一轮 Stitch 方向复刻，并接入风格选择状态。默认选中 `minimalist-magazine`。

## 验收标准

- 三张风格卡可点击切换选中态。
- 选中态必须明确但克制，不能使用科技感高亮。
- 点击 continue to drafting 会生成 mock album 并进入生成中页面。
- 页面整体保留杂志留白和礼物感，不做成普通模板选择后台。

## 仍存在的差异

- 风格预览图不是像素级同图裁切。
- 移动端响应式由当前实现补齐，不一定来自 Stitch 原图。
- `preview style` 目前仍是视觉按钮，未接入真实预览流程。

## 下一步建议

后续可补 `preview style` 的 mock 预览行为，但不是当前优先事项。
