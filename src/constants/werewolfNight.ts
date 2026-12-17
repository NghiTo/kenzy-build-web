import { plural } from "@/lib/plural";
import type { IconName } from "@/components/ui/Icon/paths";
import type { NightFaction } from "@/types/werewolf";

type NightFactionText = {
  icon: IconName;
  title: string;
  count: (count: number) => string;
  slot: (number: number) => string;
  badge: string;
  placeholder: string;
  toggle: string;
};

export const WEREWOLF_NIGHT_TEXT = {
  pageTitle: "First Night — Werewolf",
  eyebrow: "Werewolf · Night 1",
  heading: "First Night",
  // Nights after the first: no names to assign, only the wolves' pick and the Witch's potions.
  laterEyebrow: (night: number) => `Werewolf · Night ${night}`,
  laterHeading: (night: number) => `Night ${night}`,
  phaseLabel: "Wolves Turn",
  // Short letters so it fits one line on a 360px phone. `villagers` leaves the Witch out when she is listed on her own.
  summary: (players: number, wolves: number, villagers: number, witches = 0) =>
    [`${players}P`, `${wolves}W`, ...(witches > 0 ? [`${witches}Wt`] : []), `${villagers}V`].join(" · "),
  laterSummary: (alive: number, wolves: number, villagers: number) => `${alive} alive · ${wolves}W · ${villagers}V`,
  factions: {
    wolf: {
      icon: "pets",
      title: "Assign Wolf Names",
      count: (count: number) => plural(count, "Wolf", "Wolves"),
      slot: (number: number) => `Werewolf #${number}`,
      badge: "Wolves",
      placeholder: "Enter wolf player name",
      toggle: "Show or hide the wolf names",
    },
    village: {
      icon: "person",
      title: "Assign Villager Names",
      count: (count: number) => plural(count, "Villager", "Villagers"),
      slot: (number: number) => `Villager #${number}`,
      badge: "Villagers",
      placeholder: "Enter villager player name",
      toggle: "Show or hide the villager names",
    },
  } satisfies Record<NightFaction, NightFactionText>,
  // The Witch is named among the villagers, ahead of the plain villager slots.
  witch: {
    icon: "potion",
    slot: (number: number) => `Witch #${number}`,
    placeholder: "Enter witch player name",
    turnHeading: "Witch Turn",
    potions: {
      healTitle: "Heal Potion (1 use)",
      healLabel: "Use heal potion on victim",
      healUsed: "Heal potion already used",
      poisonTitle: "Poison Potion (1 use)",
      noPoison: "-- Do not use poison --",
      poisonUsed: "Poison already used",
      poisonPlaceholder: "Enter player to poison (if used)",
      poisonUnknown: (name: string) => `No other player is named “${name}”.`,
      poisonDuplicate: (name: string) => `More than one player is named “${name}”. Give them different names.`,
    },
  } satisfies Pick<NightFactionText, "icon" | "slot" | "placeholder"> & { turnHeading: string; potions: object },
  target: {
    title: "Wolf Kill Target",
    hint: "Enter the name of the player targeted by the wolves tonight.",
    inputPlaceholder: "Enter victim name",
    unknown: (name: string) => `No Villager is named “${name}”.`,
    duplicate: (name: string) => `More than one Villager is named “${name}”. Give them different names.`,
    laterTitle: "Choose tonight’s victim",
    laterHint: "Select 1 surviving Villager targeted by the wolves.",
    placeholder: "-- Select a Villager --",
  },
  progress: (filled: number, total: number) => `Recorded ${filled} / ${total} players`,
  status: {
    ready: "All set",
    missing: (count: number) => `${count} missing`,
    missingTarget: "Enter victim",
    badTarget: "Check victim",
    badPoison: "Check poison",
  },
  laterStatus: {
    noTarget: "No target selected",
    target: (name: string) => `Target: ${name}`,
    pending: "Pending",
    ready: "Ready",
  },
  finish: (day: number) => `Finish Night · Start Day ${day}`,
  needNames: (count: number) => `Enter ${plural(count, "more player name", "more player names")}`,
  needTarget: "Enter the Wolf victim name",
  fixTarget: "Victim must be a Villager",
  fixPoison: "Fix the poisoned player",
  laterNeedTarget: "Select a Villager target",
} as const;
