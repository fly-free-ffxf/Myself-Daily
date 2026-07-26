import { useMemo, useState } from "react";
import { SUGGESTIONS } from "@/data/mock";
import { useTaskStore } from "@/stores/useTaskStore";

export default function SuggestionCard() {
  const [idx, setIdx] = useState(0);
  const acceptSuggestionTask = useTaskStore((s) => s.acceptSuggestionTask);
  const [accepted, setAccepted] = useState(false);

  const suggestion = useMemo(() => SUGGESTIONS[idx % SUGGESTIONS.length], [idx]);

  const handleChange = () => {
    setIdx((i) => (i + 1) % SUGGESTIONS.length);
    setAccepted(false);
  };

  const handleAccept = () => {
    acceptSuggestionTask(suggestion.taskId);
    setAccepted(true);
  };

  return (
    <section className="pb-3">
      <div
        className="p-4"
        style={{
          backgroundColor: "var(--color-brand-subtle)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-brand-border)",
        }}
      >
        <p className="text-sm" style={{ color: "var(--color-text)" }}>
          {accepted ? "已加入今日待办，加油！" : suggestion.text}
        </p>
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-primary-foreground)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            好呀
          </button>
          <button
            type="button"
            onClick={handleChange}
            className="px-4 py-1.5 text-xs font-medium transition-colors"
            style={{
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
              borderRadius: "var(--radius-sm)",
              backgroundColor: "transparent",
            }}
          >
            换一个
          </button>
        </div>
      </div>
    </section>
  );
}
