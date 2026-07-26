import { Star, MapPin, Pencil, Trash2 } from "lucide-react";
import type { DiaryEntry } from "@/types";
import { MOOD_OPTIONS, WEATHER_OPTIONS } from "@/data/diary";

interface DiaryCardProps {
  entry: DiaryEntry;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleFeatured: (id: string) => void;
}

function formatDiaryDate(iso: string): string {
  const d = new Date(iso);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${month}月${day}日 ${hh}:${mm}`;
}

export default function DiaryCard({
  entry,
  onEdit,
  onDelete,
  onToggleFeatured,
}: DiaryCardProps) {
  const mood = MOOD_OPTIONS.find((m) => m.value === entry.mood);
  const weather = WEATHER_OPTIONS.find((w) => w.value === entry.weather);

  return (
    <article
      className="p-4"
      style={{
        backgroundColor: "var(--color-surface)",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* 头部：日期 + 精选 */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span
            className="text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            {formatDiaryDate(entry.createdAt)}
          </span>
          {entry.category && (
            <span
              className="text-[10px] px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: "var(--color-surface-muted)",
                color: "var(--color-text-muted)",
              }}
            >
              {entry.category}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => onToggleFeatured(entry.id)}
          className="p-1 transition-transform active:scale-90"
          aria-label={entry.featured ? "取消精选" : "标记精选"}
        >
          <Star
            className="w-4 h-4"
            style={{
              color: entry.featured ? "#f59e0b" : "var(--color-text-muted)",
              fill: entry.featured ? "#f59e0b" : "none",
            }}
          />
        </button>
      </div>

      {/* 标题 */}
      <h3
        className="text-sm font-semibold mb-1.5"
        style={{ color: "var(--color-text)" }}
      >
        {entry.title}
      </h3>

      {/* 心情 / 天气 / 位置 */}
      <div className="flex items-center gap-3 mb-2">
        {mood && (
          <span className="text-xs" title={`心情：${mood.label}`}>
            {mood.emoji}
          </span>
        )}
        {weather && (
          <span
            className="text-xs"
            title={`天气：${weather.label}`}
            style={{ color: "var(--color-text-muted)" }}
          >
            {weather.emoji} {weather.label}
          </span>
        )}
        {entry.location && (
          <span
            className="flex items-center gap-0.5 text-xs truncate"
            style={{ color: "var(--color-text-muted)" }}
          >
            <MapPin className="w-3 h-3" />
            {entry.location}
          </span>
        )}
      </div>

      {/* 正文摘要 */}
      <p
        className="text-sm whitespace-pre-line mb-2"
        style={{
          color: "var(--color-text)",
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {entry.content}
      </p>

      {/* 图片缩略图 */}
      {entry.images.length > 0 && (
        <div className="flex gap-2 mb-2 overflow-x-auto no-scrollbar">
          {entry.images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`日记附图 ${i + 1}`}
              className="w-16 h-16 object-cover rounded shrink-0"
              style={{ border: "1px solid var(--color-border)" }}
            />
          ))}
        </div>
      )}

      {/* 标签 */}
      {entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded"
              style={{
                backgroundColor: "var(--color-brand-subtle)",
                color: "var(--color-text)",
                border: "1px solid var(--color-brand-border)",
              }}
            >
              # {tag}
            </span>
          ))}
        </div>
      )}

      {/* 操作 */}
      <div className="flex gap-2 pt-2 border-t" style={{ borderColor: "var(--color-border)" }}>
        <button
          type="button"
          onClick={() => onEdit(entry.id)}
          className="flex items-center gap-1 text-xs px-2 py-1 transition-colors"
          style={{ color: "var(--color-text-muted)" }}
        >
          <Pencil className="w-3 h-3" />
          编辑
        </button>
        <button
          type="button"
          onClick={() => onDelete(entry.id)}
          className="flex items-center gap-1 text-xs px-2 py-1 transition-colors"
          style={{ color: "var(--danger-700)" }}
        >
          <Trash2 className="w-3 h-3" />
          删除
        </button>
      </div>
    </article>
  );
}
