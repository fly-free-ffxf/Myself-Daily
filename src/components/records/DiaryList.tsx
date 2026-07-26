import { useMemo } from "react";
import { Plus, BookOpen } from "lucide-react";
import { useDiaryStore } from "@/stores/useDiaryStore";
import { PRESET_TAGS } from "@/data/diary";
import DiaryCard from "./DiaryCard";

export default function DiaryList() {
  const entries = useDiaryStore((s) => s.entries);
  const activeTag = useDiaryStore((s) => s.activeTag);
  const setActiveTag = useDiaryStore((s) => s.setActiveTag);
  const openEditor = useDiaryStore((s) => s.openEditor);
  const deleteDiary = useDiaryStore((s) => s.deleteDiary);
  const toggleFeatured = useDiaryStore((s) => s.toggleFeatured);

  /** 全部标签（预设 + 日记中实际使用过的） */
  const allTags = useMemo(() => {
    const used = new Set<string>();
    entries.forEach((e) => e.tags.forEach((t) => used.add(t)));
    const merged = Array.from(new Set([...PRESET_TAGS, ...used]));
    return merged;
  }, [entries]);

  /** 已使用标签的计数 */
  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    entries.forEach((e) =>
      e.tags.forEach((t) => {
        counts[t] = (counts[t] ?? 0) + 1;
      }),
    );
    return counts;
  }, [entries]);

  const filtered = useMemo(() => {
    const list = activeTag
      ? entries.filter((e) => e.tags.includes(activeTag))
      : entries;
    return [...list].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return (
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    });
  }, [entries, activeTag]);

  const featuredCount = entries.filter((e) => e.featured).length;

  return (
    <section className="pb-6">
      {/* 顶部统计 + 写日记按钮 */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            共 {entries.length} 篇 · 精选 {featuredCount} 篇
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor()}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-primary-foreground)",
            borderRadius: "var(--radius-sm)",
          }}
        >
          <Plus className="w-3.5 h-3.5" />
          写日记
        </button>
      </div>

      {/* 标签筛选 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-3 -mx-1 px-1">
        <button
          type="button"
          onClick={() => setActiveTag(null)}
          className="shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors"
          style={{
            backgroundColor:
              activeTag === null
                ? "var(--color-primary)"
                : "var(--color-surface)",
            color:
              activeTag === null
                ? "var(--color-primary-foreground)"
                : "var(--color-text-muted)",
            border: "1px solid var(--color-border)",
          }}
        >
          全部
        </button>
        {allTags.map((tag) => {
          const active = activeTag === tag;
          const count = tagCounts[tag] ?? 0;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className="shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--color-primary)"
                  : "var(--color-surface)",
                color: active
                  ? "var(--color-primary-foreground)"
                  : "var(--color-text-muted)",
                border: "1px solid var(--color-border)",
              }}
            >
              # {tag}
              {count > 0 && (
                <span className="ml-1 opacity-70">{count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* 日记列表 */}
      {filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((entry) => (
            <DiaryCard
              key={entry.id}
              entry={entry}
              onEdit={(id) => openEditor(id)}
              onDelete={deleteDiary}
              onToggleFeatured={toggleFeatured}
            />
          ))}
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center py-12 text-center"
          style={{
            backgroundColor: "var(--color-surface)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-border)",
          }}
        >
          <BookOpen
            className="w-8 h-8 mb-2"
            style={{ color: "var(--color-text-muted)" }}
          />
          <p
            className="text-sm font-medium mb-1"
            style={{ color: "var(--color-text)" }}
          >
            {activeTag ? `暂无「${activeTag}」标签的日记` : "还没有日记"}
          </p>
          <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            {activeTag
              ? "换个标签看看，或写一篇新的"
              : "开始记录今天的备考与生活吧"}
          </p>
        </div>
      )}
    </section>
  );
}
