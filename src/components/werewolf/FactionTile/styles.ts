"use client";

import styled from "styled-components";
import { FACTION_COLORS } from "@/styles/factions";
import type { NightFaction } from "@/types/werewolf";

export const Tile = styled.span<{ $faction: NightFaction }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.space(4)};
  height: ${({ theme }) => theme.space(4)};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme, $faction }) => theme.colors[FACTION_COLORS[$faction].background]};
  color: ${({ theme, $faction }) => theme.colors[FACTION_COLORS[$faction].color]};
`;
