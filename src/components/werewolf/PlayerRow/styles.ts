"use client";

import styled from "styled-components";

export const Row = styled.li<{ $eliminated: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(1)};
  min-height: ${({ theme }) => theme.sizes.control};
  padding: ${({ theme }) => `${theme.space(1)} ${theme.space(2)}`};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme, $eliminated }) =>
    $eliminated ? theme.colors.surfaceContainerLow : theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme, $eliminated }) => ($eliminated ? "none" : theme.shadows.sm)};
`;

export const Lead = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
  min-width: 0;
`;

export const Names = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;

  & > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const Marker = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.error};
`;
