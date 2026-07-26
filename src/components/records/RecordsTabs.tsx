import { useDiaryStore } from "@/stores/useDiaryStore";
import type { RecordsTab } from "@/types";

const TABS: { key: RecordsTab; label: string }[] = [
  { key: "diary", label: "日记" },
  { key: "note", label: "笔记" },
];

export default function RecordsTabs() {
  const tab = useDiaryStore((s) => s.tab);
  const setTab = useDiaryStore((s) => s.setTab);

  return (
    <div
      className="flex p-1 mb-3"
      style={{
        backgroundColor: "var(--color-surface-muted)",
        borderRadius: "var(--radius-md)",
      }}
    >
      {TABS.map((t) => {
        const active = tab === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className="flex-1 py-1.5 text-sm font-medium transition-all"
            style={{
              borderRadius: "calc(var(--radius-md) - 4px)",
              backgroundColor: active ? "var(--color-surface)" : "transparent",
              color: active ? "var(--color-text)" : "var(--color-text-muted)",
              boxShadow: active ? "var(--shadow-sm)" : "none",
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
