import type { AlbumPage } from "@/types/album";
import { AlbumPageView } from "@/components/album-editor";

type ExportPanelProps = {
  pages: AlbumPage[];
  exportUnlocked: boolean;
  onUnlock: () => void;
  onExport: () => void;
};

export function ExportPanel({ pages, exportUnlocked, onUnlock, onExport }: ExportPanelProps) {
  return (
    <section className="work-section" id="export" aria-labelledby="export-title">
      <div className="section-title">
        <span>04 / export pdf</span>
        <h2 id="export-title">导出PDF</h2>
      </div>

      <div className="panel export-panel p-5">
        <div>
          <h3>{exportUnlocked ? "PDF 导出已解锁" : "预览版已生成"}</h3>
          <p>这里先保留 mock 解锁逻辑，不接真实支付。PDF 使用浏览器打印导出。</p>
        </div>
        <div className="export-actions">
          <button className="secondary-btn" disabled={!pages.length || exportUnlocked} onClick={onUnlock} type="button">
            {exportUnlocked ? "已解锁" : "模拟解锁导出"}
          </button>
          <button className="primary-btn" disabled={!pages.length || !exportUnlocked} onClick={onExport} type="button">
            浏览器打印导出 PDF
          </button>
        </div>
      </div>

      <div className="print-document" aria-hidden="true">
        {pages.map((page) => (
          <section className="print-page" key={`print-${page.id}`}>
            <AlbumPageView page={page} />
          </section>
        ))}
      </div>
    </section>
  );
}
