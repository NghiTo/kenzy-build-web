"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

export const Group = styled.div`
  display: inline-flex;
  align-items: center;
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.surfaceContainer};
`;

export const Option = styled.button<{ $active: boolean }>`
  ${typography.sm}
  min-height: ${({ theme }) => theme.sizes.chip};
  padding: ${({ theme }) => `0 ${theme.space(1)}`};
  border: none;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $active }) => ($active ? theme.colors.primary : "transparent")};
  color: ${({ theme, $active }) => ($active ? theme.colors.onPrimary : theme.colors.onSurfaceVariant)};
  cursor: pointer;
  transition:
    background ${({ theme }) => theme.transitions.stateChange},
    color ${({ theme }) => theme.transitions.stateChange};

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.primary}`};
  }
`;
