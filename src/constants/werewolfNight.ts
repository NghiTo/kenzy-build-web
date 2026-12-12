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
  // Nights after the first: no names to assign, only the wolves' pick.
  laterEyebrow: (night: number) => `Werewolf · Night ${night}`,
  laterHeading: (night: number) => `Night ${night}`,
  phaseLabel: "Wolves Turn",
  summary: (players: number, wolves: number, villagers: number) => `${players} players · ${wolves}W · ${villagers}V`,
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
  } satisfies Pick<NightFactionText, "icon" | "slot" | "placeholder">,
  target: {
    heading: "Wolf Kill Target",
    title: "Choose tonight’s victim",
    hint: "Select a Villager from the list above targeted by the wolves.",
    laterHint: "Select the surviving Villager targeted by the wolves.",
    placeholder: "-- Select a Villager to eliminate --",
    unnamedOption: (number: number) => `Villager #${number} (unnamed)`,
    namedOption: (number: number, name: string) => `${name} (Villager #${number})`,
    unnamedWitchOption: (number: number) => `Witch #${number} (unnamed)`,
    namedWitchOption: (number: number, name: string) => `${name} (Witch #${number})`,
  },
  progress: (filled: number, total: number) => `Recorded ${filled} / ${total} players`,
  status: {
    ready: "All set",
    missing: (count: number) => `${count} missing`,
    missingTarget: "Pick a target",
  },
  finish: (day: number) => `Finish Wolves · Start Day ${day}`,
  needNames: (count: number) => `Enter ${plural(count, "more player name", "more player names")}`,
  needTarget: "Select a Villager target",
} as const;
