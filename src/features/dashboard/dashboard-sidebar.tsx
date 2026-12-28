"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Archive,
  ClipboardList,
  FileText,
  LayoutGrid,
  LogOut,
  Menu,
  Monitor,
  Users,
  X,
} from "lucide-react";
import { IsayLogo } from "@/features/auth/isay-logo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { id: "devices", label: "Devices", href: "#devices", icon: Monitor },
  { id: "teachers", label: "Teachers", href: "#teachers", icon: Users },
  { id: "sign-library", label: "Sign library", href: "#sign-library", icon: FileText },
  { id: "audit-log", label: "Audit log", href: "#audit-log", icon: ClipboardList },
  { id: "archive", label: "Archive", href: "#archive", icon: Archive },
] as const;

export function DashboardSidebar() {
  const [activeId, setActiveId] = useState<string>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Compact mobile top bar */}
      <header className="flex items-center justify-between px-4 py-3 lg:hidden">
        <IsayLogo wordmarkClassName="text-[#1c224c]" />
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="dashboard-nav-list"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#e3e7f7] bg-white text-[#272f5f] transition-colors hover:bg-[#f0f2fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
        >
          {mobileOpen ? (
            <X className="size-4" aria-hidden="true" />
          ) : (
            <Menu className="size-4" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Primary Sidebar Rail */}
      <aside
        className={cn(
          "isay-dash-sidebar w-full shrink-0 flex-col justify-between px-4 pb-5 lg:flex lg:w-[232px] lg:py-7 lg:pr-3 lg:pl-5",
          mobileOpen ? "flex" : "hidden"
        )}
      >
        <div>
          <div className="mb-8 hidden px-2.5 lg:block">
            <IsayLogo wordmarkClassName="text-[#1c224c]" />
          </div>

          <nav aria-label="Primary">
            <ul id="dashboard-nav-list" className="space-y-1.5">
              {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
                const isActive = activeId === id;

                return (
                  <li key={id}>
                    <a
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => {
                        if (href.startsWith("#")) {
                          event.preventDefault();
                        }
                        setActiveId(id);
                        setMobileOpen(false);
                      }}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
                        isActive
                          ? "border border-[#e2e6fb] bg-white font-semibold text-[#4c59e8] shadow-[0_6px_16px_-6px_rgba(76,89,232,0.22),inset_0_-2px_0_0_rgba(124,136,247,0.35)]"
                          : "border border-transparent text-[#2d3566] hover:bg-white/65 hover:text-[#1c224c]"
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-[17px] shrink-0 transition-colors",
                          isActive
                            ? "text-[#4c59e8]"
                            : "text-[#47507d] group-hover:text-[#1c224c]"
                        )}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-6 pt-4 lg:mt-auto">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-[#2d3566] transition-colors hover:bg-white/65 hover:text-[#1c224c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
          >
            <LogOut
              className="size-[17px] shrink-0 text-[#47507d]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span>Sign out</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
