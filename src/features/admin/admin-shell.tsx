"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Archive,
  ClipboardList,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
  X,
} from "lucide-react";
import { IsayLogo } from "@/features/auth/isay-logo";
import { cn } from "@/lib/utils";
import {
  AdminNotificationsProvider,
  useNotifications,
} from "./notifications-context";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { id: "devices", label: "Devices", href: "/devices", icon: Monitor },
  { id: "teachers", label: "Teachers", href: "/teachers", icon: Users },
  { id: "sign-library", label: "Sign library", href: "#sign-library", icon: FileText },
  { id: "audit-log", label: "Audit log", href: "#audit-log", icon: ClipboardList },
  { id: "archive", label: "Archive", href: "#archive", icon: Archive },
] as const;

function AdminShellFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { openSignOutConfirm } = useNotifications();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f5f6fc] text-[#1c224c] lg:flex-row">
      {/* Compact mobile top bar */}
      <header className="flex items-center justify-between px-4 py-3 lg:hidden">
        <IsayLogo wordmarkClassName="text-[#1c224c]" />
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="admin-nav-list"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#e3e7f7] bg-white text-[#272f5f] transition-colors hover:bg-[#f0f2fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
        >
          {mobileOpen ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Primary Sidebar Rail (Bigger 268px default + Collapsible 80px rail) */}
      <aside
        className={cn(
          "isay-dash-sidebar w-full shrink-0 flex-col justify-between px-4 pb-5 transition-[width] duration-200 ease-out lg:flex lg:py-7",
          collapsed
            ? "lg:w-[84px] lg:px-3"
            : "lg:w-[268px] lg:pr-3.5 lg:pl-5",
          mobileOpen ? "flex" : "hidden"
        )}
      >
        <div>
          {/* Desktop Brand + Sidebar Toggle Menu Button */}
          <div
            className={cn(
              "mb-8 hidden lg:flex lg:items-center",
              collapsed ? "flex-col gap-3" : "justify-between px-2"
            )}
          >
            <Link
              href="/dashboard"
              aria-label="I-SAY Dashboard"
              className="inline-flex items-center"
            >
              <IsayLogo
                wordmarkClassName="text-[#1c224c]"
                iconOnly={collapsed}
              />
            </Link>

            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-expanded={!collapsed}
              aria-controls="admin-nav-list"
              aria-label={collapsed ? "Expand sidebar menu" : "Collapse sidebar menu"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-transparent text-[#5a638c] transition-colors hover:border-[#e2e6f7] hover:bg-white hover:text-[#1c224c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
            >
              {collapsed ? (
                <PanelLeftOpen className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <PanelLeftClose className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
              )}
            </button>
          </div>

          <nav aria-label="Primary">
            <ul id="admin-nav-list" className="space-y-1.5">
              {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
                const isRealRoute = !href.startsWith("#");
                const isActive = isRealRoute && pathname === href;

                const itemClass = cn(
                  "group flex items-center rounded-xl text-[14.5px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
                  collapsed
                    ? "justify-center px-2.5 py-3"
                    : "gap-3.5 px-4 py-3",
                  isActive
                    ? "border border-[#e2e6fb] bg-white font-semibold text-[#4c59e8] shadow-[0_6px_16px_-6px_rgba(76,89,232,0.22),inset_0_-2px_0_0_rgba(124,136,247,0.35)]"
                    : "border border-transparent text-[#2d3566] hover:bg-white/70 hover:text-[#1c224c]"
                );

                const iconClass = cn(
                  "size-[19px] shrink-0 transition-colors",
                  isActive
                    ? "text-[#4c59e8]"
                    : "text-[#47507d] group-hover:text-[#1c224c]"
                );

                return (
                  <li key={id}>
                    {isRealRoute ? (
                      <Link
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        title={collapsed ? label : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={itemClass}
                      >
                        <Icon
                          className={iconClass}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        {!collapsed && <span className="truncate">{label}</span>}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        title={collapsed ? label : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          setMobileOpen(false);
                        }}
                        className={itemClass}
                      >
                        <Icon
                          className={iconClass}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        {!collapsed && <span className="truncate">{label}</span>}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-6 pt-4 lg:mt-auto">
          <button
            type="button"
            title={collapsed ? "Sign out" : undefined}
            aria-label={collapsed ? "Sign out" : undefined}
            onClick={() => {
              setMobileOpen(false);
              openSignOutConfirm();
            }}
            className={cn(
              "flex w-full cursor-pointer items-center rounded-xl text-[14.5px] font-medium text-[#2d3566] transition-colors hover:bg-white/70 hover:text-[#d9483b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
              collapsed ? "justify-center px-2.5 py-3" : "gap-3.5 px-4 py-3"
            )}
          >
            <LogOut
              className="size-[19px] shrink-0 text-[#47507d]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Floating Rounded White Content Surface */}
      <div className="flex flex-1 p-3 pt-0 sm:p-4 sm:pt-0 lg:py-4 lg:pr-4 lg:pl-2">
        <main className="isay-dash-sheet flex-1 rounded-[24px] border border-[#e8ebf7] bg-white px-6 py-7 shadow-[0_2px_12px_-6px_rgba(28,34,76,0.06)] sm:px-9 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <AdminNotificationsProvider>
      <AdminShellFrame>{children}</AdminShellFrame>
    </AdminNotificationsProvider>
  );
}
