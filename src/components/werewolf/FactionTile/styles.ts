"use client";

import styled from "styled-components";
import type { ColorToken } from "@/styles/theme";

export const Tile = styled.span<{ $background: ColorToken; $color: ColorToken }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.space(4)};
  height: ${({ theme }) => theme.space(4)};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme, $background }) => theme.colors[$background]};
  color: ${({ theme, $color }) => theme.colors[$color]};
`;
