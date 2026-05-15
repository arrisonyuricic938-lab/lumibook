import type { AlbumPage, AlbumStyle, AlbumStyleId, PhotoAsset, ProjectBrief } from "@/types/album";

export const PHOTO_MIN = 6;
export const PHOTO_MAX = 18;
export const PAGE_COUNT = 12;

export const defaultProject: ProjectBrief = {
  title: "我们的 LumiBook",
  date: "2026 春天",
  place: "某个一起经过的地方",
  occasion: "周年纪念",
  mood: "安静、认真、不土味情话"
};

export const albumStyles: AlbumStyle[] = [
  {
    id: "paper-gallery",
    name: "纸感留白",
    tone: "克制、安静、像摄影书",
    description: "继承当前原型的米白纸张、深色展示背景和大留白排版。",
    accent: "#314331"
  },
  {
    id: "exhibition-catalog",
    name: "展览图录",
    tone: "冷静、秩序、低饱和",
    description: "更像小型展览册，文字更短，页眉页脚更理性。",
    accent: "#36414a"
  },
  {
    id: "travel-notes",
    name: "旅行手记",
    tone: "轻松、明亮、不过度装饰",
    description: "保留纸面质感，让照片像一次旅途结束后的整理。",
    accent: "#7b6043"
  }
];

const pageBlueprints: Pick<AlbumPage, "kind" | "layout">[] = [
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

export function getStyle(styleId: AlbumStyleId): AlbumStyle {
  return albumStyles.find((style) => style.id === styleId) ?? albumStyles[0];
}

export function generateMockAlbum(input: {
  photos: PhotoAsset[];
  styleId: AlbumStyleId;
  project: ProjectBrief;
}): AlbumPage[] {
  const photos = input.photos.slice(0, PHOTO_MAX);
  const style = getStyle(input.styleId);

  return pageBlueprints.map((blueprint, index) =>
    buildPage({
      blueprint,
      index,
      photos,
      project: input.project,
      style
    })
  );
}

function buildPage(input: {
  blueprint: Pick<AlbumPage, "kind" | "layout">;
  index: number;
  photos: PhotoAsset[];
  project: ProjectBrief;
  style: AlbumStyle;
}): AlbumPage {
  const { blueprint, index, photos, project, style } = input;
  const pageNumber = index + 1;
  const photoGroups: Record<number, PhotoAsset[]> = {
    2: photos.slice(0, 1),
    3: photos.slice(1, 3),
    4: photos.slice(3, 7),
    6: photos.slice(7, 8),
    7: photos.slice(8, 11),
    8: photos.slice(11, 12)
  };
  const pagePhotos = photoGroups[index] ?? [];

  const base: AlbumPage = {
    id: `page-${pageNumber}`,
    number: pageNumber,
    pageType: blueprint.kind,
    kind: blueprint.kind,
    layout: blueprint.layout,
    title: "",
    text: "",
    caption: "",
    imageIds: pagePhotos.map((photo) => photo.id),
    photos: pagePhotos
  };

  if (blueprint.layout === "cover") {
    return {
      ...base,
      title: project.title,
      text: `${project.date}\n${project.place}`,
      caption: style.name
    };
  }

  if (blueprint.layout === "text") {
    return {
      ...base,
      title: "写在前面",
      text: `这本画册先用 mock AI 整理照片和文案。它不上传图片，也不调用真实接口，只把 ${project.place} 的一段时间排成更像纸面的样子。`,
      caption: style.tone
    };
  }

  if (blueprint.layout === "section") {
    return {
      ...base,
      title: project.occasion,
      text: style.id === "travel-notes"
        ? "路上那些没有被特别安排的画面，后来反而更适合被放进画册。"
        : "不是每张照片都需要解释。它们只需要被放在合适的距离里，慢慢显出那段时间的形状。",
      caption: style.name
    };
  }

  if (blueprint.layout === "text-blank") {
    return {
      ...base,
      title: "留给空白",
      text: `空出来的地方，留给以后再翻到这里的人。${project.mood}，这是这本画册的语气。`,
      caption: project.date
    };
  }

  if (blueprint.layout === "closing") {
    return {
      ...base,
      title: "回到那天",
      text: `${project.date} 的 ${project.place} 被整理成 ${PAGE_COUNT} 页。剩下没有写完的部分，就留在照片之间。`,
      caption: "mock generated album"
    };
  }

  if (blueprint.layout === "back") {
    return {
      ...base,
      title: project.date,
      text: `${project.place}\n${project.title}`,
      caption: style.tone
    };
  }

  return {
    ...base,
    title: index === 3 ? "彼此在场" : "",
    text: index === 3 ? `在 ${project.place}，一些瞬间被照片轻轻留住。` : "",
    caption: generatePageCaption(project, style, index)
  };
}

function generatePageCaption(project: ProjectBrief, style: AlbumStyle, index: number): string {
  const catalogLines = [
    `${project.place}，一段可以被安静观看的时间。`,
    `${project.mood}。这几个词决定了这本画册的留白。`,
    `照片不负责证明什么，只负责把 ${project.occasion} 放回纸面。`,
    `画面之间保持距离，记忆才有呼吸。`,
    `这是一版 mock 生成结果，未来会由 OpenAI 接管文案和排序。`
  ];

  const travelLines = [
    `${project.place} 的路、天气和停顿，被整理成一页。`,
    `不是攻略，也不是流水账，只保留当时看见的东西。`,
    `${project.date} 的照片，被放进轻一点的版式里。`,
    `有些画面不用写满，留一点给后来再想。`,
    `这一页先由 mock AI 生成，之后可以替换成真实模型。`
  ];

  const lines = style.id === "travel-notes" ? travelLines : catalogLines;
  return lines[index % lines.length];
}

export function createPhotoId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `photo-${crypto.randomUUID()}`;
  }
  return `photo-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
