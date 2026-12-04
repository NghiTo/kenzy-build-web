"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";
import type { TextSize } from "@/styles/theme";

type TextProps = {
  $size?: TextSize;
  $muted?: boolean;
};

// Reusable text component. Render a different tag with `as`:
//   <Text $size="lg" as="h1">{HOME_TEXT.title}</Text>
export const Text = styled.p<TextProps>`
  ${({ $size = "md" }) => typography[$size]}
  color: ${({ theme, $muted }) => ($muted ? theme.colors.muted : "inherit")};
`;
