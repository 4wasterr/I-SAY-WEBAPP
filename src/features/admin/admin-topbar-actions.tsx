"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  BellOff,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  FileText,
  Info,
  LogOut,
  Settings,
  Sparkles,
  Trash2,
  User,
  WifiOff,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  useNotifications,
  type NotificationCategory,
} from "./notifications-context";

function NotificationIcon({ category }: { category: NotificationCategory }) {
  switch (category) {
    case "alert":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fdf1ef] text-[#c95a49]">
          <WifiOff className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      );
    case "review":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef1fe] text-[#4c59e8]">
          <FileText className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      );
    case "success":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf9f2] text-[#2c8a56]">
          <CheckCircle2 className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      );
    case "info":
      return (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f3f5fc] text-[#4c59e8]">
          <Info className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      );
  }
}

export function AdminTopbarActions() {
  const {
    notifications,
    unreadCount,
    toastsEnabled,
    setToastsEnabled,
    addNotification,
    toggleRead,
    markAsRead,
    markAllAsRead,
    dismissNotification,
    clearAll,
  } = useNotifications();

  const [openMenu, setOpenMenu] = useState<"notifications" | "profile" | null>(
    null
  );
  const [notifTab, setNotifTab] = useState<"all" | "unread">("all");
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenu) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenu]);

  const visibleNotifications =
    notifTab === "unread"
      ? notifications.filter((item) => !item.read)
      : notifications;

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      {/* Notification Bell Trigger */}
      <button
        type="button"
        onClick={() =>
          setOpenMenu((prev) =>
            prev === "notifications" ? null : "notifications"
          )
        }
        aria-expanded={openMenu === "notifications"}
        aria-haspopup="dialog"
        aria-label={
          unreadCount > 0
            ? `Notifications (${unreadCount} unread)`
            : "Notifications"
        }
        className={cn(
          "relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
          openMenu === "notifications"
            ? "border-[#cfd7fb] bg-[#f3f5ff] text-[#4c59e8]"
            : "border-[#eaedf8] bg-white text-[#47507d] hover:border-[#d8dff8] hover:bg-[#f7f8fe] hover:text-[#1c224c]"
        )}
      >
        <Bell className="size-[17px]" strokeWidth={1.9} aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#4c59e8] px-1 text-[10.5px] font-bold text-white ring-2 ring-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Profile Trigger */}
      <button
        type="button"
        onClick={() =>
          setOpenMenu((prev) => (prev === "profile" ? null : "profile"))
        }
        aria-expanded={openMenu === "profile"}
        aria-haspopup="menu"
        aria-label="Open profile menu"
        className={cn(
          "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border pr-2.5 pl-1.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
          openMenu === "profile"
            ? "border-[#cfd7fb] bg-[#f3f5ff]"
            : "border-[#eaedf8] bg-white hover:border-[#d8dff8] hover:bg-[#f7f8fe]"
        )}
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#5c63ee] to-[#464dd6] text-[11.5px] font-semibold text-white">
          AP
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-[#2c8a56] ring-2 ring-white"
          />
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 text-[#767e9e] transition-transform duration-150",
            openMenu === "profile" && "rotate-180 text-[#4c59e8]"
          )}
          aria-hidden="true"
        />
      </button>

      {/* Notification Bar Panel */}
      {openMenu === "notifications" && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="isay-enter-1 absolute top-12 right-0 z-40 w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[#e3e8f6] bg-white shadow-[0_20px_50px_-18px_rgba(20,25,66,0.22)] sm:w-[380px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#eef1f9] px-4 py-3.5">
            <div className="flex items-center gap-2">
              <h2 className="text-[14.5px] font-semibold text-[#1c224c]">
                Notifications
              </h2>
              {unreadCount > 0 && (
                <span className="rounded-full bg-[#eef1fe] px-2 py-0.5 text-[11px] font-semibold text-[#4c59e8]">
                  {unreadCount} new
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium text-[#4c59e8] transition-colors hover:bg-[#f2f4ff]"
                >
                  <CheckCheck className="size-3.5" aria-hidden="true" />
                  <span>Mark all read</span>
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  aria-label="Clear all notifications"
                  title="Clear all"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#7c84a4] transition-colors hover:bg-[#f4f6fc] hover:text-[#c95a49]"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center justify-between border-b border-[#eef1f9] px-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setNotifTab("all")}
                className={cn(
                  "cursor-pointer border-b-2 py-2.5 text-[12.5px] font-medium transition-colors",
                  notifTab === "all"
                    ? "border-[#4c59e8] text-[#4c59e8]"
                    : "border-transparent text-[#767e9e] hover:text-[#1c224c]"
                )}
              >
                All ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setNotifTab("unread")}
                className={cn(
                  "cursor-pointer border-b-2 py-2.5 text-[12.5px] font-medium transition-colors",
                  notifTab === "unread"
                    ? "border-[#4c59e8] text-[#4c59e8]"
                    : "border-transparent text-[#767e9e] hover:text-[#1c224c]"
                )}
              >
                Unread ({unreadCount})
              </button>
            </div>

            <button
              type="button"
              onClick={() => setToastsEnabled(!toastsEnabled)}
              className="inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-medium text-[#767e9e] transition-colors hover:text-[#1c224c]"
              title="Toggle pop-up alert banners"
            >
              {toastsEnabled ? (
                <>
                  <Bell className="size-3" aria-hidden="true" />
                  <span>Alerts on</span>
                </>
              ) : (
                <>
                  <BellOff className="size-3" aria-hidden="true" />
                  <span>Muted</span>
                </>
              )}
            </button>
          </div>

          {/* Notification Items */}
          <div className="max-h-[340px] overflow-y-auto">
            {visibleNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f6fc] text-[#7c84a4]">
                  <CheckCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[13.5px] font-medium text-[#1c224c]">
                  {notifTab === "unread" ? "No unread notifications" : "All caught up"}
                </p>
                <p className="mt-1 text-[12px] text-[#767e9e]">
                  Updates from classroom boxes and teachers will appear here.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#eef1f9]">
                {visibleNotifications.map((item) => (
                  <li
                    key={item.id}
                    className={cn(
                      "group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-[#f8f9fe]",
                      !item.read && "bg-[#f6f8ff]/70"
                    )}
                  >
                    <NotificationIcon category={item.category} />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => toggleRead(item.id)}
                          className="cursor-pointer text-left"
                        >
                          <p
                            className={cn(
                              "text-[13px] leading-snug text-[#1c224c]",
                              !item.read ? "font-semibold" : "font-medium"
                            )}
                          >
                            {item.title}
                          </p>
                        </button>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => toggleRead(item.id)}
                            aria-label={
                              item.read ? "Mark as unread" : "Mark as read"
                            }
                            title={item.read ? "Mark as unread" : "Mark as read"}
                            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-[#e8ecfc]"
                          >
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full transition-colors",
                                !item.read ? "bg-[#4c59e8]" : "bg-[#d4daf0]"
                              )}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => dismissNotification(item.id)}
                            aria-label="Dismiss notification"
                            className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-md text-[#9aa2c2] opacity-70 transition-all hover:bg-[#eef1fa] hover:text-[#1c224c] group-hover:opacity-100"
                          >
                            <X className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-0.5 text-[12px] leading-relaxed text-[#737b9c]">
                        {item.description}
                      </p>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#8d95b5]">
                          {item.timestamp}
                        </span>
                        {item.actionHref && item.actionLabel && (
                          <Link
                            href={item.actionHref}
                            onClick={() => {
                              markAsRead(item.id);
                              setOpenMenu(null);
                            }}
                            className="text-[11.5px] font-semibold text-[#4c59e8] hover:underline"
                          >
                            {item.actionLabel} →
                          </Link>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Profile Dropdown Menu */}
      {openMenu === "profile" && (
        <div
          role="menu"
          aria-label="Profile menu"
          className="isay-enter-1 absolute top-12 right-0 z-40 w-[250px] overflow-hidden rounded-2xl border border-[#e3e8f6] bg-white p-1.5 shadow-[0_20px_50px_-18px_rgba(20,25,66,0.22)]"
        >
          <div className="border-b border-[#eef1f9] px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-[13.5px] font-semibold text-[#1c224c]">
                Ariane Pauline
              </p>
              <span className="shrink-0 rounded-full bg-[#eef1fe] px-2 py-0.5 text-[10.5px] font-semibold text-[#4c59e8]">
                Admin
              </span>
            </div>
            <p className="mt-0.5 truncate text-[12px] text-[#767e9e]">
              admin@school.edu.ph
            </p>
          </div>

          <div className="py-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setProfileDialogOpen(true);
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
            >
              <User className="size-4 text-[#6c759c]" aria-hidden="true" />
              <span>My profile</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setToastsEnabled(!toastsEnabled);
                setOpenMenu(null);
              }}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
            >
              <span className="flex items-center gap-2.5">
                <Settings className="size-4 text-[#6c759c]" aria-hidden="true" />
                <span>Toast alerts</span>
              </span>
              <span className="text-[11px] font-semibold text-[#4c59e8]">
                {toastsEnabled ? "On" : "Off"}
              </span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                addNotification({
                  title: "Grade 7 room checked in",
                  description: "I-SAY box synced 200 ASL signs over School Wi-Fi.",
                  category: "success",
                  actionLabel: "View device",
                  actionHref: "/devices",
                });
                setOpenMenu(null);
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
            >
              <Sparkles className="size-4 text-[#6c759c]" aria-hidden="true" />
              <span>Test notification</span>
            </button>
          </div>

          <div className="border-t border-[#eef1f9] pt-1">
            <Link
              href="/"
              role="menuitem"
              onClick={() => setOpenMenu(null)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#c95a49] transition-colors hover:bg-[#fdf2f0]"
            >
              <LogOut className="size-4" aria-hidden="true" />
              <span>Sign out</span>
            </Link>
          </div>
        </div>
      )}

      {/* Admin Profile Details Modal */}
      <Dialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen}>
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              Administrator Profile
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Your school administration account for I-SAY.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 flex items-center gap-3.5 rounded-xl border border-[#eef1f9] bg-[#f8f9fe] p-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5c63ee] to-[#464dd6] text-[15px] font-semibold text-white">
              AP
            </span>
            <div>
              <p className="text-[14px] font-semibold text-[#1c224c]">
                Ariane Pauline
              </p>
              <p className="text-[12.5px] text-[#737b9c]">admin@school.edu.ph</p>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-[12.5px]">
            <div className="rounded-xl border border-[#eef1f9] p-3">
              <dt className="text-[#7c84a4]">Role</dt>
              <dd className="mt-0.5 font-semibold text-[#1c224c]">
                School Administrator
              </dd>
            </div>
            <div className="rounded-xl border border-[#eef1f9] p-3">
              <dt className="text-[#7c84a4]">Program Focus</dt>
              <dd className="mt-0.5 font-semibold text-[#1c224c]">
                Basic English (9–13)
              </dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>
    </div>
  );
}
