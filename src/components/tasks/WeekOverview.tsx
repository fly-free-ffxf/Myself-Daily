import { useTaskStore } from "@/stores/useTaskStore";

function formatHours(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h${m}m`;
}

export default function WeekOverview() {
  const tasks = useTaskStore((s) => s.tasks);

  const totalMin = tasks.reduce((sum, t) => sum + t.durationMin, 0);
  const doneMin = tasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + t.durationMin, 0);
  const percent = totalMin === 0 ? 0 : Math.round((doneMin / totalMin) * 100);

  return (
    <section className="pb-3">
      <div
        className="p-4"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="flex items-center justify-between mb-1">
          <h2
            className="text-sm font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            本周任务总览
          </h2>
          <span
            className="text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            固定周任务总量
          </span>
        </div>
        <p className="text-xs mb-3" style={{ color: "var(--color-text-muted)" }}>
          已完成 {formatHours(doneMin)} / 共 {formatHours(totalMin)}
        </p>
        <div
          className="w-full rounded-full overflow-hidden"
          style={{ height: 8, backgroundColor: "var(--color-surface-muted)" }}
        >
          <div
            className="rounded-full transition-all duration-300"
            style={{
              width: `${percent}%`,
              height: 8,
              backgroundColor: "var(--color-primary)",
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            完成度
          </span>
          <span
            className="text-xs font-medium"
            style={{ color: "var(--color-text)" }}
          >
            {percent}%
          </span>
        </div>
      </div>
    </section>
  );
}
