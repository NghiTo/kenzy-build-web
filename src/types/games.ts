import type { IconName } from "@/components/ui/Icon/paths";

export type GameStatus = "ready" | "comingSoon";

export interface GameMeta {
  icon: IconName;
  label: string;
}

export interface GameCardData {
  id: string;
  status: GameStatus;
  icon: IconName;
  title: string;
  subtitle?: string;
  description: string;
  meta?: readonly GameMeta[];
  action?: { label: string; href: string };
}
