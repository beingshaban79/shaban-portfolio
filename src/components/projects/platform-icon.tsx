import { Globe, Smartphone, Tablet } from "lucide-react";
import type { Platform } from "@/data/projects";

/** Small icon for a platform chip: phone for iOS/Android, tablet, globe for web. */
export function PlatformIcon({ platform }: { platform: Platform }) {
  const Icon = platform === "Web" ? Globe : platform === "Tablet" ? Tablet : Smartphone;
  return <Icon className="size-3" aria-hidden />;
}
