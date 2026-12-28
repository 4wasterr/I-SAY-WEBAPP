"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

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

export interface NotificationPreferences {
  toastAlerts: boolean;
  deviceOfflineAlerts: boolean;
  signReviewAlerts: boolean;
  teacherActivityAlerts: boolean;
}

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

interface NotificationsContextValue {
  notifications: AdminNotification[];
  unreadCount: number;
  preferences: NotificationPreferences;
  updatePreference: (key: keyof NotificationPreferences, value: boolean) => void;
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
  openSignOutConfirm: () => void;
}

const INITIAL_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "notif-science-offline",
    title: "Science Room Box Disconnected",
    description:
      "Android TV box in Science room lost connection on School Wi-Fi.",
    timestamp: "Dec 29",
    category: "alert",
    read: false,
    actionLabel: "Check device",
    actionHref: "/devices",
  },
  {
    id: "notif-classroom-words",
    title: "Classroom Words Ready for Review",
    description:
      "4 new Basic English ASL clips are waiting for a Deaf signer check.",
    timestamp: "Dec 29",
    category: "review",
    read: false,
  },
  {
    id: "notif-ms-cruz",
    title: "Teacher Invitation Pending",
    description:
      "Ms. Cruz has not signed in yet since being invited today at 8:40 AM.",
    timestamp: "Dec 29",
    category: "info",
    read: false,
    actionLabel: "View teacher",
    actionHref: "/teachers",
  },
  {
    id: "notif-library-registered",
    title: "Library Box Registered",
    description:
      "Android TV box connected on School Wi-Fi and synced 200 ASL signs.",
    timestamp: "Dec 28",
    category: "success",
    read: true,
    actionLabel: "View device",
    actionHref: "/devices",
  },
];

const NotificationsContext = createContext<NotificationsContextValue | null>(
  null
);

export function AdminNotificationsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const [notifications, setNotifications] = useState<AdminNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    toastAlerts: true,
    deviceOfflineAlerts: true,
    signReviewAlerts: true,
    teacherActivityAlerts: true,
  });
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [signOutOpen, setSignOutOpen] = useState(false);

  const showToast = useCallback(
    (title: string, description?: string) => {
      if (!preferences.toastAlerts) return;
      const id = crypto.randomUUID();
      setToast({ id, title, description });
      window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 3200);
    },
    [preferences.toastAlerts]
  );

  const updatePreference = useCallback(
    (key: keyof NotificationPreferences, value: boolean) => {
      setPreferences((prev) => ({ ...prev, [key]: value }));
    },
    []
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

  const openSignOutConfirm = useCallback(() => {
    setSignOutOpen(true);
  }, []);

  const handleConfirmSignOut = useCallback(() => {
    setSignOutOpen(false);
    router.push("/");
  }, [router]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const value = useMemo(
    () => ({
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
    }),
    [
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

      {/* Sign Out Confirmation Modal */}
      <Dialog open={signOutOpen} onOpenChange={setSignOutOpen}>
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-sm">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fdf1ef] text-[#d9483b]">
              <LogOut className="size-5" aria-hidden="true" />
            </span>
            <DialogHeader className="text-left">
              <DialogTitle className="text-[16.5px] font-semibold text-[#1c224c]">
                Sign out of I-SAY Admin?
              </DialogTitle>
              <DialogDescription className="text-[13px] leading-relaxed text-[#737b9c]">
                You will be returned to the sign-in screen and will need to sign
                in again to manage school devices and sign libraries.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setSignOutOpen(false)}
              className="h-9 cursor-pointer rounded-lg border border-[#dfe4f6] bg-white px-4 text-[13px] font-medium text-[#47507d] transition-colors hover:bg-[#f6f7fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmSignOut}
              className="h-9 cursor-pointer rounded-lg bg-[#d9483b] px-4 text-[13px] font-semibold text-white shadow-[0_3px_10px_-3px_rgba(217,72,59,0.45)] transition-colors hover:bg-[#c53c30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9483b]"
            >
              Sign out
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error(
      "useNotifications must be used within AdminNotificationsProvider"
    );
  }
  return ctx;
}
