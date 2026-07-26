import { Home, LayoutGrid, BookOpen, User } from "lucide-react";
import type { ComponentType, CSSProperties } from "react";
import type { NavItem } from "@/types";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

export const NAV_ITEMS: (NavItem & { Icon: ComponentType<IconProps> })[] = [
  { key: "home", label: "首页", to: "/home", icon: "home", Icon: Home },
  { key: "tasks", label: "任务", to: "/tasks", icon: "tasks", Icon: LayoutGrid },
  { key: "records", label: "记录", to: "/records", icon: "records", Icon: BookOpen },
  { key: "profile", label: "我的", to: "/profile", icon: "profile", Icon: User },
];
