export interface AttentionItem {
  id: string;
  icon: "wifi-off" | "file" | "mail";
  title: string;
  subtitle: string;
  actionLabel: string;
}

export interface DeviceStatusItem {
  id: string;
  room: string;
  lastHeard: string;
  connected: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  timestamp: string;
}

export const NEEDS_ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: "science-room-offline",
    icon: "wifi-off",
    title: "Science room box is not connected",
    subtitle: "Last heard yesterday",
    actionLabel: "Check",
  },
  {
    id: "classroom-words",
    icon: "file",
    title: "Classroom words",
    subtitle: "Some clips are waiting for a Deaf signer to check them",
    actionLabel: "Review",
  },
  {
    id: "ms-cruz-invite",
    icon: "mail",
    title: "Ms. Cruz has not signed in",
    subtitle: "Invited, no sign-in yet",
    actionLabel: "Resend",
  },
  {
    id: "short-phrases",
    icon: "file",
    title: "Short phrases",
    subtitle: "No clips added yet",
    actionLabel: "Add",
  },
];

export const DEVICE_ITEMS: DeviceStatusItem[] = [
  {
    id: "grade-7-room",
    room: "Grade 7 room",
    lastHeard: "Heard 2 min ago",
    connected: true,
  },
  {
    id: "library",
    room: "Library",
    lastHeard: "Heard 14 min ago",
    connected: true,
  },
  {
    id: "science-room",
    room: "Science room",
    lastHeard: "Heard yesterday",
    connected: false,
  },
];

export const RECENT_ACTIVITY_ITEMS: ActivityItem[] = [
  {
    id: "registered-library",
    title: "Registered the device Library",
    timestamp: "Today, 9:12 AM",
  },
  {
    id: "added-ms-cruz",
    title: "Added the teacher Ms. Cruz",
    timestamp: "Today, 8:40 AM",
  },
  {
    id: "checked-greetings",
    title: "Marked Greetings clips as checked",
    timestamp: "Yesterday, 4:05 PM",
  },
];
