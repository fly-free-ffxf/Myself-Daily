import { useTaskStore } from "@/stores/useTaskStore";
import { WEEK_DAYS } from "@/data/mock";

function intensityColor(minutes: number): string {
  if (minutes === 0) return "var(--brand-100)";
  if (minutes < 60) return "var(--brand-200)";
  if (minutes < 120) return "var(--brand-300)";
  if (minutes < 180) return "var(--brand-500)";
  return "var(--brand-700)";
}

function formatHours(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h${m}m`;
}

export default function CheckinCalendar() {
  const tasks = useTaskStore((s) => s.tasks);
  const today = useTaskStore((s) => s.today);

  /** 每天已完成任务的总时长 */
  const byDay = WEEK_DAYS.map((day) => {
    const minutes = tasks
      .filter((t) => t.day === day && t.completed)
      .reduce((sum, t) => sum + t.durationMin, 0);
    return { day, minutes, isToday: day === today };
  });

  const totalMin = byDay.reduce((s, d) => s + d.minutes, 0);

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
        <div className="flex items-center justify-between mb-3">
          <h2
            className="text-sm font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            本周打卡
          </h2>
          <span className="text-xs" style={{ color: "var(--color-text-muted)" }}>
            共 {formatHours(totalMin)}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {byDay.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-1">
              <span
                className="text-[10px]"
                style={{
                  color: d.isToday
                    ? "var(--color-primary)"
                    : "var(--color-text-muted)",
                  fontWeight: d.isToday ? 600 : 400,
                }}
              >
                {d.day.replace("周", "")}
              </span>
              <div
                title={`${d.day} · ${formatHours(d.minutes)}`}
                className="aspect-square w-full rounded"
                style={{
                  backgroundColor: intensityColor(d.minutes),
                  border: d.isToday
                    ? "2px solid var(--color-primary)"
                    : "1px solid var(--color-border)",
                }}
              />
            </div>
          ))}
        </div>

        <div
          className="flex items-center justify-end gap-1.5 mt-3 text-[10px]"
          style={{ color: "var(--color-text-muted)" }}
        >
          <span>少</span>
          {["var(--brand-100)", "var(--brand-200)", "var(--brand-300)", "var(--brand-500)", "var(--brand-700)"].map(
            (c) => (
              <span
                key={c}
                className="w-2.5 h-2.5 rounded"
                style={{ backgroundColor: c }}
              />
            ),
          )}
          <span>多</span>
        </div>
      </div>
    </section>
  );
}
