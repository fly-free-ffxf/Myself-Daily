import { Bell, Image, Info, Moon, Sun, ChevronRight } from "lucide-react";
import type { ComponentType } from "react";
import { useThemeStore } from "@/stores/useThemeStore";

interface SettingItem {
  key: string;
  label: string;
  desc?: string;
  Icon: ComponentType<{ className?: string }>;
  trailing?: "toggle" | "arrow";
}

const ITEMS: SettingItem[] = [
  { key: "theme", label: "深色模式", desc: "切换亮色/暗色主题", Icon: Moon, trailing: "toggle" },
  { key: "notify", label: "通知设置", desc: "学习提醒与打卡提示", Icon: Bell, trailing: "arrow" },
  { key: "schedule", label: "课表上传", desc: "每周拍照上传课表", Icon: Image, trailing: "arrow" },
  { key: "about", label: "关于", desc: "版本与说明", Icon: Info, trailing: "arrow" },
];

export default function SettingsList() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  return (
    <section className="pb-6">
      <h2
        className="text-sm font-semibold mb-3"
        style={{ color: "var(--color-text)" }}
      >
        设置
      </h2>
      <div
        className="overflow-hidden"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
        }}
      >
        {ITEMS.map((item, idx) => {
          const isDark = theme === "dark";
          const Icon = isDark && item.key === "theme" ? Sun : item.Icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={item.trailing === "toggle" ? toggleTheme : undefined}
              className="flex items-center gap-3 px-4 py-3 w-full text-left"
              style={{
                borderBottom:
                  idx < ITEMS.length - 1
                    ? "1px solid var(--color-border)"
                    : "none",
              }}
            >
              <Icon
                className="w-5 h-5 shrink-0"
                style={{ color: "var(--color-text-muted)" }}
              />
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--color-text)" }}
                >
                  {item.label}
                </p>
                {item.desc && (
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {item.desc}
                  </p>
                )}
              </div>
              {item.trailing === "toggle" ? (
                <span
                  className="relative w-10 h-6 rounded-full transition-colors shrink-0"
                  style={{
                    backgroundColor: isDark
                      ? "var(--color-primary)"
                      : "var(--brand-300)",
                  }}
                >
                  <span
                    className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                    style={{ left: isDark ? "1.125rem" : "0.125rem" }}
                  />
                </span>
              ) : (
                <ChevronRight
                  className="w-4 h-4 shrink-0"
                  style={{ color: "var(--color-text-muted)" }}
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
