"use client";

import styled from "styled-components";
import { FACTION_COLORS } from "@/styles/factions";
import { typography } from "@/styles/typography";
import type { Faction } from "@/types/werewolf";

// Pinned to the bottom of the screen, inside the phone-width column.
export const Dock = styled.div`
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  display: flex;
  justify-content: center;
  pointer-events: none;
`;

export const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
  width: 100%;
  max-width: ${({ theme }) => theme.sizes.screen};
  padding: ${({ theme }) => theme.space(2)};
  border-top: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.dock};
  pointer-events: auto;
`;

export const Status = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(1)};
  font-variant-numeric: tabular-nums;
`;

export const Summary = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space(1)};
  list-style: none;
`;

// Badge text: the sm type style at the owner-approved badge size (see theme.exceptions).
export const SummaryChip = styled.li<{ $faction: Faction }>`
  ${typography.sm}
  display: inline-flex;
  align-items: center;
  min-height: ${({ theme }) => theme.sizes.chip};
  font-size: ${({ theme }) => theme.exceptions.badgeFontSize};
  font-variant-numeric: tabular-nums;
  padding: ${({ theme }) => `0 ${theme.space(1)}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $faction }) => theme.colors[FACTION_COLORS[$faction].background]};
  color: ${({ theme, $faction }) => theme.colors[FACTION_COLORS[$faction].color]};
`;
