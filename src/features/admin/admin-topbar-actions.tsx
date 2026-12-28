"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  Archive,
  Bell,
  Bug,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Info,
  LogOut,
  MessageSquarePlus,
  Settings,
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
  type NotificationPreferences,
} from "./notifications-context";

type ActiveModal =
  | "all-notifications"
  | "profile"
  | "preferences"
  | "school-settings"
  | "feedback"
  | "release-notes"
  | null;

function NotificationAvatar({
  category,
  unread,
}: {
  category: NotificationCategory;
  unread: boolean;
}) {
  const styles: Record<NotificationCategory, { bg: string; icon: string; dot: string }> = {
    alert: {
      bg: "bg-[#fceae7]",
      icon: "text-[#c95a49]",
      dot: "bg-[#e14949]",
    },
    review: {
      bg: "bg-[#e8ecfe]",
      icon: "text-[#4c59e8]",
      dot: "bg-[#4c59e8]",
    },
    success: {
      bg: "bg-[#e2f5ea]",
      icon: "text-[#2c8a56]",
      dot: "bg-[#2c8a56]",
    },
    info: {
      bg: "bg-[#ebf0ff]",
      icon: "text-[#4c59e8]",
      dot: "bg-[#4c59e8]",
    },
  };

  const theme = styles[category];

  return (
    <span
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
        theme.bg,
        theme.icon
      )}
    >
      {category === "alert" && (
        <WifiOff className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      )}
      {category === "review" && (
        <FileText className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      )}
      {category === "success" && (
        <CheckCircle2 className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      )}
      {category === "info" && (
        <Info className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      )}

      {unread && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white",
            theme.dot
          )}
        />
      )}
    </span>
  );
}

