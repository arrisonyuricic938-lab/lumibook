# 08 Export Page Brief

## 页面目标

让用户在完成编辑后进入导出确认页，查看画册导出状态、打印/PDF 相关选项和最终操作入口。

## 当前参考文件

- `screenshot.png`：已补充。
- `stitch-code.html`：待补充；原始 Stitch zip 中未包含 `code.html`。

## 当前源码位置

- `app/page.tsx`：`ExportScreen`
- `components/export-panel.tsx`：旧 demo 组件，当前不是主流程导出页
- `app/globals.css`：导出页当前只有占位相关样式

## 当前状态

未完成。当前 `ExportScreen` 只是 mock 占位页，不是 Stitch 导出页复刻。

## 验收标准

- 页面需要按 Stitch 截图重建，而不是复用旧 demo 的导出面板。
- 必须保留“返回编辑器”的路径。
- 当前阶段只模拟导出，不接真实 PDF 高级服务、不接支付、不部署。
- 视觉仍保持纸感、礼物感和打印画册语境。

## 仍存在的差异

- 当前页面几乎没有复刻 Stitch。
- 缺少 Stitch 导出代码。
- 旧 `components/export-panel.tsx` 的视觉不应作为最终基准。

## 下一步建议

等画册编辑器页稳定后，再单独开任务重建导出页。
