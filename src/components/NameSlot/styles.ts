"use client";

import styled from "styled-components";
import { FACTION_COLORS } from "@/styles/factions";
import { typography } from "@/styles/typography";
import type { NightFaction } from "@/types/werewolf";

export const Slot = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
  padding: ${({ theme }) => theme.space(2)};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const SlotHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(1)};
`;

export const SlotTitle = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
  min-width: 0;
`;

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

export const Label = styled.label`
  ${typography.md}
  min-width: 0;
`;
