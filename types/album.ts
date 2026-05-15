export type PhotoOrientation = "horizontal" | "vertical" | "square";

export type PhotoAsset = {
  id: string;
  name: string;
  url: string;
  size: number;
  width: number;
  height: number;
  orientation: PhotoOrientation;
};

export type AlbumStyleId = "paper-gallery" | "exhibition-catalog" | "travel-notes";

export type AlbumStyle = {
  id: AlbumStyleId;
  name: string;
  tone: string;
  description: string;
  accent: string;
};

export type AlbumPageKind = "cover" | "preface" | "photo" | "section" | "text" | "closing" | "back";

export type AlbumLayout =
  | "cover"
  | "text"
  | "single-large"
  | "double-text"
  | "quad-strip"
  | "section"
  | "single-caption"
  | "triple-offset"
  | "wide-footer"
  | "text-blank"
  | "closing"
  | "back";

export type AlbumPage = {
  id: string;
  number: number;
  pageType: AlbumPageKind;
  kind: AlbumPageKind;
  layout: AlbumLayout;
  title: string;
  text: string;
  caption: string;
  imageIds: string[];
  photos: PhotoAsset[];
};

export type ProjectBrief = {
  title: string;
  date: string;
  place: string;
  occasion: string;
  mood: string;
};

export type AlbumSnapshot = {
  pages: AlbumPage[];
  selectedPageId: string | null;
  exportUnlocked: boolean;
};
