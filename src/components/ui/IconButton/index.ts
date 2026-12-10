"use client";

import styled, { css } from "styled-components";

export type IconButtonVariant = "surface" | "muted" | "primary";
export type IconButtonSize = "md" | "lg";

type IconButtonProps = {
  $variant?: IconButtonVariant;
  $size?: IconButtonSize;
};

// Round icon-only button. Always give it an `aria-label`; use `as={Link}` for navigation.
// Sizes: md = theme.sizes.iconButton (40px), lg = theme.sizes.control (48px).
export const IconButton = styled.button<IconButtonProps>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ theme, $size = "md" }) => ($size === "lg" ? theme.sizes.control : theme.sizes.iconButton)};
  height: ${({ theme, $size = "md" }) => ($size === "lg" ? theme.sizes.control : theme.sizes.iconButton)};
  padding: 0;
  border-radius: ${({ theme }) => theme.radii.pill};
  cursor: pointer;
  transition:
    background ${({ theme }) => theme.transitions.stateChange},
    transform ${({ theme }) => theme.transitions.stateChange};

  ${({ theme, $variant = "muted" }) => {
    switch ($variant) {
      case "primary":
        return css`
          border: ${theme.borderWidths.thin} solid ${theme.colors.primary};
          background: ${theme.colors.primary};
          color: ${theme.colors.onPrimary};

          &:hover:not(:disabled) {
            background: ${theme.colors.primaryContainer};
          }
        `;
      case "surface":
        return css`
          border: ${theme.borderWidths.thin} solid ${theme.colors.outlineVariant};
          background: ${theme.colors.surfaceContainerLowest};
          color: ${theme.colors.onSurface};
          box-shadow: ${theme.shadows.sm};

          &:hover:not(:disabled) {
            background: ${theme.colors.surfaceContainerLow};
          }
        `;
      default:
        return css`
          border: ${theme.borderWidths.thin} solid ${theme.colors.outlineVariant};
          background: ${theme.colors.surfaceContainerLow};
          color: ${theme.colors.onSurface};

          &:hover:not(:disabled) {
            background: ${theme.colors.surfaceContainer};
          }
        `;
    }
  }}

  &:active:not(:disabled) {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.primary}`};
    outline-offset: ${({ theme }) => theme.borderWidths.thick};
  }
`;
