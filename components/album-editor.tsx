import type { AlbumPage } from "@/types/album";

type AlbumEditorProps = {
  pages: AlbumPage[];
  selectedPageId: string | null;
  canUndo: boolean;
  isGenerating: boolean;
  onGenerate: () => void;
  onSelectPage: (pageId: string) => void;
  onUpdatePage: (field: "title" | "text" | "caption", value: string) => void;
  onUndo: () => void;
};

export function AlbumEditor(props: AlbumEditorProps) {
  const { pages, selectedPageId, canUndo, isGenerating, onGenerate, onSelectPage, onUpdatePage, onUndo } = props;
  const selectedPage = pages.find((page) => page.id === selectedPageId) ?? pages[0] ?? null;

  return (
    <section className="work-section" id="editor" aria-labelledby="editor-title">
      <div className="section-title">
        <span>03 / generate and edit</span>
        <h2 id="editor-title">AI生成画册与编辑</h2>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm leading-6 text-[#5f5b53]">
          当前是 mock AI：点击后按已上传图片和风格生成 12 页画册。未来接 OpenAI 时替换这里的生成函数。
        </p>
        <button className="primary-btn" disabled={isGenerating} onClick={onGenerate} type="button">
          {isGenerating ? "生成中..." : "AI生成画册"}
        </button>
      </div>

      {!selectedPage ? (
        <div className="empty-panel">
          <p>还没有生成画册。先上传图片、选择风格，然后点击“AI生成画册”。</p>
        </div>
      ) : (
        <div className="editor-grid">
          <aside className="panel page-list p-4" aria-label="画册页列表">
            {pages.map((page) => (
              <button
                className={`page-tab ${page.id === selectedPage.id ? "selected" : ""}`}
                key={page.id}
                onClick={() => onSelectPage(page.id)}
                type="button"
              >
                <span>{String(page.number).padStart(2, "0")}</span>
                <strong>{pageLabel(page)}</strong>
              </button>
            ))}
          </aside>

          <section className="showcase" aria-label="当前画册页面">
            <div className="editor-toolbar">
              <button className="secondary-btn" disabled={!canUndo} onClick={onUndo} type="button">
                撤销
              </button>
              <a className="primary-link" href="#export">
                去导出
              </a>
            </div>
            <AlbumPageView page={selectedPage} preview />
          </section>

          <aside className="panel inspector p-4">
            <h3>编辑当前页文字</h3>
            <label className="field">
              <span>页面标题</span>
              <input value={selectedPage.title} onChange={(event) => onUpdatePage("title", event.target.value)} />
            </label>
            <label className="field">
              <span>正文</span>
              <textarea value={selectedPage.text} onChange={(event) => onUpdatePage("text", event.target.value)} />
            </label>
            <label className="field">
              <span>旁白</span>
              <textarea value={selectedPage.caption} onChange={(event) => onUpdatePage("caption", event.target.value)} />
            </label>
          </aside>
        </div>
      )}
    </section>
  );
}

export function AlbumPageView({ page, preview = false }: { page: AlbumPage; preview?: boolean }) {
  return (
    <article className={`album-page layout-${page.layout}`}>
      <div className="paper-texture" />
      <header className="running running-top">{page.caption || "AI album mock"}</header>
      <PageBody page={page} />
      <footer className="folio">
        <span>{page.kind}</span>
        <span>{String(page.number).padStart(2, "0")}</span>
      </footer>
      {preview ? <div className="preview-mark">MOCK AI</div> : null}
    </article>
  );
}

function PageBody({ page }: { page: AlbumPage }) {
  if (["cover", "text", "section", "text-blank", "closing", "back"].includes(page.layout)) {
    return (
      <div className={`text-block ${page.layout === "section" ? "section-block" : ""}`}>
        <h2>{page.title}</h2>
        <p>{page.text}</p>
        {page.caption ? <small>{page.caption}</small> : null}
      </div>
    );
  }

  return (
    <>
      <div className="photo-composition">
        {page.photos.map((photo, index) => (
          <figure className={`photo-frame photo-${index + 1}`} key={`${page.id}-${photo.id}`}>
            <img src={photo.url} alt={photo.name} />
          </figure>
        ))}
      </div>
      <div className="page-copy">
        {page.title ? <h2>{page.title}</h2> : null}
        {page.text ? <p>{page.text}</p> : null}
        {page.caption ? <p>{page.caption}</p> : null}
      </div>
    </>
  );
}

function pageLabel(page: AlbumPage): string {
  const labels: Record<AlbumPage["kind"], string> = {
    cover: "封面",
    preface: "序言",
    photo: "照片页",
    section: "章节",
    text: "文字页",
    closing: "收束",
    back: "封底"
  };

  return labels[page.kind];
}
