"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Mail, Search, Wifi, WifiOff, X } from "lucide-react";
import { AdminTopbarActions } from "@/features/admin/admin-topbar-actions";
import { useNotifications } from "@/features/admin/notifications-context";
import {
  DEVICE_ITEMS,
  NEEDS_ATTENTION_ITEMS,
  RECENT_ACTIVITY_ITEMS,
  type AttentionItem,
} from "./data";

function AttentionIcon({ type }: { type: AttentionItem["icon"] }) {
  const iconClass = "size-[18px] text-[#2c3463]";

  switch (type) {
    case "wifi-off":
      return <WifiOff className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
    case "mail":
      return <Mail className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
    case "file":
      return <FileText className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function DashboardView() {
  const router = useRouter();
  const { addNotification } = useNotifications();
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredAttention = NEEDS_ATTENTION_ITEMS.filter(
    (item) =>
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.subtitle.toLowerCase().includes(normalizedQuery) ||
      item.actionLabel.toLowerCase().includes(normalizedQuery)
  );

  const filteredDevices = DEVICE_ITEMS.filter(
    (device) =>
      !normalizedQuery ||
      device.room.toLowerCase().includes(normalizedQuery) ||
      device.lastHeard.toLowerCase().includes(normalizedQuery) ||
      (device.connected ? "connected" : "not connected").includes(normalizedQuery)
  );

  const filteredActivity = RECENT_ACTIVITY_ITEMS.filter(
    (activity) =>
      !normalizedQuery ||
      activity.title.toLowerCase().includes(normalizedQuery) ||
      activity.timestamp.toLowerCase().includes(normalizedQuery)
  );

  function handleAttentionAction(item: AttentionItem) {
    if (item.id === "science-room-offline") {
      router.push("/devices");
      return;
    }

    if (item.id === "ms-cruz-invite") {
      addNotification({
        title: "Invitation resent to Ms. Cruz",
        description: "A fresh sign-in link has been sent to Ms. Cruz.",
        category: "info",
      });
      return;
    }

    addNotification({
      title: `${item.actionLabel}: ${item.title}`,
      description: item.subtitle,
      category: "review",
    });
  }

  return (
    <div>
      {/* Header Row */}
      <div className="isay-enter-1 relative z-30 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[26px] font-bold tracking-[-0.025em] text-[#1c224c]">
          Dashboard
        </h1>

        <div className="flex items-center gap-3">
          <search className="relative flex-1 sm:w-[260px] sm:flex-initial">
            <label htmlFor="dashboard-search" className="sr-only">
              Search dashboard
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-[15px] -translate-y-1/2 text-[#7f87a8]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              id="dashboard-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="h-10 w-full rounded-xl border border-transparent bg-[#f1f3fb] pr-9 pl-10 text-[13.5px] text-[#1c224c] placeholder:text-[#7f87a8] outline-none transition-all focus:border-[#d6dcf8] focus:bg-white focus:ring-2 focus:ring-[#4c59e8]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#7f87a8] transition-colors hover:bg-[#e5e9fa] hover:text-[#1c224c]"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </search>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-[#eaedf8] sm:block"
          />

          <AdminTopbarActions />
        </div>
      </div>

      {/* 2-Column Content Grid */}
      <div className="relative z-10 mt-7 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]">
        {/* Left Column: Needs attention */}
        <section
          aria-labelledby="needs-attention-heading"
          className="isay-enter-2 rounded-2xl border border-[#eaedf8] bg-white p-6"
        >
          <h2
            id="needs-attention-heading"
            className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#1c224c]"
          >
            Needs attention
          </h2>

          {filteredAttention.length === 0 ? (
            <p className="py-8 text-center text-[13.5px] text-[#7c84a4]">
              No items match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[#eef1f9]">
              {filteredAttention.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-1"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f6f7fd]">
                      <AttentionIcon type={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium leading-snug text-[#1c224c]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#767e9e]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAttentionAction(item)}
                    className="h-9 shrink-0 cursor-pointer rounded-lg border border-[#dce2fa] bg-white px-4 text-[13px] font-semibold text-[#4c59e8] shadow-[0_3px_8px_-4px_rgba(76,89,232,0.28),inset_0_-1.5px_0_0_rgba(124,136,247,0.3)] transition-all hover:border-[#c3cdfa] hover:bg-[#f6f7ff] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
                  >
                    {item.actionLabel}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Right Column: Devices + Recent activity */}
        <div className="space-y-6">
          {/* Devices Card */}
          <section
            aria-labelledby="devices-heading"
            className="isay-enter-3 rounded-2xl border border-[#eaedf8] bg-white p-6"
          >
            <h2
              id="devices-heading"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#1c224c]"
            >
              Devices
            </h2>

            {filteredDevices.length === 0 ? (
              <p className="py-6 text-center text-[13.5px] text-[#7c84a4]">
                No devices match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#eef1f9]">
                {filteredDevices.map((device) => (
                  <li
                    key={device.id}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-2 last:pb-1"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium leading-snug text-[#1c224c]">
                        {device.room}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#767e9e]">
                        {device.lastHeard}
                      </p>
                    </div>

                    {device.connected ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-medium text-[#2c8a56]">
                        <Wifi
                          className="size-3.5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>Connected</span>
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-medium text-[#c95a49]">
                        <WifiOff
                          className="size-3.5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>Not connected</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Recent activity Card */}
          <section
            aria-labelledby="recent-activity-heading"
            className="isay-enter-4 rounded-2xl border border-[#eaedf8] bg-white p-6"
          >
            <h2
              id="recent-activity-heading"
              className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#1c224c]"
            >
              Recent activity
            </h2>

            {filteredActivity.length === 0 ? (
              <p className="py-6 text-center text-[13.5px] text-[#7c84a4]">
                No activity matches &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="mt-3 space-y-4 pt-1">
                {filteredActivity.map((activity) => (
                  <li key={activity.id}>
                    <p className="text-[14px] font-medium leading-snug text-[#1c224c]">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#767e9e]">
                      {activity.timestamp}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
