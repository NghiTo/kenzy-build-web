"use client";

import { css } from "styled-components";
import type { TextSize } from "./theme";

// Reusable typography presets. Use inside any styled-component:
//   const Label = styled.span`${typography.sm}`;

const sm = css`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: ${({ theme }) => theme.lineHeights.sm};
`;

const md = css`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  line-height: ${({ theme }) => theme.lineHeights.md};
`;

const lg = css`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.extraBold};
  line-height: ${({ theme }) => theme.lineHeights.lg};
`;

export const typography: Record<TextSize, ReturnType<typeof css>> = { sm, md, lg };
