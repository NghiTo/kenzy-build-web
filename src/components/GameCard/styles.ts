"use client";

import styled, { css } from "styled-components";
import { typography } from "@/styles/typography";
import type { GameStatus } from "@/types/games";

type StatusProps = { $status: GameStatus };

export const Card = styled.article<StatusProps>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
  width: 100%;
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.lg};

  ${({ theme, $status }) =>
    $status === "ready"
      ? css`
          padding: ${theme.space(3)};
          background: ${theme.colors.surfaceContainerLowest};
          box-shadow: ${theme.shadows.md};
        `
      : css`
          padding: ${theme.space(2)};
          background: ${theme.colors.surfaceContainerLow};
          opacity: 0.9;
        `}
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(2)};
`;

export const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
  min-width: 0;
`;

export const IconTile = styled.span<StatusProps>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ theme, $status }) => ($status === "ready" ? theme.sizes.iconTile : theme.sizes.iconButton)};
  height: ${({ theme, $status }) => ($status === "ready" ? theme.sizes.iconTile : theme.sizes.iconButton)};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme, $status }) =>
    $status === "ready" ? theme.colors.primary : theme.colors.surfaceContainerHigh};
  color: ${({ theme, $status }) => ($status === "ready" ? theme.colors.onPrimary : theme.colors.onSurfaceVariant)};
  box-shadow: ${({ theme, $status }) => ($status === "ready" ? theme.shadows.sm : "none")};
`;

export const Titles = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const StatusBadge = styled.span<StatusProps>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space(1)};
  min-height: ${({ theme }) => theme.sizes.chip};
  padding: ${({ theme }) => `0 ${theme.space(2)}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $status }) =>
    $status === "ready" ? theme.colors.tertiaryContainer : theme.colors.secondaryContainer};
  color: ${({ theme, $status }) =>
    $status === "ready" ? theme.colors.onTertiaryContainer : theme.colors.onSecondaryContainer};
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
`;

export const MetaList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space(1)};
  list-style: none;
`;

export const MetaItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
  padding: ${({ theme }) => theme.space(1)};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLow};
  color: ${({ theme }) => theme.colors.primary};
  font-variant-numeric: tabular-nums;
`;

// Status badge text: the sm type style at the owner-approved exception size (see theme.exceptions).
export const StatusLabel = styled.span`
  ${typography.sm}
  font-size: ${({ theme }) => theme.exceptions.statusBadgeFontSize};
`;
