import type { Metadata } from "next";
import { DevicesView } from "@/features/devices/devices-view";

export const metadata: Metadata = {
  title: "Devices — I-SAY Admin",
  description:
    "Manage registered I-SAY classroom Android TV boxes and network connection status.",
};

export default function DevicesPage() {
  return <DevicesView />;
}
