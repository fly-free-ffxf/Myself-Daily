import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "./navConfig";

export default function BottomNav() {
  return (
    <nav
      role="navigation"
      aria-label="主导航"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-[1000] flex items-center justify-around h-14 bg-surface border-t"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        borderColor: "var(--color-border)",
        userSelect: "none",
      }}
    >
      {NAV_ITEMS.map(({ key, label, to, Icon }) => (
        <NavLink
          key={key}
          to={to}
          className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full no-underline transition-colors"
        >
          {({ isActive }) => (
            <span
              className="flex flex-col items-center gap-0.5"
              style={{
                color: isActive
                  ? "var(--color-primary)"
                  : "var(--color-text-muted)",
              }}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[10px] leading-none whitespace-nowrap">
                {label}
              </span>
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
