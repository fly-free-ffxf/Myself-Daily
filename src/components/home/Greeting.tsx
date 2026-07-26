import { User } from "lucide-react";
import { USER } from "@/data/mock";

function getGreeting(hour: number): string {
  if (hour >= 5 && hour < 12) return "早上好";
  if (hour >= 12 && hour < 18) return "下午好";
  return "晚上好";
}

function formatDate(d: Date): string {
  const weekNames = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  return `${d.getMonth() + 1}月${d.getDate()}日 ${weekNames[d.getDay()]}`;
}

export default function Greeting() {
  const now = new Date();
  const greeting = getGreeting(now.getHours());
  const dateStr = formatDate(now);

  return (
    <section className="pt-0 pb-3">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-xl font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            {greeting}
          </h1>
          <p
            className="text-sm mt-0.5"
            style={{ color: "var(--color-text-muted)" }}
          >
            {dateStr}
          </p>
        </div>
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full shrink-0"
          style={{
            backgroundColor: "var(--color-brand-subtle)",
            border: "1px solid var(--color-border)",
          }}
        >
          <User
            className="w-5 h-5"
            strokeWidth={1.5}
            style={{ color: "var(--color-text-muted)" }}
          />
        </div>
      </div>
    </section>
  );
}