export function AdminTopbarActions() {
  const {
    notifications,
    unreadCount,
    preferences,
    updatePreference,
    addNotification,
    toggleRead,
    markAsRead,
    markAllAsRead,
    dismissNotification,
    clearAll,
    openSignOutConfirm,
  } = useNotifications();

  const [openMenu, setOpenMenu] = useState<"notifications" | "profile" | null>(
    null
  );
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [modalFilter, setModalFilter] = useState<"all" | "unread">("all");
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackType, setFeedbackType] = useState<"feedback" | "bug">("feedback");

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

  const modalNotifications =
    modalFilter === "unread"
      ? notifications.filter((item) => !item.read)
      : notifications;

  function handleFeedbackSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!feedbackText.trim()) return;
    addNotification({
      title:
        feedbackType === "bug"
          ? "Issue report submitted"
          : "Feedback sent to I-SAY team",
      description: feedbackText.trim().slice(0, 90),
      category: "success",
    });
    setFeedbackText("");
    setActiveModal(null);
  }

  const PREF_ROWS: {
    key: keyof NotificationPreferences;
    label: string;
    desc: string;
  }[] = [
    {
      key: "toastAlerts",
      label: "Live pop-up banners",
      desc: "Show brief corner toasts when new events arrive.",
    },
    {
      key: "deviceOfflineAlerts",
      label: "Classroom box offline alerts",
      desc: "Notify immediately when an Android TV box disconnects.",
    },
    {
      key: "signReviewAlerts",
      label: "Sign library reviews",
      desc: "Notify when ASL clips need Deaf signer validation.",
    },
    {
      key: "teacherActivityAlerts",
      label: "Teacher invite & account updates",
      desc: "Notify when invited teachers sign in or need a resend.",
    },
  ];

  return (
    <div ref={containerRef} className="relative z-40 flex shrink-0 items-center gap-2.5">
      {/* Notification Bell Button (Reference-inspired soft pill + red badge) */}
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
          "relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
          openMenu === "notifications"
            ? "bg-[#e7ecfe] text-[#4c59e8]"
            : "bg-[#f1f3fb] text-[#2d3566] hover:bg-[#e8ecfa] hover:text-[#1c224c]"
        )}
      >
        <Bell className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#e14949] px-1 text-[10.5px] font-bold text-white ring-2 ring-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Profile Pill Trigger (Reference-inspired Avatar + Name + Role + Chevron) */}
      <button
        type="button"
        onClick={() =>
          setOpenMenu((prev) => (prev === "profile" ? null : "profile"))
        }
        aria-expanded={openMenu === "profile"}
        aria-haspopup="menu"
        aria-label="Open profile menu"
        className={cn(
          "inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-xl px-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8] sm:pr-3",
          openMenu === "profile"
            ? "bg-[#e7ecfe]"
            : "bg-[#f1f3fb] hover:bg-[#e8ecfa]"
        )}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#dde3fd] text-[13px] font-bold text-[#464dd6]">
          A
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-[12.5px] font-semibold leading-tight text-[#1c224c]">
            Ariane Fetalvo
          </span>
          <span className="block text-[11px] leading-tight text-[#737b9c]">
            School Admin
          </span>
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 text-[#767e9e] transition-transform duration-150",
            openMenu === "profile" && "rotate-180 text-[#4c59e8]"
          )}
          aria-hidden="true"
        />
      </button>

      {/* Notification Bar Popover (Reference-inspired card rows + footer) */}
      {openMenu === "notifications" && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="isay-dropdown-enter absolute top-[calc(100%+8px)] right-0 z-50 w-[350px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[#e3e8f6] bg-white shadow-[0_22px_54px_-18px_rgba(20,25,66,0.24)] sm:w-[392px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#eef1f9] px-5 py-3.5">
            <h2 className="text-[15.5px] font-semibold text-[#1c224c]">
              Notifications
            </h2>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                aria-label="Mark all notifications as read"
                title="Mark all as read"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#47507d] transition-colors hover:bg-[#f2f4fd] hover:text-[#4c59e8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCheck className="size-[17px]" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={clearAll}
                disabled={notifications.length === 0}
                aria-label="Archive all notifications"
                title="Clear all notifications"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#47507d] transition-colors hover:bg-[#f2f4fd] hover:text-[#c95a49] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Archive className="size-[16px]" strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Card List */}
          <div className="max-h-[360px] overflow-y-auto p-2.5">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f6fc] text-[#7c84a4]">
                  <CheckCheck className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[13.5px] font-semibold text-[#1c224c]">
                  All caught up
                </p>
                <p className="mt-1 text-[12px] text-[#767e9e]">
                  No new notifications from your school boxes or teachers.
                </p>
              </div>
            ) : (
              <ul className="space-y-1.5">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={cn(
                      "group relative flex items-start gap-3.5 rounded-xl p-3.5 transition-colors",
                      !item.read
                        ? "bg-[#f5f7fe] hover:bg-[#eef2fe]"
                        : "bg-white hover:bg-[#f7f8fd]"
                    )}
                  >
                    <NotificationAvatar
                      category={item.category}
                      unread={!item.read}
                    />

                    <div className="min-w-0 flex-1 pr-5">
                      {item.actionHref ? (
                        <Link
                          href={item.actionHref}
                          onClick={() => {
                            markAsRead(item.id);
                            setOpenMenu(null);
                          }}
                          className="block"
                        >
                          <p className="text-[13.5px] font-semibold leading-snug text-[#1c224c] group-hover:text-[#4c59e8]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#6b7394]">
                            {item.description}
                          </p>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleRead(item.id)}
                          className="block w-full cursor-pointer text-left"
                        >
                          <p className="text-[13.5px] font-semibold leading-snug text-[#1c224c]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#6b7394]">
                            {item.description}
                          </p>
                        </button>
                      )}

                      <p className="mt-1.5 text-[11.5px] text-[#8d95b5]">
                        {item.timestamp}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => dismissNotification(item.id)}
                      aria-label={`Dismiss ${item.title}`}
                      className="absolute top-3 right-2.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[#9aa2c2] opacity-0 transition-all hover:bg-white hover:text-[#1c224c] focus-visible:opacity-100 group-hover:opacity-100"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer: See All Notifications > */}
          <div className="border-t border-[#eef1f9] bg-white">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setModalFilter("all");
                setActiveModal("all-notifications");
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-1 py-3 text-[13px] font-medium text-[#47507d] transition-colors hover:bg-[#f7f8fe] hover:text-[#4c59e8]"
            >
              <span>See All Notifications</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Profile Menu Dropdown (Reference-inspired clean vertical menu tailored for I-SAY) */}
      {openMenu === "profile" && (
        <div
          role="menu"
          aria-label="Profile menu"
          className="isay-dropdown-enter absolute top-[calc(100%+8px)] right-0 z-50 w-[256px] overflow-hidden rounded-2xl border border-[#e3e8f6] bg-white p-2 shadow-[0_22px_54px_-18px_rgba(20,25,66,0.24)]"
        >
          <div className="space-y-0.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setActiveModal("profile");
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#1c224c] transition-colors hover:bg-[#f4f6fd]"
            >
              <User className="size-[17px] text-[#5c648a]" strokeWidth={1.8} aria-hidden="true" />
              <span>Profile</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setActiveModal("preferences");
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#1c224c] transition-colors hover:bg-[#f4f6fd]"
            >
              <Bell className="size-[17px] text-[#5c648a]" strokeWidth={1.8} aria-hidden="true" />
              <span>Notification Preferences</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setActiveModal("school-settings");
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#1c224c] transition-colors hover:bg-[#f4f6fd]"
            >
              <Settings className="size-[17px] text-[#5c648a]" strokeWidth={1.8} aria-hidden="true" />
              <span>School Settings</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setFeedbackType("feedback");
                setActiveModal("feedback");
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#1c224c] transition-colors hover:bg-[#f4f6fd]"
            >
              <MessageSquarePlus className="size-[17px] text-[#5c648a]" strokeWidth={1.8} aria-hidden="true" />
              <span>Give Feedback</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setFeedbackType("bug");
                setActiveModal("feedback");
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#1c224c] transition-colors hover:bg-[#f4f6fd]"
            >
              <Bug className="size-[17px] text-[#5c648a]" strokeWidth={1.8} aria-hidden="true" />
              <span>Report a Bug</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                setActiveModal("release-notes");
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#1c224c] transition-colors hover:bg-[#f4f6fd]"
            >
              <FileText className="size-[17px] text-[#5c648a]" strokeWidth={1.8} aria-hidden="true" />
              <span>Release Notes</span>
            </button>
          </div>

          <div className="mt-1.5 border-t border-[#eef1f9] pt-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenu(null);
                openSignOutConfirm();
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-[#d9483b] transition-colors hover:bg-[#fdf2f0]"
            >
              <LogOut className="size-[17px]" strokeWidth={1.9} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal 1: See All Notifications */}
      <Dialog
        open={activeModal === "all-notifications"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              All Notifications
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Review, filter, and manage alerts from I-SAY classroom boxes and teachers.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-between border-b border-[#eef1f9]">
            <div className="flex gap-5">
              <button
                type="button"
                onClick={() => setModalFilter("all")}
                className={cn(
                  "cursor-pointer border-b-2 pb-2.5 text-[13px] font-medium transition-colors",
                  modalFilter === "all"
                    ? "border-[#4c59e8] font-semibold text-[#4c59e8]"
                    : "border-transparent text-[#737b9c] hover:text-[#1c224c]"
                )}
              >
                All ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setModalFilter("unread")}
                className={cn(
                  "cursor-pointer border-b-2 pb-2.5 text-[13px] font-medium transition-colors",
                  modalFilter === "unread"
                    ? "border-[#4c59e8] font-semibold text-[#4c59e8]"
                    : "border-transparent text-[#737b9c] hover:text-[#1c224c]"
                )}
              >
                Unread ({unreadCount})
              </button>
            </div>

            <div className="flex items-center gap-2 pb-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="cursor-pointer text-[12px] font-semibold text-[#4c59e8] hover:underline"
                >
                  Mark all read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="cursor-pointer text-[12px] font-medium text-[#c95a49] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="max-h-[360px] space-y-2 overflow-y-auto pr-1">
            {modalNotifications.length === 0 ? (
              <p className="py-10 text-center text-[13px] text-[#767e9e]">
                {modalFilter === "unread"
                  ? "No unread notifications."
                  : "No notifications yet."}
              </p>
            ) : (
              modalNotifications.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-3.5 transition-colors",
                    !item.read
                      ? "border-[#e1e6fc] bg-[#f6f8ff]"
                      : "border-[#eef1f9] bg-white"
                  )}
                >
                  <NotificationAvatar
                    category={item.category}
                    unread={!item.read}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[13.5px] font-semibold text-[#1c224c]">
                        {item.title}
                      </p>
                      <button
                        type="button"
                        onClick={() => dismissNotification(item.id)}
                        aria-label="Dismiss"
                        className="cursor-pointer rounded p-0.5 text-[#8d95b5] hover:bg-[#eef1fa] hover:text-[#1c224c]"
                      >
                        <X className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#6b7394]">
                      {item.description}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11.5px]">
                      <span className="text-[#8d95b5]">{item.timestamp}</span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => toggleRead(item.id)}
                          className="cursor-pointer font-medium text-[#4c59e8] hover:underline"
                        >
                          {item.read ? "Mark unread" : "Mark read"}
                        </button>
                        {item.actionHref && item.actionLabel && (
                          <Link
                            href={item.actionHref}
                            onClick={() => {
                              markAsRead(item.id);
                              setActiveModal(null);
                            }}
                            className="font-semibold text-[#4c59e8] hover:underline"
                          >
                            {item.actionLabel} →
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal 2: Administrator Profile */}
      <Dialog
        open={activeModal === "profile"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              Administrator Profile
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Your school administration account for I-SAY.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-1 flex items-center gap-3.5 rounded-xl border border-[#eef1f9] bg-[#f8f9fe] p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#dde3fd] text-[18px] font-bold text-[#464dd6]">
              A
            </span>
            <div>
              <p className="text-[14.5px] font-semibold text-[#1c224c]">
                Ariane Fetalvo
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
              <dt className="text-[#7c84a4]">Learning Focus</dt>
              <dd className="mt-0.5 font-semibold text-[#1c224c]">
                Basic English (9–13)
              </dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>

      {/* Modal 3: Notification Preferences */}
      <Dialog
        open={activeModal === "preferences"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              Notification Preferences
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Choose which school events appear in your notification bar.
            </DialogDescription>
          </DialogHeader>

          <ul className="divide-y divide-[#eef1f9]">
            {PREF_ROWS.map((row) => {
              const enabled = preferences[row.key];
              return (
                <li
                  key={row.key}
                  className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                >
                  <div>
                    <p className="text-[13.5px] font-medium text-[#1c224c]">
                      {row.label}
                    </p>
                    <p className="text-[12px] text-[#737b9c]">{row.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => updatePreference(row.key, !enabled)}
                    className={cn(
                      "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]",
                      enabled ? "bg-[#4c59e8]" : "bg-[#d6dcf0]"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-block h-4 w-4 rounded-full bg-white shadow transition-transform",
                        enabled ? "translate-x-6" : "translate-x-1"
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </DialogContent>
      </Dialog>

      {/* Modal 4: School Settings */}
      <Dialog
        open={activeModal === "school-settings"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              School Settings
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Default classroom configuration for paired I-SAY boxes.
            </DialogDescription>
          </DialogHeader>

          <dl className="space-y-3 text-[13px]">
            <div className="flex items-center justify-between rounded-xl border border-[#eef1f9] px-3.5 py-3">
              <dt className="text-[#737b9c]">Default Network</dt>
              <dd className="font-semibold text-[#1c224c]">School Wi-Fi</dd>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#eef1f9] px-3.5 py-3">
              <dt className="text-[#737b9c]">Fallback Mode</dt>
              <dd className="font-semibold text-[#1c224c]">
                ESP32-S3 Hotspot-Only
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#eef1f9] px-3.5 py-3">
              <dt className="text-[#737b9c]">Target Learners</dt>
              <dd className="font-semibold text-[#1c224c]">
                Basic English (Ages 9–13)
              </dd>
            </div>
          </dl>
        </DialogContent>
      </Dialog>

      {/* Modal 5: Give Feedback / Report a Bug */}
      <Dialog
        open={activeModal === "feedback"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              {feedbackType === "bug" ? "Report a Bug" : "Give Feedback"}
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              {feedbackType === "bug"
                ? "Let us know if a classroom box or admin page is not behaving as expected."
                : "Share suggestions to improve the I-SAY Admin experience."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleFeedbackSubmit} className="mt-1 space-y-4">
            <textarea
              rows={4}
              required
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder={
                feedbackType === "bug"
                  ? "Describe what happened..."
                  : "Share your thoughts..."
              }
              className="w-full resize-none rounded-xl border border-[#d6dcf0] bg-white p-3 text-[13.5px] text-[#1c224c] placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="h-9 cursor-pointer rounded-lg border border-[#dfe4f6] bg-white px-4 text-[13px] font-medium text-[#47507d] hover:bg-[#f6f7fd]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-lg bg-gradient-to-b from-[#5c63ee] to-[#464dd6] px-4 text-[13px] font-semibold text-white hover:brightness-105"
              >
                Submit
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal 6: Release Notes */}
      <Dialog
        open={activeModal === "release-notes"}
        onOpenChange={(open) => !open && setActiveModal(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              I-SAY Admin Release Notes
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Version 1.0 — December 2026
            </DialogDescription>
          </DialogHeader>

          <ul className="space-y-2.5 text-[13px] text-[#47507d]">
            <li className="rounded-xl bg-[#f7f8fe] px-3.5 py-2.5">
              <span className="font-semibold text-[#1c224c]">Dashboard:</span>{" "}
              Monitor classroom boxes, sign review tasks, and teacher invitations.
            </li>
            <li className="rounded-xl bg-[#f7f8fe] px-3.5 py-2.5">
              <span className="font-semibold text-[#1c224c]">Devices:</span>{" "}
              Register Android TV boxes, filter by status, and verify live connections.
            </li>
            <li className="rounded-xl bg-[#f7f8fe] px-3.5 py-2.5">
              <span className="font-semibold text-[#1c224c]">Notifications:</span>{" "}
              Real-time unread alerts, read/unread management, and alert preferences.
            </li>
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  );
}
