"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  Archive,
  MoreVertical,
  Plus,
  RefreshCw,
  Search,
  Wifi,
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
import { AdminTopbarActions } from "@/features/admin/admin-topbar-actions";
import { useNotifications } from "@/features/admin/notifications-context";
import { cn } from "@/lib/utils";
import { INITIAL_DEVICES, type SchoolDevice } from "./data";

type DeviceFilter = "all" | "connected" | "disconnected";

const FILTER_TABS: { id: DeviceFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "connected", label: "Connected" },
  { id: "disconnected", label: "Not connected" },
];

export function DevicesView() {
  const { addNotification } = useNotifications();
  const [devices, setDevices] = useState<SchoolDevice[]>(INITIAL_DEVICES);
  const [filter, setFilter] = useState<DeviceFilter>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [openRowMenuId, setOpenRowMenuId] = useState<string | null>(null);

  // Register device dialog state
  const [registerOpen, setRegisterOpen] = useState(false);
  const [roomName, setRoomName] = useState("");
  const [hardware, setHardware] = useState("Android TV box");
  const [network, setNetwork] = useState("School Wi-Fi");
  const [pairingCode, setPairingCode] = useState("");

  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openRowMenuId) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        tableRef.current &&
        !tableRef.current.contains(event.target as Node)
      ) {
        setOpenRowMenuId(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenRowMenuId(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openRowMenuId]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredDevices = devices.filter((device) => {
    if (filter === "connected" && !device.connected) return false;
    if (filter === "disconnected" && device.connected) return false;
    if (!normalizedQuery) return true;

    return (
      device.name.toLowerCase().includes(normalizedQuery) ||
      device.hardware.toLowerCase().includes(normalizedQuery) ||
      device.room.toLowerCase().includes(normalizedQuery) ||
      device.network.toLowerCase().includes(normalizedQuery) ||
      device.lastHeard.toLowerCase().includes(normalizedQuery) ||
      (device.connected ? "connected" : "not connected").includes(normalizedQuery)
    );
  });

  const visibleDevices =
    showAll || normalizedQuery.length > 0
      ? filteredDevices
      : filteredDevices.slice(0, 3);

  const hasMore = !normalizedQuery && filteredDevices.length > 3;

  function handleRegisterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedRoom = roomName.trim();
    if (!trimmedRoom) return;

    const cleanCode =
      pairingCode.trim().toUpperCase() ||
      `IS${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    const created: SchoolDevice = {
      id: crypto.randomUUID(),
      name: trimmedRoom,
      hardware: hardware.trim() || "Android TV box",
      room: trimmedRoom,
      network: network.trim() || "School Wi-Fi",
      lastHeard: "Just now",
      connected: true,
      pairingCode: cleanCode,
    };

    setDevices((prev) => [created, ...prev]);
    setRoomName("");
    setPairingCode("");
    setRegisterOpen(false);

    addNotification({
      title: `Registered ${created.name}`,
      description: `${created.hardware} paired (${created.pairingCode}) on ${created.network}.`,
      category: "success",
      actionLabel: "View devices",
      actionHref: "/devices",
    });
  }

  function handlePingDevice(device: SchoolDevice) {
    setDevices((prev) =>
      prev.map((item) =>
        item.id === device.id
          ? { ...item, connected: true, lastHeard: "Just now" }
          : item
      )
    );
    setOpenRowMenuId(null);
    addNotification({
      title: `${device.name} is connected`,
      description: `Verified connection on ${device.network} (${device.pairingCode}).`,
      category: "success",
    });
  }

  function handleToggleConnection(device: SchoolDevice) {
    const nextConnected = !device.connected;
    setDevices((prev) =>
      prev.map((item) =>
        item.id === device.id
          ? {
              ...item,
              connected: nextConnected,
              lastHeard: nextConnected ? "Just now" : "Just disconnected",
            }
          : item
      )
    );
    setOpenRowMenuId(null);
    addNotification({
      title: nextConnected
        ? `${device.name} reconnected`
        : `${device.name} marked offline`,
      description: nextConnected
        ? `Online on ${device.network}.`
        : "Box status changed to Not connected.",
      category: nextConnected ? "success" : "alert",
    });
  }

  function handleArchiveDevice(device: SchoolDevice) {
    setDevices((prev) => prev.filter((item) => item.id !== device.id));
    setOpenRowMenuId(null);
    addNotification({
      title: `Archived ${device.name}`,
      description: "Device moved out of active classroom list.",
      category: "info",
    });
  }

  return (
    <div>
      {/* Header Row */}
      <div className="isay-enter-1 relative z-30 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-[26px] font-bold tracking-[-0.025em] text-[#1c224c]">
          Devices
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <search className="relative min-w-[200px] flex-1 sm:w-[260px] sm:flex-initial">
            <label htmlFor="devices-search" className="sr-only">
              Search devices
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-[15px] -translate-y-1/2 text-[#7f87a8]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              id="devices-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search devices"
              className="h-10 w-full rounded-xl border border-transparent bg-[#f1f3fb] pr-9 pl-10 text-[13.5px] text-[#1c224c] placeholder:text-[#7f87a8] outline-none transition-all focus:border-[#d6dcf8] focus:bg-white focus:ring-2 focus:ring-[#4c59e8]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear device search"
                className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#7f87a8] transition-colors hover:bg-[#e5e9fa] hover:text-[#1c224c]"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </search>

          <button
            type="button"
            onClick={() => setRegisterOpen(true)}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#5c63ee] to-[#464dd6] px-4 text-[13px] font-semibold text-white shadow-[0_4px_12px_-4px_rgba(70,77,214,0.45)] transition-all hover:-translate-y-px hover:brightness-105 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
          >
            <Plus className="size-4" strokeWidth={2.3} aria-hidden="true" />
            <span>Register device</span>
          </button>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-[#eaedf8] sm:block"
          />

          <AdminTopbarActions />
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter devices by connection status"
        className="isay-enter-2 relative z-10 mt-6 flex items-center gap-6 border-b border-[#eef1f9]"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "relative -mb-px cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c59e8]",
                isActive
                  ? "border-[#4c59e8] font-semibold text-[#4c59e8]"
                  : "border-transparent text-[#6f7798] hover:text-[#1c224c]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Devices Table */}
      <div
        ref={tableRef}
        className="isay-enter-3 relative z-10 mt-4 overflow-x-auto pb-28 -mb-28 lg:overflow-visible lg:pb-0 lg:mb-0"
      >
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#eef1f9] text-[12px] font-medium text-[#7b83a3]">
              <th scope="col" className="py-3 pr-4 font-medium">
                Device
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Room and network
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Last heard
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="w-12 py-3 pl-4 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef1f9]">
            {visibleDevices.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-12 text-center text-[13.5px] text-[#7c84a4]"
                >
                  No devices found.
                </td>
              </tr>
            ) : (
              visibleDevices.map((device) => (
                <tr
                  key={device.id}
                  className="transition-colors hover:bg-[#fafbff]"
                >
                  <td className="py-4 pr-4">
                    <p className="text-[14px] font-medium text-[#1c224c]">
                      {device.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#767e9e]">
                      {device.hardware}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-[14px] font-medium text-[#1c224c]">
                      {device.room}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#767e9e]">
                      {device.network}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-[13.5px] text-[#2d3566]">
                    {device.lastHeard}
                  </td>

                  <td className="px-4 py-4">
                    {device.connected ? (
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2c8a56]">
                        <Wifi
                          className="size-3.5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>Connected</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#c95a49]">
                        <WifiOff
                          className="size-3.5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>Not connected</span>
                      </span>
                    )}
                  </td>

                  <td className="relative py-4 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenRowMenuId((prev) =>
                          prev === device.id ? null : device.id
                        )
                      }
                      aria-expanded={openRowMenuId === device.id}
                      aria-haspopup="menu"
                      aria-label={`Actions for ${device.name}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#6f7798] transition-colors hover:bg-[#f0f2fc] hover:text-[#1c224c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>

                    {openRowMenuId === device.id && (
                      <div
                        role="menu"
                        className="isay-dropdown-enter absolute top-[calc(100%-8px)] right-0 z-40 w-48 rounded-xl border border-[#e3e8f6] bg-white p-1.5 text-left shadow-[0_14px_34px_-12px_rgba(20,25,66,0.2)]"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handlePingDevice(device)}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
                        >
                          <RefreshCw
                            className="size-3.5 text-[#4c59e8]"
                            aria-hidden="true"
                          />
                          <span>Check connection</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleToggleConnection(device)}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
                        >
                          {device.connected ? (
                            <>
                              <WifiOff
                                className="size-3.5 text-[#c95a49]"
                                aria-hidden="true"
                              />
                              <span>Mark offline</span>
                            </>
                          ) : (
                            <>
                              <Wifi
                                className="size-3.5 text-[#2c8a56]"
                                aria-hidden="true"
                              />
                              <span>Reconnect box</span>
                            </>
                          )}
                        </button>
                        <div className="my-1 border-t border-[#eef1f9]" />
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleArchiveDevice(device)}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#c95a49] transition-colors hover:bg-[#fdf2f0]"
                        >
                          <Archive className="size-3.5" aria-hidden="true" />
                          <span>Archive device</span>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Centered See more link */}
      {hasMore && (
        <div className="isay-enter-4 mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="cursor-pointer rounded-lg px-3 py-1.5 text-[13px] font-semibold text-[#4c59e8] transition-colors hover:bg-[#f2f4ff] hover:text-[#3b47d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
          >
            {showAll
              ? "Show less"
              : `See more (${filteredDevices.length - 3})`}
          </button>
        </div>
      )}

      {/* Register Device Modal */}
      <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              Register device
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Pair a new I-SAY Android TV box to a classroom and school network.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleRegisterSubmit} className="mt-2 space-y-4">
            <div>
              <label
                htmlFor="device-room"
                className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
              >
                Classroom / Device name
              </label>
              <input
                id="device-room"
                type="text"
                required
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                placeholder="e.g. Grade 6 room"
                className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="device-hardware"
                  className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
                >
                  Device type
                </label>
                <input
                  id="device-hardware"
                  type="text"
                  value={hardware}
                  onChange={(e) => setHardware(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="device-network"
                  className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
                >
                  Network
                </label>
                <input
                  id="device-network"
                  type="text"
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="device-code"
                className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
              >
                6-character pairing code{" "}
                <span className="font-normal text-[#9aa2c2]">(optional)</span>
              </label>
              <input
                id="device-code"
                type="text"
                maxLength={6}
                value={pairingCode}
                onChange={(e) => setPairingCode(e.target.value)}
                placeholder="e.g. IS6B4M"
                className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 font-mono text-[13.5px] uppercase text-[#1c224c] placeholder:font-sans placeholder:normal-case placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRegisterOpen(false)}
                className="h-9 cursor-pointer rounded-lg border border-[#dfe4f6] bg-white px-4 text-[13px] font-medium text-[#47507d] transition-colors hover:bg-[#f6f7fd]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-lg bg-gradient-to-b from-[#5c63ee] to-[#464dd6] px-4 text-[13px] font-semibold text-white shadow-[0_3px_10px_-3px_rgba(70,77,214,0.45)] transition-all hover:brightness-105"
              >
                Add device
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
