"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <h2 className="font-semibold text-slate-700">Dashboard</h2>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 hover:bg-slate-100"
          >
            <LogOut size={16} /> Logout
          </button>
        </header>
        <main className="p-6 max-w-6xl">{children}</main>
      </div>
    </div>
  );
}