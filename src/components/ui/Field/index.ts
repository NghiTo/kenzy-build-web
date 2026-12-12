"use client";

import styled, { css } from "styled-components";
import { typography } from "@/styles/typography";

const fieldStyles = css`
  ${typography.md}
  width: 100%;
  min-height: ${({ theme }) => theme.sizes.control};
  padding: ${({ theme }) => `${theme.space(1)} ${theme.space(2)}`};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLow};
  color: ${({ theme }) => theme.colors.onSurface};
  transition: border-color ${({ theme }) => theme.transitions.stateChange};

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primary};
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.focusRing}`};
  }
`;

// Full-width single-line text field. Add `suppressHydrationWarning` where you render it.
export const TextField = styled.input`
  ${fieldStyles}

  &::placeholder {
    color: ${({ theme }) => theme.colors.onSurfaceVariant};
  }
`;

// Full-width native dropdown, styled like TextField.
export const SelectField = styled.select`
  ${fieldStyles}
`;

export const SelectOption = styled.option``;
