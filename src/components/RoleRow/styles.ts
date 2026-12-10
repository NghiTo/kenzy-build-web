"use client";

import styled from "styled-components";
import { FACTION_COLORS } from "@/styles/factions";
import { typography } from "@/styles/typography";
import type { Faction } from "@/types/werewolf";

export const Row = styled.li`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
  padding: ${({ theme }) => theme.space(2)};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const Tile = styled.span<{ $faction: Faction }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.sizes.iconButton};
  height: ${({ theme }) => theme.sizes.iconButton};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme, $faction }) => theme.colors[FACTION_COLORS[$faction].background]};
  color: ${({ theme, $faction }) => theme.colors[FACTION_COLORS[$faction].color]};
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
`;

export const Count = styled.span`
  ${typography.md}
  width: ${({ theme }) => theme.space(3)};
  font-variant-numeric: tabular-nums;
  text-align: center;
`;
