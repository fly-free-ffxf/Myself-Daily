import { USER } from "@/data/mock";

export default function ProfileHeader() {
  return (
    <section className="pb-3">
      <div
        className="p-4 flex items-center gap-4"
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-semibold shrink-0"
          style={{
            backgroundColor: "var(--color-brand-subtle)",
            color: "var(--color-text)",
            border: "1px solid var(--color-border)",
          }}
        >
          {USER.avatarInitial}
        </div>
        <div className="min-w-0">
          <h1
            className="text-lg font-semibold"
            style={{ color: "var(--color-text)" }}
          >
            {USER.name}
          </h1>
          <p
            className="text-sm mt-0.5"
            style={{ color: "var(--color-text-muted)" }}
          >
            {USER.goal}
          </p>
        </div>
      </div>
    </section>
  );
}
