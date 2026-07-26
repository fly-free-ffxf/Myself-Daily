import { useTaskStore } from "@/stores/useTaskStore";
import { WEEK_DAYS } from "@/data/mock";

const COLORS: Record<string, string> = {
  申论: "var(--brand-700)",
  行测: "var(--brand-500)",
  数据: "var(--brand-400)",
  其他: "var(--brand-300)",
};

function formatHours(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h${m}m`;
}

export default function StudyStats() {
  const tasks = useTaskStore((s) => s.tasks);

  /** 按科目统计已完成任务的时长 */
  const byCategory: Record<string, number> = {};
  tasks
    .filter((t) => t.completed)
    .forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] ?? 0) + t.durationMin;
    });

  const entries = Object.entries(byCategory);
  const total = entries.reduce((s, [, m]) => s + m, 0);

  return (
    <section className="pb-6">
      <div
        className="p-4"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <h2
            className="text-sm font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            本周科目分布
          </h2>
          <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            已学 {formatHours(total)}
          </span>
        </div>
        {entries.length > 0 ? (
          <div className="flex flex-col gap-2.5">
            {entries.map(([cat, min]) => {
              const pct = total === 0 ? 0 : Math.round((min / total) * 100);
              return (
                <div key={cat}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs" style={{ color: "var(--color-text)" }}>
                      {cat}
                    </span>
                    <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {formatHours(min)} · {pct}%
                    </span>
                  </div>
                  <div
                    className="w-full rounded-full overflow-hidden"
                    style={{ height: 6, backgroundColor: "var(--color-surface-muted)" }}
                  >
                    <div
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        height: 6,
                        backgroundColor: COLORS[cat] ?? "var(--brand-500)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="py-4 text-center text-xs" style={{ color: "var(--color-text-muted)" }}>
            完成任务后这里会显示科目分布
          </p>
        )}
        <p className="text-[10px] mt-3" style={{ color: "var(--color-text-muted)" }}>
          统计基于本周已完成任务，{WEEK_DAYS.join(" ")}
        </p>
      </div>
    </section>
  );
}
