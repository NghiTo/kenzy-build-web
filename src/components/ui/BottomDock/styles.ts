"use client";

import styled from "styled-components";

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

// Status line above the dock's button: text on the left, badges on the right.
export const DockStatus = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(1)};
  font-variant-numeric: tabular-nums;
`;
