import type { ChangeEvent } from "react";
import { PHOTO_MAX, PHOTO_MIN } from "@/lib/mock-album";
import type { PhotoAsset } from "@/types/album";

type UploadStepProps = {
  photos: PhotoAsset[];
  selectedPhotoId: string | null;
  onUpload: (files: File[]) => void;
  onSelectPhoto: (photoId: string) => void;
  onMovePhoto: (direction: "left" | "right") => void;
};

export function UploadStep(props: UploadStepProps) {
  const { photos, selectedPhotoId, onUpload, onSelectPhoto, onMovePhoto } = props;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onUpload(Array.from(event.target.files ?? []));
    event.target.value = "";
  }

  return (
    <section className="panel p-5" aria-labelledby="upload-title">
      <div className="step-label">01 / upload</div>
      <div className="mt-2 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <label className="dropzone" htmlFor="photoInput">
          <input id="photoInput" type="file" accept="image/*" multiple onChange={handleChange} />
          <span className="text-xl font-extrabold">上传图片</span>
          <span className="mt-2 max-w-sm text-sm leading-6 text-[#5f5b53]">
            建议 {PHOTO_MIN}-{PHOTO_MAX} 张。当前只在浏览器本地预览，不上传服务器。
          </span>
        </label>

        <div className="min-w-0">
          <div className="grid grid-cols-3 gap-2">
            <Metric value={`${photos.length} / ${PHOTO_MAX}`} label="已选择" />
            <Metric value="12" label="mock 页数" />
            <Metric value={photos.length >= PHOTO_MIN ? "可生成" : "可预览"} label="状态" />
          </div>

          <div className="mt-4 flex min-h-24 gap-2 overflow-x-auto pb-1" aria-label="照片排序">
            {photos.length ? (
              photos.map((photo, index) => (
                <button
                  className={`photo-thumb ${photo.id === selectedPhotoId ? "selected" : ""}`}
                  key={photo.id}
                  onClick={() => onSelectPhoto(photo.id)}
                  title={photo.name}
                  type="button"
                >
                  <img src={photo.url} alt={`第 ${index + 1} 张照片`} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </button>
              ))
            ) : (
              <p className="self-center text-sm text-[#5f5b53]">选择图片后，这里会出现可排序的缩略图。</p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              className="secondary-btn"
              disabled={!selectedPhotoId}
              onClick={() => onMovePhoto("left")}
              type="button"
            >
              左移照片
            </button>
            <button
              className="secondary-btn"
              disabled={!selectedPhotoId}
              onClick={() => onMovePhoto("right")}
              type="button"
            >
              右移照片
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border border-[#d8d1c4] bg-white/35 p-3">
      <strong className="block text-sm">{value}</strong>
      <span className="mt-1 block text-xs text-[#5f5b53]">{label}</span>
    </div>
  );
}
