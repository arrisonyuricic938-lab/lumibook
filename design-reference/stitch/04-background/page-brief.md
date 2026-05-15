# 04 Background Page Brief

## 页面目标

收集这组照片的时间、赠送对象和想写进画册的一句话，让后续 mock 文案更像为某个人准备的礼物。

## 当前参考文件

- `screenshot.png`：已补充。
- `stitch-code.html`：已补充。

## 当前源码位置

- `app/page.tsx`：`BriefScreen`、`briefInfo`
- `app/globals.css`：背景信息页相关样式

## 当前状态

已完成第一轮 Stitch 方向复刻，并接入 `memoryDate`、`recipient`、`dedication` 三个字段状态。

## 验收标准

- 三个输入字段能正常输入并保留状态。
- 从风格页返回后，已填写内容不丢失。
- 点击 next step 能进入风格选择页。
- 页面表单应有纸面填写感，不像后台表单。
- 输入框 focus 状态要克制，不能使用蓝紫发光。

## 仍存在的差异

- 当前额外保留了一句温柔引导文案，Stitch 原图没有这一行。
- 字体 fallback 和截图存在轻微差异。

## 下一步建议

保持现状。若后续要严格贴图，再微调表单卡片留白和引导文案。
