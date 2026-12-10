"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

// Pill toggle for picking one option from a row (presets, filters).
// Pair `$selected` with `aria-pressed` so the state is announced too.
export const ChoiceChip = styled.button<{ $selected: boolean }>`
  ${typography.md}
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  min-height: ${({ theme }) => theme.sizes.iconButton};
  padding: ${({ theme }) => `0 ${theme.space(2)}`};
  border: ${({ theme, $selected }) =>
    `${theme.borderWidths.thin} solid ${$selected ? theme.colors.primary : theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $selected }) => ($selected ? theme.colors.primary : theme.colors.surfaceContainerLowest)};
  color: ${({ theme, $selected }) => ($selected ? theme.colors.onPrimary : theme.colors.onSurface)};
  box-shadow: ${({ theme, $selected }) => ($selected ? theme.shadows.sm : "none")};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background ${({ theme }) => theme.transitions.stateChange},
    color ${({ theme }) => theme.transitions.stateChange};

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.primary}`};
    outline-offset: ${({ theme }) => theme.borderWidths.thick};
  }
`;
