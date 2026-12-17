"use client";

import styled from "styled-components";
import type { ColorToken } from "@/styles/theme";

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
  padding: ${({ theme }) => theme.space(2)};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const CardHead = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(2)};
`;

export const Tile = styled.span<{ $background: ColorToken; $color: ColorToken }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.sizes.iconButton};
  height: ${({ theme }) => theme.sizes.iconButton};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme, $background }) => theme.colors[$background]};
  color: ${({ theme, $color }) => theme.colors[$color]};
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;
