"use client";

import styled from "styled-components";

export type IconSize = "sm" | "md";

export const Svg = styled.svg<{ $size: IconSize }>`
  flex-shrink: 0;
  width: ${({ theme, $size }) => theme.space($size === "sm" ? 2 : 3)};
  height: ${({ theme, $size }) => theme.space($size === "sm" ? 2 : 3)};
  fill: currentColor;
`;

export const Path = styled.path``;
