"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

// The whole row toggles the checkbox.
export const Row = styled.label`
  ${typography.md}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(1)};
  min-height: ${({ theme }) => theme.sizes.control};
  padding: ${({ theme }) => `${theme.space(1)} ${theme.space(2)}`};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLow};
  cursor: pointer;

  &:has(input:disabled) {
    color: ${({ theme }) => theme.colors.onSurfaceVariant};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

export const Checkbox = styled.input`
  flex-shrink: 0;
  width: ${({ theme }) => theme.space(3)};
  height: ${({ theme }) => theme.space(3)};
  accent-color: ${({ theme }) => theme.colors.primary};
  cursor: inherit;

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.focusRing}`};
  }
`;
