import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "./navConfig";
import { USER } from "@/data/mock";

export default function SideNav() {
  return (
    <aside
      className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-60 border-r"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="px-5 pt-6 pb-4">
        <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
          Daily
        </p>
        <p
          className="text-base font-semibold mt-1"
          style={{ color: "var(--color-text)" }}
        >
          {USER.goal}
        </p>
      </div>

      <nav className="flex-1 px-3 py-2" aria-label="主导航">
        {NAV_ITEMS.map(({ key, label, to, Icon }) => (
          <NavLink
            key={key}
            to={to}
            className="flex items-center gap-3 px-3 py-2.5 rounded-md no-underline transition-colors"
            style={{ color: "var(--color-text)" }}
          >
            {({ isActive }) => (
              <>
                <Icon
                  className="w-5 h-5 shrink-0"
                  style={{
                    color: isActive ? "var(--color-primary)" : "var(--color-text-muted)",
                  }}
                />
                <span
                  className="text-sm font-medium"
                  style={{
                    color: isActive ? "var(--color-primary)" : "var(--color-text)",
                  }}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div
        className="m-3 p-3 rounded-md flex items-center gap-3"
        style={{
          backgroundColor: "var(--color-brand-subtle)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
          style={{
            backgroundColor: "var(--color-surface)",
            color: "var(--color-text)",
            border: "1px solid var(--color-border)",
          }}
        >
          {USER.avatarInitial}
        </div>
        <div className="min-w-0">
          <p
            className="text-sm font-medium truncate"
            style={{ color: "var(--color-text)" }}
          >
            {USER.name}
          </p>
          <p
            className="text-xs truncate"
            style={{ color: "var(--color-text-muted)" }}
          >
            {USER.goal}
          </p>
        </div>
      </div>
    </aside>
  );
}
