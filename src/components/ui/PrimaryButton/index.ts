"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

// Full-width pill call to action. Renders a <button>; use `as={Link}` for navigation.
export const PrimaryButton = styled.button`
  ${typography.md}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space(1)};
  width: 100%;
  min-height: ${({ theme }) => theme.sizes.control};
  padding: ${({ theme }) => `${theme.space(1)} ${theme.space(3)}`};
  border: none;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  text-decoration: none;
  cursor: pointer;
  transition:
    background ${({ theme }) => theme.transitions.stateChange},
    transform ${({ theme }) => theme.transitions.stateChange};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryContainer};
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.surfaceContainerHigh};
    color: ${({ theme }) => theme.colors.onSurfaceVariant};
    box-shadow: none;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.primary}`};
    outline-offset: ${({ theme }) => theme.borderWidths.thick};
  }
`;
