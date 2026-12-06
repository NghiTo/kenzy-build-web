"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";
import type { ColorToken, TextSize } from "@/styles/theme";

type TextProps = {
  $size?: TextSize;
  $tone?: ColorToken;
};

// Reusable text component. Render a different tag with `as`:
//   <Text $size="lg" as="h1">{LOGIN_TEXT.heading}</Text>
export const Text = styled.p<TextProps>`
  ${({ $size = "md" }) => typography[$size]}
  color: ${({ theme, $tone }) => ($tone ? theme.colors[$tone] : "inherit")};
`;
