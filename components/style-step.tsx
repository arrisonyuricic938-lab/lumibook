import { albumStyles } from "@/lib/mock-album";
import type { CSSProperties } from "react";
import type { AlbumStyleId, ProjectBrief } from "@/types/album";

type StyleStepProps = {
  selectedStyleId: AlbumStyleId;
  project: ProjectBrief;
  onSelectStyle: (styleId: AlbumStyleId) => void;
  onProjectChange: (field: keyof ProjectBrief, value: string) => void;
};

export function StyleStep(props: StyleStepProps) {
  const { selectedStyleId, project, onSelectStyle, onProjectChange } = props;

  return (
    <section className="panel p-5" aria-labelledby="style-title">
      <div className="step-label">02 / style</div>
      <div className="mt-2 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <h2 id="style-title" className="section-heading">
            选择风格
          </h2>
          <div className="mt-4 grid gap-3">
            {albumStyles.map((style) => (
              <button
                className={`style-option ${style.id === selectedStyleId ? "selected" : ""}`}
                key={style.id}
                onClick={() => onSelectStyle(style.id)}
                style={{ "--style-accent": style.accent } as CSSProperties & Record<"--style-accent", string>}
                type="button"
              >
                <span>
                  <strong>{style.name}</strong>
                  <small>{style.tone}</small>
                </span>
                <em>{style.description}</em>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <h3 className="text-sm font-semibold text-[#5f5b53]">生成设定</h3>
          <Field label="画册标题" value={project.title} onChange={(value) => onProjectChange("title", value)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="日期" value={project.date} onChange={(value) => onProjectChange("date", value)} />
            <Field label="地点" value={project.place} onChange={(value) => onProjectChange("place", value)} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="用途" value={project.occasion} onChange={(value) => onProjectChange("occasion", value)} />
            <Field label="语气" value={project.mood} onChange={(value) => onProjectChange("mood", value)} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Field(props: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="field">
      <span>{props.label}</span>
      <input value={props.value} onChange={(event) => props.onChange(event.target.value)} />
    </label>
  );
}
