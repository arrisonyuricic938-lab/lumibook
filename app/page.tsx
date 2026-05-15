"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type RefObject } from "react";
import { generateMockAlbum } from "@/lib/mock-album";
import type { AlbumLayout, AlbumPage, AlbumStyleId, PhotoAsset, ProjectBrief } from "@/types/album";

type Screen = "home" | "upload" | "brief" | "style" | "organizing" | "editor" | "export";
type StyleId = "film-diary" | "minimalist-magazine" | "retro-love-letter";

type PreviewPhoto = {
  id: string;
  name: string;
  url?: string;
  status?: "uploading";
};

type StyleOption = {
  id: StyleId;
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

type BriefInfo = {
  memoryDate: string;
  recipient: string;
  dedication: string;
};

const demoPhotos: PreviewPhoto[] = [
  {
    id: "demo-forest",
    name: "IMG_0942.jpg",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsVQ8vXdyPdvx2dmNTh8fiU5G61UydorDAbXeh_EMt-Zj_n55zMWg-IulXmCi5Rjku7IdV9uwXBbpsbYs4mfnl6b79j5QUuWxHYaO0mTDW15E7oFnLKeV9QuPZojDTG0MNuVtf5wbLnVADBh6xCIqTFsdp5gXzhmWiCVNpA9eRrp_gXY_OU8-G2RzVXYm6STgtgu1lqXEXiD1skRotnoCygJrc6DjoZzjTfjQAtChmvYSpv3GRtt09x0oZsmc8x1ntq988pv168fY"
  },
  {
    id: "demo-camera",
    name: "IMG_1105.jpg",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdgjoCUp3fbdbI36guSRcwKLjkkKddOwp55jDo8somh2I6nZgDm8RO6G5Y3ZbiDbjWk9e6Q8tv6xj2EDrE6w89Skygkr8_BkkH_2UVinwwnIfY-wv1yxVQNm1AkPfBzeNWM5WJ4aNTmHvxA2nVaG6j_8CdgmRieM_YDdLzP1_DfIC1yXIihDujNTkZOHOb_vA8WGHr4yiM4xgWYoTCjFcJsVk-Qm0945xW_V4Op5pcORhqlniRW-66k2BTK4gzvMJx7nrzrtr9xY8"
  },
  {
    id: "demo-coffee",
    name: "IMG_2041.jpg",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfYSvn9gfhnDP5Dvn65Bqz5zmTSQeJeMpz_xwFUhOHg6NiyjTcBazo66One8DeaKHo1eTMLrunr_LNT9l03SYPa05XgW_CE7TTV3uQnqft8lISoDdk64X_030D3geLD79n3WVq6-ny6xWIZDtwyFP62g4hED29E3MVcx57eidZQiUhbwmTwk6zKOsaIfwk7uc-8WDBdA8hK_sOy_ngMZ-h9dmULDYM2WxgF68Y_wu1_qnHuXxtnTF4VySUFY7IZ2Rby9SZVLbIp1U"
  },
  { id: "demo-uploading", name: "IMG_2045.jpg", status: "uploading" }
];

const filmStripItems = [
  { icon: "heart", label: "recipient" },
  { icon: "camera", label: "photos" },
  { icon: "book", label: "album" },
  { icon: "image", label: "export" },
  { icon: "smile", label: "preserve" }
];

const styleOptions: StyleOption[] = [
  {
    id: "film-diary",
    title: "胶片日记",
    subtitle: "Film Diary",
    description: "Analog textures, cinematic crop, raw emotion.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlBoKmcbYy95mAg6Kxk0t4rZAv2BbJxypVu7kVjDhc-imHZ5sLi7vBlGG8YZAqy8U-t8DGv82ZCrJdmagWrqCVkbL6Cc6-lioz0tNxhZ5Y6kB5S-B0SSlf9DPsu_76m1Gdm3INXSpjWtMgpGKvF5Mr6TmYFSgLgQY5n-_XKAdd02ksKYVZcYtlBS_b8gXaaYAXRzL2ApQmUXWaKH6OGYRTgHTzRcwRiQpx3An-kxac_hvWro8PRiQfZnAr7GQy8FGRLtmCU6SbwiI"
  },
  {
    id: "minimalist-magazine",
    title: "极简杂志",
    subtitle: "Minimalist Magazine",
    description: "Generous white space, elegant typography, modern focus.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAkSDIt62Y1X4rHAxwAmFW9qr804GGmWdNfgzKV3A9qG_WY-fccWwATLhzDvn-GwY9o_d6xzyALAa8MVaDVPrPZZ3QQyeIgu2Ygfct2qGqIL2Ar8ba8o8cAAV_U8qSAzElUZWbDcCGUN0GEtHn84gyg3QLziBfRtefjS6tl_PeQaolJ-pLyV1U3ul7VRJlMkTM3tNNpX3G0omcB-vg7w7dMq3GtewT78bMGx71G-c_2WvzInED8EHcfAMahrSlPbeF3gP8PowjxE6Y"
  },
  {
    id: "retro-love-letter",
    title: "复古情书",
    subtitle: "Retro Love Letter",
    description: "Warm sepia tones, handwritten accents, intimate feel.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAoaOu1OcLIuI-3RW0XjrChAZmZDlHMjO35H7zIYYYxVUfP961Mvomyy0G5MxAAS05in2TOat37A0Hqv2JGOdAzvjULSF7xKkaxlclGpie0b_J7zHILl74rsQcGjm5iN5m3qNwR61CsMX3wsPIe_ahVmR84448KT5gfWPjBJ7QD0kdN7SIULJfzWTUf19Bsj8eI_HS7I1yUBCXvR9lYJUVlup2zA2Limgsdxxg3W5cMYUe-OwzGTaqps8NoXPp0XEm0QQmpdgM1b2c"
  }
];

const editorLayoutCycle: AlbumLayout[] = ["single-large", "double-text", "quad-strip", "single-caption", "triple-offset", "wide-footer"];

export default function HomePage() {
  const [screen, setScreen] = useState<Screen>("home");
  const [uploadedPhotos, setUploadedPhotos] = useState<PreviewPhoto[]>([]);
  const [briefInfo, setBriefInfo] = useState<BriefInfo>({
    memoryDate: "",
    recipient: "",
    dedication: ""
  });
  const [selectedStyle, setSelectedStyle] = useState<StyleId>("minimalist-magazine");
  const [albumPages, setAlbumPages] = useState<AlbumPage[]>([]);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const photos = uploadedPhotos.length ? uploadedPhotos : demoPhotos;

  function openUpload() {
    setScreen("upload");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    addFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    addFiles(Array.from(event.dataTransfer.files ?? []));
  }

  function addFiles(files: File[]) {
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));
    if (!imageFiles.length) return;

    const nextPhotos = imageFiles.map((file) => ({
      id: createPhotoId(),
      name: file.name,
      url: URL.createObjectURL(file)
    }));

    setUploadedPhotos(nextPhotos.slice(0, 18));
  }

  function startOrganizing() {
    const generatedPages = generateMockAlbum({
      photos: createAlbumPhotos(photos),
      styleId: mapStyleId(selectedStyle),
      project: createProjectBrief(briefInfo)
    });

    setAlbumPages(generatedPages);
    setSelectedPageId(generatedPages[0]?.id ?? null);
    setScreen("organizing");
  }

  function updateAlbumPage(pageId: string, field: "title" | "text", value: string) {
    setAlbumPages((currentPages) =>
      currentPages.map((page) => (page.id === pageId ? { ...page, [field]: value } : page))
    );
  }

  function replaceSelectedPageLayout(pageId: string) {
    setAlbumPages((currentPages) =>
      currentPages.map((page) => {
        if (page.id !== pageId) return page;
        const currentIndex = editorLayoutCycle.indexOf(page.layout);
        const nextLayout = editorLayoutCycle[(currentIndex + 1 + editorLayoutCycle.length) % editorLayoutCycle.length];
        return { ...page, layout: nextLayout };
      })
    );
  }

  function regenerateSelectedPageText(pageId: string) {
    setAlbumPages((currentPages) =>
      currentPages.map((page) =>
        page.id === pageId
          ? {
              ...page,
              title: page.title || "这一页的温柔停顿",
              text: `LumiBook mock 正在替这一页重新整理语气：把照片里的光、距离和停顿写成更适合纪念画册的一段话。`
            }
          : page
      )
    );
  }

  if (screen === "upload") {
    return (
      <UploadScreen
        fileInputRef={fileInputRef}
        photos={photos}
        hasUserPhotos={uploadedPhotos.length > 0}
        onBack={() => setScreen("home")}
        onClear={() => setUploadedPhotos([])}
        onContinue={() => setScreen("brief")}
        onDrop={handleDrop}
        onFileChange={handleFileChange}
      />
    );
  }

  if (screen === "brief") {
    return (
      <BriefScreen
        briefInfo={briefInfo}
        onBack={() => setScreen("upload")}
        onClose={() => setScreen("home")}
        onChange={setBriefInfo}
        onNext={() => setScreen("style")}
      />
    );
  }

  if (screen === "style") {
    return (
      <StyleScreen
        selectedStyle={selectedStyle}
        onBack={() => setScreen("brief")}
        onContinue={startOrganizing}
        onSelectStyle={setSelectedStyle}
      />
    );
  }

  if (screen === "organizing") {
    return <OrganizingScreen onComplete={() => setScreen("editor")} />;
  }

  if (screen === "editor") {
    return (
      <GeneratedAlbumScreen
        pages={albumPages}
        selectedPageId={selectedPageId}
        onBack={() => setScreen("style")}
        onExport={() => setScreen("export")}
        onRegeneratePageText={regenerateSelectedPageText}
        onReplaceLayout={replaceSelectedPageLayout}
        onSelectPage={setSelectedPageId}
        onUpdatePage={updateAlbumPage}
      />
    );
  }

  if (screen === "export") {
    return <ExportScreen pages={albumPages} onBack={() => setScreen("editor")} />;
  }

  return <HomeScreen onCreate={openUpload} />;
}

