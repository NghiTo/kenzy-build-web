"use client";

import styled from "styled-components";
import type { ColorToken } from "@/styles/theme";

export const Announcement = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
  text-align: center;
  text-wrap: balance;
`;

export const Trophy = styled.span<{ $background: ColorToken; $color: ColorToken }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.space(7)};
  height: ${({ theme }) => theme.space(7)};
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme, $background }) => theme.colors[$background]};
  color: ${({ theme, $color }) => theme.colors[$color]};
`;
