const PHOTO_MIN = 6;
const PHOTO_MAX = 18;
const PAGE_COUNT = 12;
const MAX_HISTORY = 30;

const defaultProject = {
  title: "我们的一本纪念画册",
  personA: "我",
  personB: "你",
  date: "2026 春天",
  place: "某个一起经过的地方",
  occasion: "周年纪念",
  mood: "安静、认真、不土味情话"
};

const pageBlueprints = [
  { kind: "cover", layout: "cover" },
  { kind: "preface", layout: "text" },
  { kind: "photo", layout: "single-large" },
  { kind: "photo", layout: "double-text" },
  { kind: "photo", layout: "quad-strip" },
  { kind: "section", layout: "section" },
  { kind: "photo", layout: "single-caption" },
  { kind: "photo", layout: "triple-offset" },
  { kind: "photo", layout: "wide-footer" },
  { kind: "text", layout: "text-blank" },
  { kind: "closing", layout: "closing" },
  { kind: "back", layout: "back" }
];

const state = {
  photos: [],
  project: { ...defaultProject },
  pages: [],
  selectedPageId: null,
  selectedPhotoId: null,
  paid: false,
  toast: "",
  history: []
};

const app = document.querySelector("#app");

function render() {
  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <a class="brand" href="#top" aria-label="回到顶部">
          <span class="brand-mark"></span>
          <span>排版小动物</span>
        </a>
        <nav class="nav" aria-label="页面导航">
          <a href="#create">制作</a>
          <a href="#editor">编辑</a>
          <a href="#export">导出</a>
        </nav>
      </header>

      <main id="top">
        <section class="hero">
          <div class="hero-copy">
            <h1>把一组情侣照片，排成一本纸感纪念画册</h1>
            <p>上传 6-18 张照片，填写两个人的称呼、地点和想表达的感觉。网页会在本地生成一本 12 页短画册，不上传图片，不需要登录。</p>
          </div>
          <div class="hero-book" aria-label="画册视觉示意">
            <article class="album-page hero-page layout-double-text">
              <div class="running running-top">The Album of Us</div>
              <div class="photo-frame hero-photo"></div>
              <div class="page-copy">
                <h2>普通日子，也值得被认真保存</h2>
                <p>照片之间留出距离，文字也不急着解释全部。</p>
              </div>
              <footer class="folio"><span>private memory</span><span>2026</span></footer>
            </article>
          </div>
        </section>

        <section class="work-section" id="create">
          <div class="section-title">
            <span>01 / create</span>
            <h2>上传照片与填写信息</h2>
          </div>
          <div class="create-grid">
            ${renderUploadPanel()}
            ${renderProjectForm()}
          </div>
        </section>

        <section class="work-section" id="editor">
          <div class="section-title">
            <span>02 / edit</span>
            <h2>画册预览编辑</h2>
          </div>
          ${renderEditor()}
        </section>

        <section class="work-section" id="export">
          <div class="section-title">
            <span>03 / export</span>
            <h2>模拟付费与 PDF 导出</h2>
          </div>
          ${renderExportPanel()}
        </section>
      </main>

      <div class="print-document" aria-hidden="true">
        ${state.pages.map((page) => `<section class="print-page">${renderAlbumPage(page, { print: true })}</section>`).join("")}
      </div>

      ${state.toast ? `<div class="toast" role="status">${escapeHtml(state.toast)}</div>` : ""}
    </div>
  `;

  bindEvents();
}

function renderUploadPanel() {
  const countText = `${state.photos.length} / ${PHOTO_MAX}`;
  return `
    <section class="panel upload-panel">
      <label class="dropzone" for="photoInput">
        <input id="photoInput" type="file" accept="image/*" multiple />
        <span class="drop-main">选择 6-18 张照片</span>
        <span class="drop-sub">图片只在浏览器本地预览，不上传服务器。</span>
      </label>
      <div class="photo-meta">
        <div><strong>${countText}</strong><span>已选择</span></div>
        <div><strong>12</strong><span>固定页数</span></div>
        <div><strong>${state.paid ? "已解锁" : "预览中"}</strong><span>导出状态</span></div>
      </div>
      <div class="photo-strip" aria-label="照片排序">
        ${state.photos.length ? state.photos.map(renderPhotoThumb).join("") : `<p>选择照片后，这里会出现可排序的缩略图。</p>`}
      </div>
      <div class="photo-actions">
        <button class="secondary-btn" data-action="photo-left" ${state.selectedPhotoId ? "" : "disabled"}>左移照片</button>
        <button class="secondary-btn" data-action="photo-right" ${state.selectedPhotoId ? "" : "disabled"}>右移照片</button>
      </div>
    </section>
  `;
}

function renderPhotoThumb(photo, index) {
  return `
    <button class="photo-thumb ${photo.id === state.selectedPhotoId ? "selected" : ""}" data-photo-thumb="${photo.id}" title="${escapeAttr(photo.name)}">
      <img src="${photo.url}" alt="第 ${index + 1} 张照片" />
      <span>${String(index + 1).padStart(2, "0")}</span>
    </button>
  `;
}

function renderProjectForm() {
  const project = state.project;
  return `
    <section class="panel form-panel">
      <div class="form-grid">
        ${field("title", "画册标题", project.title)}
        ${field("date", "纪念日期", project.date)}
        ${field("personA", "称呼 A", project.personA)}
        ${field("personB", "称呼 B", project.personB)}
        ${field("place", "地点", project.place)}
        ${field("occasion", "纪念用途", project.occasion)}
        <label class="field field-wide">
          <span>想表达的感觉</span>
          <textarea data-project-field="mood">${escapeHtml(project.mood)}</textarea>
        </label>
      </div>
      <button class="primary-btn generate-btn" data-action="generate">生成初版画册</button>
      <p class="small-note">第一版使用表单驱动文案，不接 AI。后续可以把这里替换为图片理解和 AI 文案生成。</p>
    </section>
  `;
}

function field(name, label, value) {
  return `
    <label class="field">
      <span>${label}</span>
      <input data-project-field="${name}" value="${escapeAttr(value)}" />
    </label>
  `;
}

function renderEditor() {
  if (!state.pages.length) {
    return `
      <section class="empty-panel">
        <p>还没有生成画册。先上传照片、填写信息，然后点击“生成初版画册”。</p>
      </section>
    `;
  }

  const page = getSelectedPage();
  return `
    <div class="editor-grid">
      <aside class="panel page-list" aria-label="画册页列表">
        ${state.pages.map((item, index) => `
          <button class="page-tab ${item.id === state.selectedPageId ? "selected" : ""}" data-select-page="${item.id}">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <strong>${escapeHtml(pageLabel(item))}</strong>
          </button>
        `).join("")}
      </aside>

      <section class="showcase" aria-label="当前画册页面">
        <div class="editor-toolbar">
          <button class="secondary-btn" data-action="undo" ${state.history.length ? "" : "disabled"}>撤销</button>
          <button class="secondary-btn" data-action="delete-page" ${canDeletePage(page) ? "" : "disabled"}>删除本页</button>
          <a class="primary-link" href="#export">去导出</a>
        </div>
        ${renderAlbumPage(page)}
      </section>

      <aside class="panel inspector">
        <h3>编辑当前页文字</h3>
        <label class="field">
          <span>页面标题</span>
          <input data-page-field="title" value="${escapeAttr(page.title)}" />
        </label>
        <label class="field">
          <span>正文</span>
          <textarea data-page-field="text">${escapeHtml(page.text)}</textarea>
        </label>
        <label class="field">
          <span>旁白</span>
          <textarea data-page-field="caption">${escapeHtml(page.caption)}</textarea>
        </label>
      </aside>
    </div>
  `;
}

function renderExportPanel() {
  return `
    <section class="panel export-panel">
      <div>
        <h3>${state.paid ? "高清导出已解锁" : "预览版已生成"}</h3>
        <p>这里是模拟付费，用来验证未来商业路径。当前不会打开真实支付，也不会保存订单。</p>
      </div>
      <div class="export-actions">
        <button class="secondary-btn" data-action="simulate-payment">${state.paid ? "已模拟付费" : "模拟付费解锁"}</button>
        <button class="primary-btn" data-action="export" ${state.paid ? "" : "disabled"}>浏览器打印导出 PDF</button>
      </div>
    </section>
  `;
}

function renderAlbumPage(page) {
  const photos = page.photos || [];
  return `
    <article class="album-page layout-${page.layout}">
      <div class="paper-texture"></div>
      <header class="running running-top">${escapeHtml(generateFooterLabel(state.project))}</header>
      ${renderPageBody(page, photos)}
      <footer class="folio">
        <span>${escapeHtml(state.project.occasion || "private memory")}</span>
        <span>${page.number ? String(page.number).padStart(2, "0") : ""}</span>
        <span>${escapeHtml(state.project.date)}</span>
      </footer>
      ${state.paid ? "" : `<div class="preview-mark">PREVIEW</div>`}
    </article>
  `;
}

function renderPageBody(page, photos) {
  if (page.layout === "cover") {
    return `
      <div class="cover-block">
        <h2>${escapeHtml(page.title)}</h2>
        <p>${escapeHtml(page.text)}</p>
      </div>
    `;
  }

  if (page.layout === "text" || page.layout === "section" || page.layout === "text-blank" || page.layout === "closing" || page.layout === "back") {
    return `
      <div class="text-block ${page.layout === "section" ? "section-block" : ""}">
        <h2>${escapeHtml(page.title)}</h2>
        <p>${escapeHtml(page.text)}</p>
        ${page.caption ? `<small>${escapeHtml(page.caption)}</small>` : ""}
      </div>
    `;
  }

  return `
    <div class="photo-composition">
      ${photos.map((photo, index) => `
        <figure class="photo-frame photo-${index + 1}">
          <img src="${photo.url}" alt="${escapeAttr(photo.name)}" />
        </figure>
      `).join("")}
    </div>
    <div class="page-copy">
      ${page.title ? `<h2>${escapeHtml(page.title)}</h2>` : ""}
      ${page.text ? `<p>${escapeHtml(page.text)}</p>` : ""}
      ${page.caption ? `<p>${escapeHtml(page.caption)}</p>` : ""}
    </div>
  `;
}

function bindEvents() {
  document.querySelector("#photoInput")?.addEventListener("change", (event) => {
    handlePhotoFiles([...event.target.files]);
  });

  document.querySelectorAll("[data-project-field]").forEach((input) => {
    input.addEventListener("input", () => updateProjectField(input.dataset.projectField, input.value));
  });

  document.querySelectorAll("[data-page-field]").forEach((input) => {
    input.addEventListener("input", () => updateSelectedPageField(input.dataset.pageField, input.value));
  });

  document.querySelectorAll("[data-select-page]").forEach((button) => {
    button.addEventListener("click", () => selectPage(button.dataset.selectPage));
  });

  document.querySelectorAll("[data-photo-thumb]").forEach((button) => {
    button.addEventListener("click", () => selectPhoto(button.dataset.photoThumb));
  });

  document.querySelector('[data-action="generate"]')?.addEventListener("click", generateAlbum);
  document.querySelector('[data-action="photo-left"]')?.addEventListener("click", () => moveSelectedPhoto("left"));
  document.querySelector('[data-action="photo-right"]')?.addEventListener("click", () => moveSelectedPhoto("right"));
  document.querySelector('[data-action="delete-page"]')?.addEventListener("click", deleteSelectedPage);
  document.querySelector('[data-action="undo"]')?.addEventListener("click", undo);
  document.querySelector('[data-action="simulate-payment"]')?.addEventListener("click", simulatePayment);
  document.querySelector('[data-action="export"]')?.addEventListener("click", exportPdf);
}

async function handlePhotoFiles(files) {
  const imageFiles = files.filter((file) => file.type.startsWith("image/"));
  const remainingSlots = PHOTO_MAX - state.photos.length;
  const usableFiles = imageFiles.slice(0, Math.max(0, remainingSlots));

  if (imageFiles.length > usableFiles.length) {
    showToast(`第一版最多使用 ${PHOTO_MAX} 张照片，已保留前 ${PHOTO_MAX} 张。`);
  }

  const incoming = await Promise.all(usableFiles.map(readPhoto));
  state.photos = [...state.photos, ...incoming].slice(0, PHOTO_MAX);
  state.selectedPhotoId = state.selectedPhotoId || state.photos[0]?.id || null;

  if (state.photos.length < PHOTO_MIN) {
    showToast(`已选择 ${state.photos.length} 张；建议至少 ${PHOTO_MIN} 张，仍可生成短版预览。`);
  } else {
    showToast(`已选择 ${state.photos.length} 张照片。`);
  }

  render();
}

function readPhoto(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    const photo = {
      id: createId("photo"),
      name: file.name,
      size: file.size,
      url,
      width: 1,
      height: 1,
      orientation: "horizontal"
    };

    image.onload = () => {
      photo.width = image.naturalWidth || 1;
      photo.height = image.naturalHeight || 1;
      photo.orientation = photo.width >= photo.height ? "horizontal" : "vertical";
      resolve(photo);
    };

    image.onerror = () => resolve(photo);
    image.src = url;
  });
}

function updateProjectField(fieldName, value) {
  state.project[fieldName] = value;
}

function generateAlbum() {
  if (!state.photos.length) {
    showToast("请先选择照片。");
    return;
  }

  if (state.photos.length < PHOTO_MIN) {
    showToast(`照片少于 ${PHOTO_MIN} 张，已生成更留白的短版预览。`);
  }

  pushHistory();
  const photos = state.photos.slice(0, PHOTO_MAX);
  state.pages = pageBlueprints.map((blueprint, index) => buildPage(blueprint, index, photos));
  state.selectedPageId = state.pages[0].id;
  state.paid = false;
  render();
  document.querySelector("#editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildPage(blueprint, index, photos) {
  const project = state.project;
  const pageNumber = index + 1;
  const photoGroups = {
    2: photos.slice(0, 1),
    3: photos.slice(1, 3),
    4: photos.slice(3, 7),
    6: photos.slice(7, 8),
    7: photos.slice(8, 11),
    8: photos.slice(11, 12)
  };

  const base = {
    id: `page-${pageNumber}`,
    number: pageNumber,
    kind: blueprint.kind,
    layout: blueprint.layout,
    title: "",
    text: "",
    caption: "",
    photos: photoGroups[index] || []
  };

  if (blueprint.layout === "cover") {
    return {
      ...base,
      title: project.title,
      text: `${project.personA} / ${project.personB}\n${project.date} · ${project.place}`,
      caption: project.occasion
    };
  }

  if (blueprint.layout === "text") {
    return { ...base, title: "写在前面", text: generatePreface(project) };
  }

  if (blueprint.layout === "section") {
    return {
      ...base,
      title: project.occasion || "一起经过",
      text: `不是每张照片都需要解释。它们只需要被放在合适的距离里，慢慢显出那段时间的形状。`
    };
  }

  if (blueprint.layout === "text-blank") {
    return {
      ...base,
      title: "留给空白",
      text: `有些画面不必铺满。空出来的地方，留给 ${project.personA} 和 ${project.personB} 后来再想起。`
    };
  }

  if (blueprint.layout === "closing") {
    return { ...base, title: "回到那天", text: generateClosing(project) };
  }

  if (blueprint.layout === "back") {
    return {
      ...base,
      title: project.date,
      text: `${project.place}\n${generateFooterLabel(project)}`
    };
  }

  return {
    ...base,
    title: index === 3 ? "彼此在场" : "",
    text: index === 3 ? `在 ${project.place}，有些瞬间被照片轻轻留住。` : "",
    caption: generatePageCaption(project, index)
  };
}

function generatePreface(project) {
  return `这一本不是为了证明什么，只是把 ${project.personA} 和 ${project.personB} 在 ${project.place} 的某一段时间保存下来。照片之间留出距离，文字也不急着解释全部。`;
}

function generatePageCaption(project, index) {
  const lines = [
    `在 ${project.place} 的那段时间，${project.personA} 和 ${project.personB} 把一些普通画面留了下来。`,
    `${project.mood}。这几个词，比热闹的告白更接近这本画册。`,
    `有些照片当时很轻，后来反而成为 ${project.occasion} 里最清楚的一页。`,
    `不是为了把回忆说满，只是把那天的光和停顿放回纸面。`,
    `如果以后再翻到这里，先看到的应该是安静，而不是模板。`
  ];
  return lines[index % lines.length];
}

function generateClosing(project) {
  return `${project.date} 的 ${project.place} 被整理成 12 页。剩下没有写完的部分，就留在照片之间。`;
}

function generateFooterLabel(project) {
  return `${project.title || "The Album of Us"}`;
}

function updateSelectedPageField(field, value) {
  const page = getSelectedPage();
  if (!page) return;
  page[field] = value;
  updateSelectedPagePreview(page);
}

function updateSelectedPagePreview(page) {
  const current = document.querySelector(".showcase .album-page");
  const printDoc = document.querySelector(".print-document");
  if (current) {
    current.outerHTML = renderAlbumPage(page);
  }
  if (printDoc) {
    printDoc.innerHTML = state.pages.map((item) => `<section class="print-page">${renderAlbumPage(item, { print: true })}</section>`).join("");
  }
}

function selectPage(pageId) {
  state.selectedPageId = pageId;
  render();
}

function selectPhoto(photoId) {
  state.selectedPhotoId = photoId;
  render();
}

function moveSelectedPhoto(direction) {
  const index = state.photos.findIndex((photo) => photo.id === state.selectedPhotoId);
  if (index < 0) return;
  const next = direction === "left" ? index - 1 : index + 1;
  if (next < 0 || next >= state.photos.length) return;

  pushHistory();
  const photos = [...state.photos];
  [photos[index], photos[next]] = [photos[next], photos[index]];
  state.photos = photos;

  if (state.pages.length) {
    state.pages = pageBlueprints.map((blueprint, pageIndex) => buildPage(blueprint, pageIndex, state.photos));
    state.selectedPageId = state.pages[Math.min(3, state.pages.length - 1)].id;
  }

  render();
}

function deleteSelectedPage() {
  const page = getSelectedPage();
  if (!page || !canDeletePage(page)) return;
  pushHistory();
  state.pages = state.pages.filter((item) => item.id !== page.id);
  state.selectedPageId = state.pages[Math.min(page.number - 1, state.pages.length - 1)]?.id || state.pages[0]?.id || null;
  state.pages.forEach((item, index) => {
    item.number = index + 1;
  });
  render();
}

function canDeletePage(page) {
  return Boolean(page && !["cover", "back"].includes(page.layout) && state.pages.length > 1);
}

function pushHistory() {
  state.history.push(JSON.stringify({
    photos: state.photos,
    pages: state.pages,
    selectedPageId: state.selectedPageId,
    selectedPhotoId: state.selectedPhotoId,
    paid: state.paid
  }));

  if (state.history.length > MAX_HISTORY) {
    state.history.shift();
  }
}

function undo() {
  const snapshot = state.history.pop();
  if (!snapshot) {
    showToast("没有可撤销的操作。");
    return;
  }

  const restored = JSON.parse(snapshot);
  state.photos = restored.photos;
  state.pages = restored.pages;
  state.selectedPageId = restored.selectedPageId;
  state.selectedPhotoId = restored.selectedPhotoId;
  state.paid = restored.paid;
  render();
}

function simulatePayment() {
  if (!state.pages.length) {
    showToast("请先生成画册。");
    return;
  }
  state.paid = true;
  showToast("已模拟付费，高清导出已解锁。");
  render();
}

function exportPdf() {
  if (!state.paid) {
    showToast("请先完成模拟付费。");
    return;
  }
  window.print();
}

function getSelectedPage() {
  return state.pages.find((page) => page.id === state.selectedPageId) || state.pages[0] || null;
}

function pageLabel(page) {
  const labels = {
    cover: "封面",
    preface: "序言",
    photo: "照片页",
    section: "章节",
    text: "文字页",
    closing: "收束",
    back: "封底"
  };
  return labels[page.kind] || "页面";
}

function createId(prefix) {
  if (crypto.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function showToast(message) {
  state.toast = message;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2400);
  render();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

render();