function HomeScreen({ onCreate }: { onCreate: () => void }) {
  return (
    <main className="stitch-home">
      <header className="home-nav" aria-label="LumiBook navigation">
        <button className="home-brand brand-button" type="button" onClick={onCreate} aria-label="LumiBook home">
          LumiBook
        </button>

        <nav className="home-links" aria-label="Primary">
          <a href="#story">Our Story</a>
          <a href="#gallery">Gallery</a>
          <a href="#pricing">Pricing</a>
        </nav>

        <div className="home-actions">
          <button className="new-button" type="button" onClick={onCreate}>
            create new
          </button>
          <span className="avatar" aria-label="profile preview" />
        </div>
      </header>

      <section className="home-hero" id="story" aria-labelledby="hero-title">
        <h1 id="hero-title">把散落的照片，变成一本关于你们的礼物</h1>
        <p>
          Slowly curate your memories into a tangible heirloom. A space free from digital noise, designed
          for quiet preservation.
        </p>
        <button className="hero-cta" type="button" onClick={onCreate}>
          开始制作一本画册
        </button>
      </section>

      <section className="album-stage" id="gallery" aria-label="LumiBook album preview">
        <div className="open-album" aria-hidden="true">
          <div className="left-page">
            <figure className="chair-photo">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCccbapMHTaFHo31fpNfXN1I-AW3xyqAQ8LR7fMNUHIKkwn1tzIm4TTVL7h1Fdj0rn8cHYxkgfeMj_AZQ6TnJP7KDTTmeIA8QrzkpWO9UbiUqROnSf5yjP9LeGZ9hcvOefOS5CjWANc5Zh3Ft34XhFVKAUKAmmuEVVxKwDXrJbpWDEu5ZGPbuRozy2zN-mLLYsf2QEol9unSA3iUqqjxEgey4m_PO1057UrTOAbNBKCZ550mCyhLrsF5Sy2Vu0qKaz8FRKbzDXOvow"
                alt=""
              />
            </figure>
          </div>
          <div className="right-page">
            <div className="chapter-copy">
              <h2>
                Chapter One:
                <br />
                The Quiet Moments
              </h2>
              <p>&quot;Memories are simply moments that refused to be forgotten.&quot;</p>
            </div>
          </div>
        </div>

        <figure className="photo-card photo-card-small">
          <span className="instant-photo">
            <img src={demoPhotos[0].url} alt="" />
          </span>
          <figcaption>1998, Summer</figcaption>
        </figure>

        <figure className="photo-card photo-card-camera">
          <img src={demoPhotos[1].url} alt="" />
          <figcaption>Paris, &apos;04</figcaption>
        </figure>
      </section>

      <section className="film-strip" aria-label="LumiBook steps">
        {filmStripItems.map((item) => (
          <span className="film-icon" key={item.label} aria-label={item.label}>
            <Icon name={item.icon} />
          </span>
        ))}
      </section>

      <AppFooter variant="home" />
    </main>
  );
}

