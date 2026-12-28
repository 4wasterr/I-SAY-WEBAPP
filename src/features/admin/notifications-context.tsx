"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type NotificationCategory = "alert" | "review" | "info" | "success";

export interface AdminNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: NotificationCategory;
  read: boolean;
  actionLabel?: string;
  actionHref?: string;
}

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

interface NotificationsContextValue {
  notifications: AdminNotification[];
  unreadCount: number;
  toastsEnabled: boolean;
  setToastsEnabled: (enabled: boolean) => void;
  addNotification: (
    item: Omit<AdminNotification, "id" | "timestamp" | "read"> & {
      timestamp?: string;
    }
  ) => void;
  toggleRead: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  dismissNotification: (id: string) => void;
  clearAll: () => void;
}

const INITIAL_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "notif-science-offline",
    title: "Science room box is not connected",
    description: "Android TV box lost connection on School Wi-Fi.",
    timestamp: "Yesterday",
    category: "alert",
    read: false,
    actionLabel: "Open Devices",
    actionHref: "/devices",
  },
  {
    id: "notif-classroom-words",
    title: "Classroom words ready for review",
    description: "4 new ASL clips are waiting for a Deaf signer check.",
    timestamp: "2 hours ago",
    category: "review",
    read: false,
  },
  {
    id: "notif-ms-cruz",
    title: "Ms. Cruz has not signed in yet",
    description: "Teacher invite sent today at 8:40 AM.",
    timestamp: "3 hours ago",
    category: "info",
    read: false,
  },
  {
    id: "notif-library-registered",
    title: "Library device registered",
    description: "Connected to School Wi-Fi and ready for sessions.",
    timestamp: "Today, 9:12 AM",
    category: "success",
    read: true,
    actionLabel: "View device",
    actionHref: "/devices",
  },
];

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function AdminNotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<AdminNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [toastsEnabled, setToastsEnabled] = useState(true);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (title: string, description?: string) => {
      if (!toastsEnabled) return;
      const id = crypto.randomUUID();
      setToast({ id, title, description });
      window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 3200);
    },
    [toastsEnabled]
  );

  const addNotification = useCallback(
    (
      item: Omit<AdminNotification, "id" | "timestamp" | "read"> & {
        timestamp?: string;
      }
    ) => {
      const next: AdminNotification = {
        ...item,
        id: crypto.randomUUID(),
        timestamp: item.timestamp ?? "Just now",
        read: false,
      };
      setNotifications((prev) => [next, ...prev]);
      showToast(next.title, next.description);
    },
    [showToast]
  );

  const toggleRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: !item.read } : item))
    );
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
    showToast("All notifications marked as read");
  }, [showToast]);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
    showToast("Notifications cleared");
  }, [showToast]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const value = useMemo(
    () => ({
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
    }),
    [
      notifications,
      unreadCount,
      toastsEnabled,
      addNotification,
      toggleRead,
      markAsRead,
      markAllAsRead,
      dismissNotification,
      clearAll,
    ]
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}

      {/* Minimalist live feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="isay-enter-1 fixed right-5 bottom-5 z-50 max-w-xs rounded-xl border border-[#dfe4f8] bg-white/95 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(20,25,66,0.22)] backdrop-blur-md"
        >
          <p className="text-[13px] font-semibold text-[#1c224c]">{toast.title}</p>
          {toast.description && (
            <p className="mt-0.5 text-[12px] text-[#737b9c]">{toast.description}</p>
          )}
        </div>
      )}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error("useNotifications must be used within AdminNotificationsProvider");
  }
  return ctx;
}
