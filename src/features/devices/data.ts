export interface SchoolDevice {
  id: string;
  name: string;
  hardware: string;
  room: string;
  network: string;
  lastHeard: string;
  connected: boolean;
  pairingCode: string;
}

export const INITIAL_DEVICES: SchoolDevice[] = [
  {
    id: "dev-grade-7",
    name: "Grade 7 room",
    hardware: "Android TV box",
    room: "Grade 7 room",
    network: "School Wi-Fi",
    lastHeard: "Just now",
    connected: true,
    pairingCode: "IS7A2K",
  },
  {
    id: "dev-library",
    name: "Library",
    hardware: "Android TV box",
    room: "Library",
    network: "School Wi-Fi",
    lastHeard: "Just now",
    connected: true,
    pairingCode: "ISLB9M",
  },
  {
    id: "dev-science",
    name: "Science room",
    hardware: "Android TV box",
    room: "Science room",
    network: "School Wi-Fi",
    lastHeard: "Last Friday",
    connected: false,
    pairingCode: "ISSC4R",
  },
  {
    id: "dev-grade-5",
    name: "Grade 5 room",
    hardware: "Android TV box",
    room: "Grade 5 room",
    network: "School Wi-Fi",
    lastHeard: "8 min ago",
    connected: true,
    pairingCode: "IS5G8P",
  },
  {
    id: "dev-sped-a",
    name: "SPED Room A",
    hardware: "Android TV box",
    room: "SPED Room A",
    network: "Hotspot-Only",
    lastHeard: "22 min ago",
    connected: true,
    pairingCode: "ISSP1Q",
  },
];