function UploadScreen(props: {
  fileInputRef: RefObject<HTMLInputElement | null>;
  photos: PreviewPhoto[];
  hasUserPhotos: boolean;
  onBack: () => void;
  onClear: () => void;
  onContinue: () => void;
  onDrop: (event: DragEvent<HTMLLabelElement>) => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <main className="upload-page">
      <section className="upload-canvas" aria-labelledby="upload-title">
        <div className="upload-progress">
          <span>step 02 of 04</span>
          <i />
        </div>

        <header className="upload-header">
          <h1 id="upload-title">上传你们想被记住的照片</h1>
          <p>Drop your visual memories here. We suggest starting with your favorites to set the tone.</p>
        </header>

        <label
          className="upload-dropzone"
          htmlFor="photo-input"
          onDragOver={(event) => event.preventDefault()}
          onDrop={props.onDrop}
        >
          <input
            id="photo-input"
            ref={props.fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={props.onFileChange}
          />
          <Icon name="cloud" />
          <strong>Drag &amp; drop your photos here</strong>
          <span>or click to browse your files. High-resolution JPG or PNG preferred.</span>
          <em>select files</em>
        </label>

        <section className="selection-section" aria-label="Current photo selection">
          <div className="selection-heading">
            <h2>Current Selection ({props.photos.length})</h2>
            <button type="button" onClick={props.onClear}>
              clear all
            </button>
          </div>

          <div className="photo-grid">
            {props.photos.map((photo) => (
              <article className="selection-card" key={photo.id}>
                <button className="remove-photo" type="button" aria-label={`remove ${photo.name}`}>
                  <Icon name="close" />
                </button>
                <div className="selection-image">
                  {photo.status === "uploading" || !photo.url ? (
                    <div className="uploading-state">
                      <span />
                      <p>uploading...</p>
                    </div>
                  ) : (
                    <img src={photo.url} alt={photo.name} />
                  )}
                </div>
                <p>{photo.name}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="upload-actions">
          <button className="back-action" type="button" onClick={props.onBack}>
            <Icon name="arrow-left" />
            previous step
          </button>
          <button className="continue-action" type="button" onClick={props.onContinue}>
            continue to layout
          </button>
        </div>
      </section>

      <AppFooter variant="upload" />
    </main>
  );
}

function BriefScreen(props: {
  briefInfo: BriefInfo;
  onBack: () => void;
  onChange: (briefInfo: BriefInfo) => void;
  onClose: () => void;
  onNext: () => void;
}) {
  function updateField(field: keyof BriefInfo, value: string) {
    props.onChange({
      ...props.briefInfo,
      [field]: value
    });
  }

  return (
    <main className="brief-page">
      <header className="brief-nav" aria-label="Background information navigation">
        <button className="brief-brand brand-button" type="button" onClick={props.onBack}>
          LumiBook
        </button>
        <button className="brief-close" type="button" onClick={props.onClose}>
          <span>Close</span>
          <Icon name="close" />
        </button>
      </header>

      <section className="brief-canvas" aria-labelledby="brief-title">
        <div className="brief-progress" aria-label="Step 3 of 4">
          <span />
          <span />
          <i />
          <span />
          <p>Step 3 of 4</p>
        </div>

        <form
          className="brief-card"
          onSubmit={(event) => {
            event.preventDefault();
            props.onNext();
          }}
        >
          <header className="brief-card-header">
            <h1 id="brief-title">关于这些回忆的细节</h1>
            <p>写几句只属于你们的背景，后面的画册文案会更像一份真正准备送出的礼物。</p>
          </header>

          <label className="brief-field" htmlFor="memory-date">
            <span>这组照片大概发生在什么时候？</span>
            <span className="brief-input-line">
              <input
                id="memory-date"
                data-brief-field="memoryDate"
                type="text"
                value={props.briefInfo.memoryDate}
                placeholder="例如：2023年秋天，或者具体的日期"
                onChange={(event) => updateField("memoryDate", event.target.value)}
              />
              <Icon name="calendar" />
            </span>
          </label>

          <label className="brief-field" htmlFor="recipient">
            <span>这本画册想送给谁？</span>
            <span className="brief-input-line">
              <input
                id="recipient"
                data-brief-field="recipient"
                type="text"
                value={props.briefInfo.recipient}
                placeholder="致亲爱的..."
                onChange={(event) => updateField("recipient", event.target.value)}
              />
            </span>
          </label>

          <label className="brief-field brief-field-note" htmlFor="dedication">
            <span>有没有一句你想放进画册里的话？</span>
            <textarea
              id="dedication"
              data-brief-field="dedication"
              value={props.briefInfo.dedication}
              placeholder="写下一句珍贵的话语..."
              rows={4}
              onChange={(event) => updateField("dedication", event.target.value)}
            />
          </label>

          <div className="brief-actions">
            <button className="brief-back-action" type="button" onClick={props.onBack}>
              <Icon name="arrow-left" />
              back
            </button>
            <button className="brief-next-action" type="submit" data-action="brief-next">
              next step
              <Icon name="arrow-right" />
            </button>
          </div>
        </form>
      </section>

      <footer className="brief-footer">
        <p>© 2024 LumiBook. All memories preserved.</p>
      </footer>
    </main>
  );
}

function StyleScreen(props: {
  selectedStyle: StyleId;
  onBack: () => void;
  onContinue: () => void;
  onSelectStyle: (style: StyleId) => void;
}) {
  return (
    <main className="style-page">
      <header className="style-nav" aria-label="Style selection navigation">
        <button className="style-back" type="button" data-action="style-back" onClick={props.onBack}>
          <Icon name="arrow-left" />
          <span>Back</span>
        </button>
        <button className="style-brand brand-button" type="button" onClick={props.onBack}>
          LumiBook
        </button>
        <span aria-hidden="true" />
      </header>

      <section className="style-canvas" aria-labelledby="style-title">
        <div className="style-progress" aria-label="Step 04 of 05">
          <span>
            <i />
          </span>
          <p>Step 04 / 05</p>
        </div>

        <header className="style-header">
          <h1 id="style-title">Choose Your Aesthetic</h1>
          <p>
            Select a visual narrative style for your memories. This defines the typography,
            layout, and subtle textures of your final album.
          </p>
        </header>

        <div className="style-grid" aria-label="Album style options">
          {styleOptions.map((style) => (
            <StyleCard
              key={style.id}
              option={style}
              selected={style.id === props.selectedStyle}
              onSelect={() => props.onSelectStyle(style.id)}
            />
          ))}
        </div>

        <div className="style-actions">
          <button className="preview-style" type="button">
            preview style
            <Icon name="eye" />
          </button>
          <button className="draft-style" type="button" data-action="start-organizing" onClick={props.onContinue}>
            continue to drafting
            <Icon name="arrow-right" />
          </button>
        </div>
      </section>

      <AppFooter variant="style" />
    </main>
  );
}

function OrganizingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 2000);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <main className="organizing-page" aria-labelledby="organizing-title">
      <section className="organizing-canvas">
        <div className="organizing-mark" aria-hidden="true">
          <span>
            <Icon name="sparkles" />
          </span>
        </div>

        <header className="organizing-header">
          <h1 id="organizing-title">Curating Your Memories</h1>
          <p>Please wait while we weave your moments into a beautiful story.</p>
        </header>

        <div className="organizing-steps" aria-label="AI organizing steps">
          {[
            { icon: "check", text: "正在阅读照片里的场景", tone: "muted" },
            { icon: "check", text: "正在提取你们的色彩", tone: "muted" },
            { icon: "check", text: "正在整理回忆顺序", tone: "muted" },
            { icon: "pen", text: "正在写下适合这本画册的话", tone: "active" }
          ].map((step) => (
            <p className={`organizing-step is-${step.tone}`} data-organizing-step key={step.text}>
              <Icon name={step.icon} />
              <span>{step.text}</span>
            </p>
          ))}
        </div>

        <div className="organizing-progress" aria-label="Step 4 of 5">
          <span>
            <i />
          </span>
          <p>Step 4 of 5</p>
        </div>
      </section>

      <footer className="organizing-footer">
        <p>© 2024 LumiBook. All memories preserved.</p>
      </footer>
    </main>
  );
}

function GeneratedAlbumScreen(props: {
  pages: AlbumPage[];
  selectedPageId: string | null;
  onBack: () => void;
  onExport: () => void;
  onRegeneratePageText: (pageId: string) => void;
  onReplaceLayout: (pageId: string) => void;
  onSelectPage: (pageId: string) => void;
  onUpdatePage: (pageId: string, field: "title" | "text", value: string) => void;
}) {
  const selectedPage = props.pages.find((page) => page.id === props.selectedPageId) ?? props.pages[0] ?? null;
  const selectedIndex = selectedPage ? props.pages.findIndex((page) => page.id === selectedPage.id) : 0;
  const spreadPages = getVisibleSpread(props.pages, selectedIndex);
  const selectedPageNumber = selectedPage?.number ?? 1;

  return (
    <main className="album-editor-page" id="editor" data-editor-shell>
      <aside className="album-editor-nav" aria-label="画册编辑导航">
        <button className="editor-brand brand-button" type="button">
          LumiBook
        </button>

        <section className="editor-album-card" aria-label="当前画册">
          <span className="editor-album-cover" aria-hidden="true" />
          <h1>Current Album</h1>
          <p>Minimalist Magazine</p>
        </section>

        <nav className="editor-menu" aria-label="编辑器区域">
          <button type="button">
            <Icon name="grid" />
            Overview
          </button>
          <button className="is-active" type="button">
            <Icon name="layouts" />
            Layouts
          </button>
          <button type="button">
            <Icon name="palette" />
            Themes
          </button>
          <button type="button">
            <Icon name="text" />
            Text
          </button>
        </nav>

        <div className="editor-nav-actions">
          <button className="editor-back-button" data-action="editor-back" type="button" onClick={props.onBack}>
            返回上一步
          </button>
          <button className="editor-export-draft" data-action="editor-export" type="button" onClick={props.onExport}>
            导出画册
          </button>
        </div>
      </aside>

      <aside className="editor-pages-rail" aria-label="画册页面缩略图">
        <header>
          <span>PAGES</span>
        </header>

        <div className="editor-thumbnail-list">
          {props.pages.map((page) => (
            <button
              className={page.id === selectedPage?.id ? "editor-thumbnail is-selected" : "editor-thumbnail"}
              data-editor-thumbnail={page.id}
              data-select-page
              key={page.id}
              onClick={() => props.onSelectPage(page.id)}
              type="button"
            >
              <MiniAlbumPage page={page} />
              <span>{String(page.number).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <button className="editor-add-spread" type="button">
          <Icon name="plus" />
          Add Spread
        </button>
      </aside>

      <section className="editor-preview-stage" aria-label="当前画册页面预览" data-editor-preview>
        {selectedPage ? (
          <>
            <button className="editor-page-arrow is-left" type="button" aria-label="上一页">
              <Icon name="chevron-left" />
            </button>
            <div className="editor-open-book" aria-label={`当前预览第 ${selectedPageNumber} 页`}>
              {spreadPages.map((page) => (
                <EditorBookPage key={page.id} page={page} active={page.id === selectedPage.id} />
              ))}
            </div>
            <button className="editor-page-arrow is-right" type="button" aria-label="下一页">
              <Icon name="chevron-right" />
            </button>
          </>
        ) : (
          <p className="editor-empty">正在准备画册页面...</p>
        )}
      </section>

      <aside className="editor-inspector" aria-label="当前页面编辑面板" data-editor-panel>
        <header className="editor-inspector-header">
          <h2>Page Editor</h2>
          <p>Page {String(selectedPageNumber).padStart(2, "0")}</p>
        </header>

        {selectedPage ? (
          <div className="editor-inspector-body">
            <section className="editor-tool-group" aria-labelledby="composition-title">
              <h3 id="composition-title">COMPOSITION</h3>
              <button className="editor-tool-button" type="button" onClick={() => props.onReplaceLayout(selectedPage.id)}>
                <Icon name="layouts" />
                <span>替换版式</span>
                <Icon name="chevron-right" />
              </button>
            </section>

            <section className="editor-tool-group" aria-labelledby="narrative-title">
              <h3 id="narrative-title">NARRATIVE</h3>
              <label className="editor-field">
                <span>
                  <Icon name="title" />
                  修改标题
                </span>
                <input
                  data-field="editor-title"
                  value={selectedPage.title}
                  placeholder="给这一页起一个标题"
                  onChange={(event) => props.onUpdatePage(selectedPage.id, "title", event.target.value)}
                />
              </label>
              <label className="editor-field">
                <span>
                  <Icon name="edit-text" />
                  修改文案
                </span>
                <textarea
                  data-field="editor-text"
                  value={selectedPage.text}
                  placeholder="写下这一页想保留的话"
                  rows={5}
                  onChange={(event) => props.onUpdatePage(selectedPage.id, "text", event.target.value)}
                />
              </label>
              <button
                className="editor-regenerate"
                data-action="regenerate-page-text"
                type="button"
                onClick={() => props.onRegeneratePageText(selectedPage.id)}
              >
                <Icon name="magic" />
                重新生成这一页文字
              </button>
            </section>

            <section className="editor-tool-group" aria-labelledby="visuals-title">
              <h3 id="visuals-title">VISUALS</h3>
              <button className="editor-tool-button" type="button">
                <Icon name="filters" />
                <span>Photo Filters</span>
              </button>
            </section>
          </div>
        ) : null}

        <button className="editor-save-spread" type="button">
          Save Spread
        </button>
      </aside>
    </main>
  );
}

function ExportScreen({ pages, onBack }: { pages: AlbumPage[]; onBack: () => void }) {
  const previewPages = pages.slice(0, 2);

  const handlePrint = () => {
    window.print();
  };

  const handleSaveImages = () => {
    window.alert("图片导出功能即将开放");
  };

  return (
    <main className="export-page" aria-labelledby="export-title">
      <section className="export-main" aria-label="画册导出确认">
        <section className="export-preview-frame" aria-label="已完成的画册预览">
          <div className="export-preview-image">
            <div className="export-table-light" aria-hidden="true" />
            <div className="export-finished-book">
              {previewPages.length ? (
                previewPages.map((page) => <EditorBookPage key={`export-preview-${page.id}`} page={page} active={false} />)
              ) : (
                <p>正在准备画册页面...</p>
              )}
            </div>
          </div>
        </section>

        <section className="export-copy">
          <p className="export-kicker">SLOW PRESERVATION</p>
          <h1 id="export-title">这本关于你们的画册已经准备好了</h1>
          <p className="export-description">你可以把它保存成 PDF，打印出来，或者在纪念日送给对方。</p>

          <div className="export-actions" aria-label="导出操作">
            <button className="export-action-button" data-action="export-pdf" type="button" onClick={handlePrint}>
              <Icon name="pdf" />
              <span>导出 PDF</span>
            </button>
            <button className="export-action-button" data-action="save-images" type="button" onClick={handleSaveImages}>
              <Icon name="image" />
              <span>保存为图片</span>
            </button>
            <button className="export-back-link" data-action="export-back" type="button" onClick={onBack}>
              <Icon name="arrow-left" />
              <span>返回编辑</span>
            </button>
          </div>
        </section>
      </section>

      <section className="export-print-document" aria-label="可打印画册页面">
        {pages.map((page) => (
          <section className="export-print-page" key={`print-${page.id}`}>
            <EditorBookPage page={page} active={false} />
          </section>
        ))}
      </section>

      <footer className="export-footer">
        <strong>LumiBook</strong>
        <p>© 2024 LumiBook. All memories preserved.</p>
        <nav aria-label="Footer">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#help">Help Center</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </footer>
    </main>
  );
}

function getVisibleSpread(pages: AlbumPage[], selectedIndex: number): AlbumPage[] {
  if (!pages.length) return [];
  const leftIndex = selectedIndex % 2 === 0 ? selectedIndex : selectedIndex - 1;
  return pages.slice(Math.max(leftIndex, 0), Math.max(leftIndex, 0) + 2);
}

function MiniAlbumPage({ page }: { page: AlbumPage }) {
  const firstPhoto = page.photos[0];
  return (
    <span className={`mini-page mini-layout-${page.layout}`} aria-hidden="true">
      <span className="mini-photo">{firstPhoto ? <img src={firstPhoto.url} alt="" /> : null}</span>
      <span className="mini-lines">
        <i />
        <i />
        <i />
      </span>
    </span>
  );
}

function EditorBookPage({ page, active }: { page: AlbumPage; active: boolean }) {
  const visibleText = page.text || page.caption;
  return (
    <article className={`editor-book-page layout-${page.layout}${active ? " is-active" : ""}`}>
      <div className="editor-photo-layout">
        {page.photos.slice(0, 4).map((photo, index) => (
          <figure className={`editor-photo editor-photo-${index + 1}`} key={`${page.id}-${photo.id}`}>
            <img src={photo.url} alt={photo.name} />
          </figure>
        ))}
      </div>

      <div className="editor-page-copy">
        {page.title ? <h3 data-preview-title={active ? true : undefined}>{page.title}</h3> : null}
        {visibleText ? <p data-preview-text={active ? true : undefined}>{visibleText}</p> : null}
      </div>

      <footer>{String(page.number).padStart(2, "0")}</footer>
    </article>
  );
}

function createAlbumPhotos(photos: PreviewPhoto[]): PhotoAsset[] {
  return photos
    .filter((photo) => photo.url)
    .map((photo, index) => ({
      id: photo.id,
      name: photo.name,
      url: photo.url ?? "",
      size: 0,
      width: index % 2 === 0 ? 1200 : 900,
      height: index % 2 === 0 ? 800 : 1200,
      orientation: index % 2 === 0 ? "horizontal" : "vertical"
    }));
}

function mapStyleId(styleId: StyleId): AlbumStyleId {
  if (styleId === "film-diary") return "travel-notes";
  if (styleId === "retro-love-letter") return "exhibition-catalog";
  return "paper-gallery";
}

function createProjectBrief(briefInfo: BriefInfo): ProjectBrief {
  return {
    title: briefInfo.recipient ? `${briefInfo.recipient}的 LumiBook` : "我们的 LumiBook",
    date: briefInfo.memoryDate || "某个值得记住的时间",
    place: "这些照片里",
    occasion: "一本准备送出的纪念画册",
    mood: briefInfo.dedication || "温柔、安静、像一份认真准备的礼物"
  };
}

function StyleCard(props: { option: StyleOption; selected: boolean; onSelect: () => void }) {
  const { option, selected } = props;

  return (
    <button
      className={`style-card style-card-${option.id}${selected ? " is-selected" : ""}`}
      type="button"
      aria-pressed={selected}
      data-style-card
      onClick={props.onSelect}
    >
      <div className="style-preview" aria-hidden="true">
        {option.id === "film-diary" && <span className="film-spine" />}
        {option.id === "retro-love-letter" && <span className="letter-frame" />}
        <img src={option.image} alt="" />
        {option.id === "film-diary" && <em>1998</em>}
        {option.id === "minimalist-magazine" && (
          <span className="magazine-lines">
            <i />
            <i />
          </span>
        )}
        {option.id === "retro-love-letter" && <strong>Dearest...</strong>}
      </div>

      <span className="style-title-row">
        <i aria-hidden="true" />
        <span>{option.title}</span>
      </span>
      <span className="style-subtitle">{option.subtitle}</span>
      <span className="style-description">{option.description}</span>
    </button>
  );
}

function AppFooter({ variant }: { variant: "home" | "upload" | "style" }) {
  return (
    <footer className={variant === "home" ? "home-footer" : variant === "style" ? "style-footer" : "upload-footer"}>
      <button className="footer-brand brand-button" type="button">
        LumiBook
      </button>
      <nav aria-label="Footer">
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms of Service</a>
        <a href="#help">Help Center</a>
        <a href="#contact">Contact Us</a>
      </nav>
      <p>© 2024 LumiBook. All memories preserved.</p>
    </footer>
  );
}

function Icon({ name }: { name: string }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true
  };

  if (name === "grid") {
    return (
      <svg {...common}>
        <path d="M4 4h6v6H4V4Z" />
        <path d="M14 4h6v6h-6V4Z" />
        <path d="M4 14h6v6H4v-6Z" />
        <path d="M14 14h6v6h-6v-6Z" />
      </svg>
    );
  }

  if (name === "layouts") {
    return (
      <svg {...common}>
        <path d="M4 5h16v14H4V5Z" />
        <path d="M9 5v14" />
        <path d="M9 11h11" />
      </svg>
    );
  }

  if (name === "palette") {
    return (
      <svg {...common}>
        <path d="M12 4a8 8 0 0 0 0 16h1.1a1.8 1.8 0 0 0 1.3-3l-.3-.4a1.5 1.5 0 0 1 1.1-2.5H17a3 3 0 0 0 3-3C20 7.2 16.4 4 12 4Z" />
        <path d="M7.5 11h.1M9.2 7.8h.1M13 7.1h.1M16.1 9.2h.1" />
      </svg>
    );
  }

  if (name === "text" || name === "title") {
    return (
      <svg {...common}>
        <path d="M5 6h14" />
        <path d="M12 6v12" />
        <path d="M9 18h6" />
      </svg>
    );
  }

  if (name === "edit-text") {
    return (
      <svg {...common}>
        <path d="M5 6h10" />
        <path d="M5 11h8" />
        <path d="M5 16h5" />
        <path d="m14 18 4.8-4.8a1.7 1.7 0 0 0-2.4-2.4L11.6 15.6 11 19l3-.6Z" />
      </svg>
    );
  }

  if (name === "magic") {
    return (
      <svg {...common}>
        <path d="m5 19 10-10" />
        <path d="m13 7 4 4" />
        <path d="M6.5 5.5 7.2 7l1.3.6-1.3.6-.7 1.3-.6-1.3-1.4-.6 1.4-.6.6-1.5Z" />
        <path d="m17.5 14.5.8 1.8 1.7.7-1.7.7-.8 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
      </svg>
    );
  }

  if (name === "filters") {
    return (
      <svg {...common}>
        <path d="M4 7h16" />
        <path d="M4 17h16" />
        <path d="M8 4v6" />
        <path d="M16 14v6" />
      </svg>
    );
  }

  if (name === "plus") {
    return (
      <svg {...common}>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </svg>
    );
  }

  if (name === "chevron-left") {
    return (
      <svg {...common}>
        <path d="m15 6-6 6 6 6" />
      </svg>
    );
  }

  if (name === "chevron-right") {
    return (
      <svg {...common}>
        <path d="m9 6 6 6-6 6" />
      </svg>
    );
  }

  if (name === "heart") {
    return (
      <svg {...common}>
        <path d="M12 19s-7-4.4-7-9.2A3.8 3.8 0 0 1 11.7 7 3.8 3.8 0 0 1 19 9.8C19 14.6 12 19 12 19Z" />
      </svg>
    );
  }

  if (name === "sparkles") {
    return (
      <svg {...common}>
        <path d="M9.5 4.5 11 8l3.5 1.5L11 11 9.5 14.5 8 11 4.5 9.5 8 8l1.5-3.5Z" />
        <path d="M16.5 10.5 17.6 13l2.4 1-2.4 1-1.1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z" />
        <path d="M15.5 3.5 16.2 5l1.3.6-1.3.6-.7 1.3-.6-1.3-1.4-.6 1.4-.6.6-1.5Z" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg {...common}>
        <path d="M20 6 9 17l-5-5" />
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
      </svg>
    );
  }

  if (name === "pen") {
    return (
      <svg {...common}>
        <path d="m4 20 4.2-1 10.6-10.6a2.1 2.1 0 0 0-3-3L5.2 16 4 20Z" />
        <path d="m14.5 6.5 3 3" />
      </svg>
    );
  }

  if (name === "camera") {
    return (
      <svg {...common}>
        <path d="M5 8h3l1.2-2h5.6L16 8h3v10H5V8Z" />
        <path d="M12 15.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
      </svg>
    );
  }

  if (name === "book") {
    return (
      <svg {...common}>
        <path d="M5 5.5h4.7c1.2 0 2.3.5 2.3 1.7v11c0-1.2-1.1-1.7-2.3-1.7H5v-11Z" />
        <path d="M19 5.5h-4.7c-1.2 0-2.3.5-2.3 1.7v11c0-1.2 1.1-1.7 2.3-1.7H19v-11Z" />
      </svg>
    );
  }

  if (name === "image") {
    return (
      <svg {...common}>
        <path d="M5 6h14v12H5V6Z" />
        <path d="m7.5 15 3.2-3.5 2.1 2.2 1.5-1.6L17 15" />
        <path d="m7 5 2-2h8v3" />
      </svg>
    );
  }

  if (name === "pdf") {
    return (
      <svg {...common}>
        <path d="M7 3.8h7.3L18 7.5v12.7H7V3.8Z" />
        <path d="M14 4v4h4" />
        <path d="M9.2 15.5v-4h1.4a1.2 1.2 0 0 1 0 2.4H9.2" />
        <path d="M12.6 15.5v-4h1.1c1.2 0 2 .8 2 2s-.8 2-2 2h-1.1Z" />
        <path d="M16.6 15.5v-4h2.2" />
        <path d="M16.6 13.3h1.8" />
      </svg>
    );
  }

  if (name === "cloud") {
    return (
      <svg {...common}>
        <path d="M8 17H7a4 4 0 1 1 1.1-7.85A5.5 5.5 0 0 1 18.5 11H19a3 3 0 0 1 0 6h-3" />
        <path d="M12 17V9" />
        <path d="m8.8 12.2 3.2-3.2 3.2 3.2" />
      </svg>
    );
  }

  if (name === "calendar") {
    return (
      <svg {...common}>
        <path d="M7 4v3" />
        <path d="M17 4v3" />
        <path d="M5.5 8.5h13" />
        <path d="M6 6h12v13H6V6Z" />
      </svg>
    );
  }

  if (name === "arrow-left") {
    return (
      <svg {...common}>
        <path d="M19 12H5" />
        <path d="m11 6-6 6 6 6" />
      </svg>
    );
  }

  if (name === "arrow-right") {
    return (
      <svg {...common}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    );
  }

  if (name === "eye") {
    return (
      <svg {...common}>
        <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
        <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
      </svg>
    );
  }

  if (name === "close") {
    return (
      <svg {...common}>
        <path d="m7 7 10 10" />
        <path d="M17 7 7 17" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7.5 10.5h.1M16.4 10.5h.1" />
      <path d="M8.8 14.2c1.8 1.7 4.7 1.7 6.4 0" />
      <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
    </svg>
  );
}

function createPhotoId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `photo-${crypto.randomUUID()}`;
  }

  return `photo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
