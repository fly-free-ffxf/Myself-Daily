import { useEffect, useRef, useState } from "react";
import { X, Star, ImagePlus, Trash2, Plus } from "lucide-react";
import { useDiaryStore } from "@/stores/useDiaryStore";
import { MOOD_OPTIONS, PRESET_TAGS, WEATHER_OPTIONS } from "@/data/diary";
import type { DiaryDraft, Mood, TaskCategory, Weather } from "@/types";

const CATEGORIES: TaskCategory[] = ["申论", "行测", "数据", "其他"];

const EMPTY_DRAFT: DiaryDraft = {
  title: "",
  content: "",
  tags: [],
  mood: "neutral",
  weather: "cloudy",
  location: "",
  images: [],
  category: undefined,
  featured: false,
};

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function DiaryEditor() {
  const open = useDiaryStore((s) => s.editorOpen);
  const editingId = useDiaryStore((s) => s.editingId);
  const entries = useDiaryStore((s) => s.entries);
  const closeEditor = useDiaryStore((s) => s.closeEditor);
  const addDiary = useDiaryStore((s) => s.addDiary);
  const updateDiary = useDiaryStore((s) => s.updateDiary);

  const [draft, setDraft] = useState<DiaryDraft>(EMPTY_DRAFT);
  const [customTag, setCustomTag] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 打开/切换编辑目标时同步表单
  useEffect(() => {
    if (!open) return;
    if (editingId) {
      const target = entries.find((e) => e.id === editingId);
      if (target) {
        const { id: _id, createdAt: _c, ...rest } = target;
        setDraft(rest);
        return;
      }
    }
    setDraft(EMPTY_DRAFT);
    setCustomTag("");
  }, [open, editingId, entries]);

  // 关闭时按 Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEditor();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeEditor]);

  if (!open) return null;

  const isEdit = Boolean(editingId);

  const handleSave = () => {
    if (!draft.title.trim() && !draft.content.trim()) {
      closeEditor();
      return;
    }
    const title = draft.title.trim() || "无标题日记";
    const payload: DiaryDraft = { ...draft, title };
    if (isEdit && editingId) {
      updateDiary(editingId, payload);
    } else {
      addDiary(payload);
    }
  };

  const handleImages = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const urls = await Promise.all(
      Array.from(files).slice(0, 6).map(readFileAsDataURL),
    );
    setDraft((d) => ({ ...d, images: [...d.images, ...urls].slice(0, 9) }));
  };

  const removeImage = (idx: number) =>
    setDraft((d) => ({ ...d, images: d.images.filter((_, i) => i !== idx) }));

  const toggleTag = (tag: string) =>
    setDraft((d) => ({
      ...d,
      tags: d.tags.includes(tag)
        ? d.tags.filter((t) => t !== tag)
        : [...d.tags, tag],
    }));

  const addCustomTag = () => {
    const t = customTag.trim();
    if (!t) return;
    if (!draft.tags.includes(t)) {
      setDraft((d) => ({ ...d, tags: [...d.tags, t] }));
    }
    setCustomTag("");
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-end lg:items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={closeEditor}
    >
      <div
        className="w-full lg:max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
          borderTop: "1px solid var(--color-border)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div
          className="sticky top-0 flex items-center justify-between px-4 py-3 z-10"
          style={{
            backgroundColor: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <h2 className="text-base font-semibold" style={{ color: "var(--color-text)" }}>
            {isEdit ? "编辑日记" : "写日记"}
          </h2>
          <button
            type="button"
            onClick={closeEditor}
            className="p-1"
            aria-label="关闭"
          >
            <X
              className="w-5 h-5"
              style={{ color: "var(--color-text-muted)" }}
            />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-4">
          {/* 标题 */}
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="标题（可留空，会自动命名为「无标题日记」）"
            className="w-full text-base font-semibold bg-transparent outline-none"
            style={{ color: "var(--color-text)" }}
          />

          {/* 正文 */}
          <textarea
            value={draft.content}
            onChange={(e) => setDraft({ ...draft, content: e.target.value })}
            placeholder="今天发生了什么？有什么想记录的灵感、复盘或心情……"
            rows={6}
            className="w-full text-sm bg-transparent outline-none resize-none"
            style={{ color: "var(--color-text)" }}
          />

          {/* 图片 */}
          <div>
            <p className="text-xs mb-2" style={{ color: "var(--color-text-muted)" }}>
              图片素材（最多 9 张）
            </p>
            <div className="flex gap-2 flex-wrap">
              {draft.images.map((src, i) => (
                <div
                  key={i}
                  className="relative w-20 h-20 shrink-0"
                  style={{ borderRadius: "var(--radius-sm)", overflow: "hidden" }}
                >
                  <img src={src} alt={`附图 ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
                    aria-label="删除图片"
                  >
                    <Trash2 className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
              {draft.images.length < 9 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-20 h-20 shrink-0 flex flex-col items-center justify-center gap-1"
                  style={{
                    backgroundColor: "var(--color-surface-muted)",
                    borderRadius: "var(--radius-sm)",
                    border: "1px dashed var(--color-border-strong)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  <ImagePlus className="w-5 h-5" />
                  <span className="text-[10px]">添加</span>
                </button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleImages(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          {/* 心情 */}
          <Field label="心情">
            <div className="flex gap-2 flex-wrap">
              {MOOD_OPTIONS.map((m) => {
                const active = draft.mood === m.value;
                return (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setDraft({ ...draft, mood: m.value as Mood })}
                    className="flex items-center gap-1 px-2.5 py-1 text-xs transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--color-primary)"
                        : "var(--color-surface-muted)",
                      color: active
                        ? "var(--color-primary-foreground)"
                        : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <span>{m.emoji}</span>
                    {m.label}
                  </button>
                );
              })}
            </div>
          </Field>

          {/* 天气 */}
          <Field label="天气">
            <div className="flex gap-2 flex-wrap">
              {WEATHER_OPTIONS.map((w) => {
                const active = draft.weather === w.value;
                return (
                  <button
                    key={w.value}
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, weather: w.value as Weather })
                    }
                    className="flex items-center gap-1 px-2.5 py-1 text-xs transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--color-primary)"
                        : "var(--color-surface-muted)",
                      color: active
                        ? "var(--color-primary-foreground)"
                        : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    <span>{w.emoji}</span>
                    {w.label}
                  </button>
                );
              })}
            </div>
          </Field>

          {/* 位置 */}
          <Field label="位置（可选）">
            <input
              type="text"
              value={draft.location ?? ""}
              onChange={(e) =>
                setDraft({ ...draft, location: e.target.value })
              }
              placeholder="如：图书馆三楼"
              className="w-full text-sm px-3 py-2 bg-transparent outline-none"
              style={{
                color: "var(--color-text)",
                backgroundColor: "var(--color-surface-muted)",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-border)",
              }}
            />
          </Field>

          {/* 关联科目 */}
          <Field label="关联科目（可选）">
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setDraft({ ...draft, category: undefined })}
                className="px-2.5 py-1 text-xs transition-colors"
                style={{
                  borderRadius: "var(--radius-sm)",
                  backgroundColor:
                    draft.category === undefined
                      ? "var(--color-primary)"
                      : "var(--color-surface-muted)",
                  color:
                    draft.category === undefined
                      ? "var(--color-primary-foreground)"
                      : "var(--color-text)",
                  border: "1px solid var(--color-border)",
                }}
              >
                不关联
              </button>
              {CATEGORIES.map((c) => {
                const active = draft.category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setDraft({ ...draft, category: c })}
                    className="px-2.5 py-1 text-xs transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--color-primary)"
                        : "var(--color-surface-muted)",
                      color: active
                        ? "var(--color-primary-foreground)"
                        : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </Field>

          {/* 标签 */}
          <Field label="标签（多选，便于日后做自媒体检索）">
            <div className="flex gap-1.5 flex-wrap">
              {PRESET_TAGS.map((tag) => {
                const active = draft.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className="text-xs px-2.5 py-1 transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--color-primary)"
                        : "var(--color-surface-muted)",
                      color: active
                        ? "var(--color-primary-foreground)"
                        : "var(--color-text)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    # {tag}
                  </button>
                );
              })}
              {draft.tags
                .filter((t) => !PRESET_TAGS.includes(t))
                .map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTag(t)}
                    className="text-xs px-2.5 py-1 transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "var(--color-primary)",
                      color: "var(--color-primary-foreground)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    # {t}
                  </button>
                ))}
            </div>
            {/* 自定义标签输入 */}
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomTag();
                  }
                }}
                placeholder="自定义新标签，回车添加"
                className="flex-1 text-xs px-3 py-1.5 bg-transparent outline-none"
                style={{
                  color: "var(--color-text)",
                  backgroundColor: "var(--color-surface-muted)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border)",
                }}
              />
              <button
                type="button"
                onClick={addCustomTag}
                className="flex items-center gap-1 px-3 py-1.5 text-xs"
                style={{
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text)",
                }}
              >
                <Plus className="w-3 h-3" />
                添加
              </button>
            </div>
          </Field>

          {/* 精选 */}
          <button
            type="button"
            onClick={() => setDraft({ ...draft, featured: !draft.featured })}
            className="flex items-center justify-between px-3 py-2.5"
            style={{
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-surface-muted)",
              border: "1px solid var(--color-border)",
            }}
          >
            <span className="flex items-center gap-2 text-sm" style={{ color: "var(--color-text)" }}>
              <Star
                className="w-4 h-4"
                style={{
                  color: draft.featured ? "#f59e0b" : "var(--color-text-muted)",
                  fill: draft.featured ? "#f59e0b" : "none",
                }}
              />
              标记为精选 / 置顶
            </span>
            <span
              className="relative w-10 h-6 rounded-full transition-colors"
              style={{
                backgroundColor: draft.featured
                  ? "var(--color-primary)"
                  : "var(--brand-300)",
              }}
            >
              <span
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                style={{ left: draft.featured ? "1.125rem" : "0.125rem" }}
              />
            </span>
          </button>
        </div>

        {/* 底部操作 */}
        <div
          className="sticky bottom-0 flex gap-2 px-4 py-3"
          style={{
            backgroundColor: "var(--color-surface)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <button
            type="button"
            onClick={closeEditor}
            className="flex-1 py-2.5 text-sm font-medium"
            style={{
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
              backgroundColor: "transparent",
            }}
          >
            取消
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              borderRadius: "var(--radius-sm)",
              backgroundColor: "var(--color-primary)",
              color: "var(--color-primary-foreground)",
            }}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs mb-2" style={{ color: "var(--color-text-muted)" }}>
        {label}
      </p>
      {children}
    </div>
  );
}
