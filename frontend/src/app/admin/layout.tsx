"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderGit2,
  MessageCircle,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: FolderGit2 },
  { label: "Chat Inbox", href: "/admin/chat", icon: MessageCircle },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

type AdminUser = { name: string; email: string };

function subscribeToAdminUser(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("admin-user-change", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("admin-user-change", onStoreChange);
  };
}

function getAdminUserSnapshot() {
  return localStorage.getItem("admin_user");
}

function parseAdminUser(userData: string | null): AdminUser | null {
  if (!userData) return null;

  try {
    const user: unknown = JSON.parse(userData);
    if (
      typeof user === "object" &&
      user !== null &&
      "name" in user &&
      typeof user.name === "string" &&
      "email" in user &&
      typeof user.email === "string"
    ) {
      return { name: user.name, email: user.email };
    }
    console.error("Stored admin user data has an invalid shape.");
  } catch (error) {
    console.error("Failed to parse stored admin user data:", error);
  }

  return null;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const userData = useSyncExternalStore(
    subscribeToAdminUser,
    getAdminUserSnapshot,
    () => null
  );
  const user = useMemo(() => parseAdminUser(userData), [userData]);

  useEffect(() => {
    if (pathname !== "/admin/login" && !localStorage.getItem("admin_token")) {
      router.replace("/admin/login");
    }
  }, [pathname, router]);

  function handleLogout() {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    window.dispatchEvent(new Event("admin-user-change"));
    router.push("/admin/login");
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#4B071F] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-[#D77A96]" />
            <span className="text-sm font-bold">Admin Panel</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X size={18} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#A52D50] text-white"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          {user && (
            <div className="mb-3 px-2">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-white/50 truncate">{user.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#351525]/[0.08] bg-white px-6">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
            <Menu size={20} />
          </button>
          <h2 className="text-lg font-bold text-[#351525]">
            {adminNav.find((n) => n.href === pathname)?.label || "Dashboard"}
          </h2>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs text-[#351525]/50">Online</span>
          </div>
        </header>

        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
