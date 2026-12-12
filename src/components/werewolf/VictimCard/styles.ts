"use client";

import styled from "styled-components";

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
  padding: ${({ theme }) => theme.space(3)};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

// The badge drops under the titles on narrow phones instead of squeezing them.
export const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(1)};
`;

export const Lead = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
  min-width: 0;
`;

export const IconCircle = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.sizes.iconTile};
  height: ${({ theme }) => theme.sizes.iconTile};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.errorContainer};
  color: ${({ theme }) => theme.colors.onErrorContainer};
`;

export const Titles = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  white-space: nowrap;
`;

export const VictimList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
  padding-top: ${({ theme }) => theme.space(2)};
  border-top: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  list-style: none;
`;
