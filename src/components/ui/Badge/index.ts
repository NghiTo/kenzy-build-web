"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";
import type { ColorToken } from "@/styles/theme";

type BadgeProps = {
  $background: ColorToken;
  $color: ColorToken;
};

// Small pill label ("3 Wolves", "All set"). Text uses the sm style at the
// owner-approved badge size (see theme.exceptions). Render a list item with `as="li"`.
export const Badge = styled.span<BadgeProps>`
  ${typography.sm}
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  min-height: ${({ theme }) => theme.sizes.chip};
  padding: ${({ theme }) => `0 ${theme.space(1)}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $background }) => theme.colors[$background]};
  color: ${({ theme, $color }) => theme.colors[$color]};
  font-size: ${({ theme }) => theme.exceptions.badgeFontSize};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;
