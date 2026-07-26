import type { ReactNode } from "react";
import BottomNav from "./BottomNav";
import SideNav from "./SideNav";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen">
      <SideNav />
      <main className="lg:ml-60">
        <div className="mx-auto w-full max-w-2xl px-5 pt-6 pb-28 lg:pb-12">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
