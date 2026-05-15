# design-reference 目录规则

本目录只存放设计参考资料，不存放业务代码、临时脚本或生成产物。

## 目录结构

- `stitch/`：按页面拆分的 Stitch 视觉参考。
- `stitch/<page-id>/screenshot.png`：该页面的 Stitch 截图；没有真实截图时不创建假文件。
- `stitch/<page-id>/stitch-code.html`：该页面的 Stitch 导出代码；没有真实导出代码时不创建假文件。
- `stitch/<page-id>/page-brief.md`：该页面的说明、验收标准、源码位置和未完成差异。

## 命名约定

- 页面文件夹使用两位序号加英文短名，例如 `01-home`、`07-editor`。
- 截图统一命名为 `screenshot.png`。
- Stitch 导出代码统一命名为 `stitch-code.html`。
- 页面说明统一命名为 `page-brief.md`。

## 使用规则

- 新 Codex 会话做单页开发时，优先读取对应页面文件夹和 `docs/LumiBook_UI_Rules.md`。
- 页面文件夹内只保留该页面必要参考，不放完整历史、不放无关截图、不放验证日志。
- 缺失资料只在 `page-brief.md` 标记“待补充”，不要编造截图或代码。
- 旧目录 `design-referencestitch/` 作为原始 zip 归档保留，不主动删除或迁移。
